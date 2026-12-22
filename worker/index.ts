import { entrar, enviarLink, exigirSessao, sair } from "./auth";
import type { Ambiente } from "./env";
import { ErroHttp, json, lerJson, metodoNaoPermitido, objeto } from "./http";
import { enviarMidia, servirMidia } from "./midia";
import { administrarNoticias, buscar, listar } from "./noticias";
import { administrarDocumentos, listarDocumentos } from "./documentos";
import { administrarParcerias, listarParcerias } from "./parcerias";
import { administrarProjetos, edicoes } from "./projetos";

async function api(request: Request, url: URL, env: Ambiente, ctx: ExecutionContext): Promise<Response> {
  const caminho = url.pathname.replace(/\/$/, "");
  const { method } = request;
  const origemValida = request.headers.get("Origin") === url.origin;

  if (caminho === "/api/auth/enviar") {
    if (method !== "POST") return metodoNaoPermitido("POST");
    if (origemValida) {
      const dados = request.headers.get("Content-Type")?.includes("application/json")
        ? await lerJson(request, 1024).catch(() => null) : null;
      const email = objeto(dados) && typeof dados.email === "string" && dados.email.length <= 254 ? dados.email : undefined;
      ctx.waitUntil(enviarLink(env, email).catch(() => {
        console.error("Falha ao emitir o link de acesso.");
      }));
    }
    return json({ ok: true });
  }

  if (caminho === "/api/auth/entrar" || caminho === "/api/auth/sair") {
    if (method !== "POST") return metodoNaoPermitido("POST");
    if (!origemValida) throw new ErroHttp(403, "Origem da solicitação inválida.");
    if (caminho === "/api/auth/entrar") return entrar(request, env);
    await exigirSessao(request, env);
    return sair(env);
  }

  const publica = /^\/api\/noticias(?:\/([a-z0-9-]+))?$/.exec(caminho);
  if (publica) {
    if (method !== "GET") return metodoNaoPermitido("GET");
    return publica[1] ? buscar(env.DB, publica[1], true) : listar(env.DB, true);
  }

  if (caminho === "/api/projetos") {
    if (method !== "GET") return metodoNaoPermitido("GET");
    return edicoes(env.DB);
  }

  if (caminho === "/api/documentos") {
    if (method !== "GET") return metodoNaoPermitido("GET");
    return listarDocumentos(env.DB, true);
  }

  if (caminho === "/api/parcerias") {
    if (method !== "GET") return metodoNaoPermitido("GET");
    return listarParcerias(env.DB, true);
  }

  const adminParc = /^\/api\/admin\/parcerias(?:\/([a-zA-Z0-9-]{1,80}))?$/.exec(caminho);
  const adminDocs = /^\/api\/admin\/documentos(?:\/([a-zA-Z0-9-]{1,64}))?$/.exec(caminho);
  const adminProjetos = /^\/api\/admin\/projetos(?:\/([a-z0-9-]{1,120}))?$/.exec(caminho);
  const adminNoticias = /^\/api\/admin\/noticias(?:\/([a-z0-9-]+))?$/.exec(caminho);
  if (adminNoticias || adminProjetos || adminDocs || adminParc || caminho === "/api/admin/eu" || caminho === "/api/admin/upload") {
    if (method !== "GET" && !origemValida) {
      throw new ErroHttp(403, "Origem da solicitação inválida.");
    }
    const email = await exigirSessao(request, env);
    if (adminNoticias || adminProjetos || adminDocs || adminParc) {
      const resposta = adminParc
        ? await administrarParcerias(request, env.DB, adminParc[1])
        : adminDocs
        ? await administrarDocumentos(request, env.DB, adminDocs[1])
        : adminProjetos
        ? await administrarProjetos(request, env.DB, adminProjetos[1])
        : await administrarNoticias(request, env.DB, adminNoticias![1]);
      // Notícia ou projeto alterado: pede à Cloudflare para gerar o site de novo (leva uns 2 minutos).
      if (method !== "GET" && resposta.ok && env.DEPLOY_HOOK_URL) {
        ctx.waitUntil(fetch(env.DEPLOY_HOOK_URL, { method: "POST" }).then(() => undefined, () => console.error("Falha ao acionar a publicação do site.")));
      }
      return resposta;
    }
    if (caminho === "/api/admin/eu") {
      return method === "GET" ? json({ email }) : metodoNaoPermitido("GET");
    }
    return method === "POST" ? enviarMidia(request, env.MIDIA) : metodoNaoPermitido("POST");
  }

  throw new ErroHttp(404, "Rota não encontrada.");
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;
    try {
      if (pathname === "/api" || pathname.startsWith("/api/")) {
        return await api(request, url, env, ctx);
      }
      if (pathname === "/midia" || pathname.startsWith("/midia/")) {
        return await servirMidia(request, env.MIDIA, pathname.slice("/midia/".length));
      }
      if (pathname === "/painel/entrar" || pathname === "/painel/entrar/") {
        const asset = await env.ASSETS.fetch(request);
        const resposta = new Response(asset.body, asset);
        resposta.headers.set("Referrer-Policy", "no-referrer");
        resposta.headers.set("Cache-Control", "no-store");
        return resposta;
      }
      return await env.ASSETS.fetch(request);
    } catch (erro) {
      if (erro instanceof ErroHttp) return json({ erro: erro.message }, erro.status);
      console.error("Falha ao processar a solicitação.", erro);
      return json({ erro: "Não foi possível concluir a solicitação." }, 500);
    }
  },
} satisfies ExportedHandler<Ambiente>;
