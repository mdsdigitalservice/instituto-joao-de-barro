import { ErroHttp, json, limitarCorpo, metodoNaoPermitido } from "./http";
import type { Ambiente } from "./env";

const LIMITE_ARQUIVO = 8 * 1024 * 1024;
const LIMITE_PDF = 20 * 1024 * 1024;
const TIPOS = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "application/pdf": "pdf" } as const;
type TipoImagem = keyof typeof TIPOS;

function tipoPermitido(tipo: string): tipo is TipoImagem {
  return Object.hasOwn(TIPOS, tipo);
}

async function assinaturaValida(arquivo: File): Promise<boolean> {
  const bytes = new Uint8Array(await arquivo.slice(0, 12).arrayBuffer());
  if (arquivo.type === "application/pdf") return String.fromCharCode(...bytes.slice(0, 5)) === "%PDF-";
  if (arquivo.type === "image/jpeg") {
    return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (arquivo.type === "image/png") {
    return [137, 80, 78, 71, 13, 10, 26, 10].every((valor, indice) => bytes[indice] === valor);
  }
  return String.fromCharCode(...bytes.slice(0, 4)) === "RIFF"
    && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
}

export async function enviarMidia(request: Request, bucket: Ambiente["MIDIA"]): Promise<Response> {
  const tipoCorpo = request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase();
  if (tipoCorpo !== "multipart/form-data") {
    throw new ErroHttp(415, "Envie a imagem como formulário multipart.");
  }

  const corpo = limitarCorpo(request, LIMITE_PDF + 64 * 1024);
  let campos: FormData;
  try {
    campos = await corpo.formData();
  } catch (erro) {
    if (erro instanceof ErroHttp) throw erro;
    throw new ErroHttp(400, "Formulário de upload inválido.");
  }

  const arquivos = campos.getAll("arquivo");
  const [arquivo] = arquivos;
  if (arquivos.length !== 1 || !(arquivo instanceof File) || arquivo.size === 0) {
    throw new ErroHttp(400, "Envie uma imagem no campo arquivo.");
  }
  if (arquivo.size > (arquivo.type === "application/pdf" ? LIMITE_PDF : LIMITE_ARQUIVO)) throw new ErroHttp(413, arquivo.type === "application/pdf" ? "O PDF excede o limite de 20 MB." : "A imagem excede o limite de 8 MB.");
  if (!tipoPermitido(arquivo.type) || !(await assinaturaValida(arquivo))) {
    throw new ErroHttp(415, "Envie um arquivo válido: imagem JPEG, PNG, WebP ou PDF.");
  }

  const chave = `${crypto.randomUUID()}.${TIPOS[arquivo.type]}`;
  await bucket.put(chave, arquivo, { httpMetadata: { contentType: arquivo.type } });
  return json({ url: `/midia/${chave}` }, 201);
}

export async function servirMidia(request: Request, bucket: Ambiente["MIDIA"], chave: string): Promise<Response> {
  if (request.method !== "GET" && request.method !== "HEAD") return metodoNaoPermitido("GET, HEAD");
  const naoEncontrada = new ErroHttp(404, "Imagem não encontrada.");
  if (!/^[a-f0-9-]{36}\.(?:jpg|png|webp|pdf)$/.test(chave)) throw naoEncontrada;
  const imagem = request.method === "GET" ? await bucket.get(chave) : null;
  const arquivo = request.method === "HEAD" ? await bucket.head(chave) : imagem;
  if (!arquivo) throw naoEncontrada;

  const headers = new Headers();
  arquivo.writeHttpMetadata(headers);
  headers.set("Content-Length", String(arquivo.size));
  headers.set("ETag", arquivo.httpEtag);
  headers.set("Cache-Control", "public, max-age=31536000, immutable");
  headers.set("X-Content-Type-Options", "nosniff");
  return new Response(imagem?.body ?? null, { headers });
}
