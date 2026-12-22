import { ErroHttp, json, lerJson, objeto } from "./http";
import type { Ambiente } from "./env";

const COOKIE = "ijb_sessao";
const DURACAO_SESSAO = 7 * 24 * 60 * 60;
const DURACAO_LINK = 24 * 60 * 60;
const JANELA_DIARIA = 24 * 60 * 60;
const encoder = new TextEncoder();
const decoder = new TextDecoder();

function base64Url(dados: Uint8Array): string {
  return btoa(String.fromCharCode(...dados)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodificarBase64Url(valor: string): Uint8Array<ArrayBuffer> {
  return Uint8Array.from(atob(valor.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
}

const cabecalhoJwt = base64Url(encoder.encode(JSON.stringify({ alg: "HS256", typ: "JWT" })));

// ADMIN_EMAIL aceita vários e-mails separados por vírgula; todos têm o mesmo acesso.
function emailsAdmin(env: Ambiente): string[] {
  return env.ADMIN_EMAIL.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}

function emailAdmin(env: Ambiente): string {
  return emailsAdmin(env)[0];
}

function origemLocal(env: Ambiente): URL | undefined {
  if (!env.ORIGEM_LOCAL) return;
  const url = new URL(env.ORIGEM_LOCAL);
  if (["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) return url;
}

async function chaveSessao(env: Ambiente): Promise<CryptoKey> {
  if (!env.SESSION_SECRET || encoder.encode(env.SESSION_SECRET).length < 32) {
    throw new Error("SESSION_SECRET deve ter pelo menos 32 bytes.");
  }
  return crypto.subtle.importKey(
    "raw", encoder.encode(env.SESSION_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"],
  );
}

async function hashToken(token: string): Promise<string> {
  return base64Url(new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(token))));
}

function cookieSessao(env: Ambiente, valor: string, segundos: number): string {
  const secure = origemLocal(env)?.protocol === "http:" ? "" : "; Secure";
  return `${COOKIE}=${valor}; Max-Age=${segundos}; Path=/; HttpOnly; SameSite=Lax${secure}`;
}

export async function exigirSessao(request: Request, env: Ambiente): Promise<string> {
  const cookie = request.headers.get("Cookie")?.split(";")
    .map((parte) => parte.trim())
    .find((parte) => parte.startsWith(`${COOKIE}=`))
    ?.slice(COOKIE.length + 1);
  const invalida = new ErroHttp(401, "Sessão inválida ou expirada.");
  if (!cookie || cookie.length > 1024) throw invalida;

  const partes = cookie.split(".");
  const [cabecalho, conteudo, assinatura] = partes;
  if (partes.length !== 3 || cabecalho !== cabecalhoJwt
    || !/^[A-Za-z0-9_-]+$/.test(conteudo) || !/^[A-Za-z0-9_-]{43}$/.test(assinatura)) {
    throw invalida;
  }

  const valida = await crypto.subtle.verify(
    "HMAC", await chaveSessao(env), decodificarBase64Url(assinatura),
    encoder.encode(`${cabecalho}.${conteudo}`),
  );
  if (!valida) throw invalida;

  let payload: unknown;
  try {
    payload = JSON.parse(decoder.decode(decodificarBase64Url(conteudo)));
  } catch {
    throw invalida;
  }
  if (!objeto(payload) || typeof payload.sub !== "string" || !emailsAdmin(env).includes(payload.sub) || typeof payload.exp !== "number"
    || !Number.isSafeInteger(payload.exp) || payload.exp <= Math.floor(Date.now() / 1000)) {
    throw invalida;
  }
  return payload.sub;
}

export async function enviarLink(env: Ambiente, pedido?: string): Promise<void> {
  // Com e-mail informado, o link só vai para ele, e só se estiver autorizado. Sem e-mail, vai para o primeiro da lista.
  const destino = pedido ? pedido.trim().toLowerCase() : emailAdmin(env);
  if (!emailsAdmin(env).includes(destino)) return;
  const local = origemLocal(env);
  if (!local && !env.EMAIL) throw new Error("Binding EMAIL indisponível.");

  const token = base64Url(crypto.getRandomValues(new Uint8Array(32)));
  const hash = await hashToken(token);
  // A contagem e o registro acontecem na mesma instrução, inclusive com solicitações simultâneas.
  const [, reserva] = await env.DB.batch([
    env.DB.prepare("DELETE FROM links_magicos WHERE solicitado_em <= unixepoch() - ?").bind(JANELA_DIARIA),
    env.DB.prepare(`
      INSERT INTO links_magicos (token_hash, solicitado_em, expira_em)
      SELECT ?, unixepoch(), unixepoch() + ?
      WHERE NOT EXISTS (SELECT 1 FROM links_magicos WHERE solicitado_em > unixepoch() - 60)
        AND (SELECT COUNT(*) FROM links_magicos WHERE solicitado_em > unixepoch() - ?) < 10
    `).bind(hash, DURACAO_LINK, JANELA_DIARIA),
  ]);
  if (reserva.meta.changes === 0) return;

  const link = new URL("/painel/entrar/", local?.origin ?? env.ORIGEM_PUBLICA);
  link.searchParams.set("token", token);
  if (!env.EMAIL) {
    console.log(`Link de acesso local: ${link.href}`);
    return;
  }

  await env.EMAIL.send({
    from: env.EMAIL_REMETENTE,
    to: destino,
    subject: "Acesso ao painel do Instituto João de Barro",
    text: `Abra o link para entrar no painel. Ele vale por 24 horas e só pode ser usado uma vez.\n\n${link.href}`,
  });
}

export async function entrar(request: Request, env: Ambiente): Promise<Response> {
  const dados = await lerJson(request, 1024);
  if (!objeto(dados) || typeof dados.token !== "string" || !/^[A-Za-z0-9_-]{43}$/.test(dados.token)) {
    throw new ErroHttp(400, "Informe um token válido.");
  }

  const email = emailAdmin(env);
  const exp = Math.floor(Date.now() / 1000) + DURACAO_SESSAO;
  const conteudo = base64Url(encoder.encode(JSON.stringify({ sub: email, exp })));
  const mensagem = `${cabecalhoJwt}.${conteudo}`;
  const assinatura = await crypto.subtle.sign("HMAC", await chaveSessao(env), encoder.encode(mensagem));
  const jwt = `${mensagem}.${base64Url(new Uint8Array(assinatura))}`;

  const usado = await env.DB.prepare(`
    UPDATE links_magicos SET usado = 1
    WHERE token_hash = ? AND usado = 0 AND expira_em > unixepoch()
  `).bind(await hashToken(dados.token)).run();
  if (usado.meta.changes === 0) {
    throw new ErroHttp(401, "Link inválido, expirado ou já usado.");
  }

  return json({ ok: true }, 200, { "Set-Cookie": cookieSessao(env, jwt, DURACAO_SESSAO) });
}

export function sair(env: Ambiente): Response {
  return json({ ok: true }, 200, { "Set-Cookie": cookieSessao(env, "", 0) });
}
