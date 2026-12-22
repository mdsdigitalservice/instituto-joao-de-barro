// Lê os dados do painel (Cloudflare D1) na hora de gerar o site.
// Usa node:https de propósito: o fetch do Next.js, num site estático, recusa leituras sem cache dentro das páginas
// e o conteúdo do painel acabava ignorado em silêncio.
// Devolve null quando o endereço ainda não existe (404): vale então o conteúdo do código.
// Se o painel falhar de verdade, tenta de novo; na Cloudflare (WORKERS_CI) o build falha em vez de publicar um site desatualizado.
const BASE = "https://institutojoaodebarro.org.br";
const memoria = new Map<string, Promise<unknown>>();

async function uma(url: string): Promise<{ status: number; corpo: string }> {
  // Import nativo (webpackIgnore): este arquivo só roda na geração do site, nunca no navegador.
  const { get } = await import(/* webpackIgnore: true */ "node:https");
  return new Promise((ok, falha) => {
    const req = get(url, { timeout: 10000, headers: { Accept: "application/json", "Cache-Control": "no-cache" } }, (res: import("node:http").IncomingMessage) => {
      let corpo = "";
      res.setEncoding("utf8");
      res.on("data", (c: string) => (corpo += c));
      res.on("end", () => ok({ status: res.statusCode ?? 0, corpo }));
    });
    req.on("timeout", () => req.destroy(new Error("tempo esgotado")));
    req.on("error", falha);
  });
}

async function buscar(caminho: string): Promise<unknown> {
  let erro = "";
  for (let i = 0; i < 4; i++) {
    try {
      const r = await uma(`${BASE}${caminho}?t=${Date.now()}`);
      if (r.status === 404) return null;
      if (r.status === 200) return JSON.parse(r.corpo);
      erro = `HTTP ${r.status}`;
    } catch (e) {
      erro = String(e);
    }
    await new Promise((resolve) => setTimeout(resolve, 1500 * (i + 1)));
  }
  if (process.env.WORKERS_CI) throw new Error(`Não foi possível ler ${caminho} do painel (${erro}). Build interrompido para não publicar o site desatualizado.`);
  console.warn(`Painel indisponível em ${caminho} (${erro}); usando o conteúdo do código.`);
  return null;
}

export function dadosDoPainel(caminho: string): Promise<unknown> {
  let p = memoria.get(caminho);
  if (!p) { p = buscar(caminho); memoria.set(caminho, p); }
  return p;
}
