export class ErroHttp extends Error {
  constructor(readonly status: number, mensagem: string) {
    super(mensagem);
  }
}

export function json(dados: unknown, status = 200, headers?: HeadersInit): Response {
  const resposta = new Headers(headers);
  resposta.set("Cache-Control", "no-store");
  return Response.json(dados, { status, headers: resposta });
}

export function metodoNaoPermitido(allow: string): Response {
  return json({ erro: "Método não permitido." }, 405, { Allow: allow });
}

export function objeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === "object" && valor !== null && !Array.isArray(valor);
}

export function limitarCorpo(request: Request, limite: number): Response {
  if (Number(request.headers.get("Content-Length")) > limite) {
    throw new ErroHttp(413, "O corpo da solicitação excede o tamanho permitido.");
  }

  let tamanho = 0;
  const corpo = request.body?.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(bloco, controller) {
      tamanho += bloco.byteLength;
      if (tamanho > limite) {
        throw new ErroHttp(413, "O corpo da solicitação excede o tamanho permitido.");
      }
      controller.enqueue(bloco);
    },
  }));
  return new Response(corpo, { headers: request.headers });
}

export async function lerJson(request: Request, limite: number): Promise<unknown> {
  const tipo = request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase();
  if (tipo !== "application/json") {
    throw new ErroHttp(415, "Envie os dados no formato JSON.");
  }
  try {
    return await limitarCorpo(request, limite).json();
  } catch (erro) {
    if (erro instanceof ErroHttp) throw erro;
    throw new ErroHttp(400, "JSON inválido.");
  }
}
