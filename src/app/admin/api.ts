// Funções comuns do painel: chamadas à API, preparo de fotos e utilidades de texto.

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function api(caminho: string, opcoes: RequestInit = {}): Promise<any> {
  const r = await fetch(caminho, { credentials: "same-origin", ...opcoes });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const corpo: any = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(corpo.erro || "Não foi possível concluir."), { status: r.status });
  return corpo;
}

export const slugDe = (t: string) =>
  t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

// Reduz a foto no navegador (1600 px, JPEG): fica leve e perde dados de localização (EXIF).
async function prepararFoto(arq: File): Promise<Blob> {
  const bmp = await createImageBitmap(arq);
  const escala = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * escala);
  c.height = Math.round(bmp.height * escala);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((ok, falha) => c.toBlob((b) => (b ? ok(b) : falha(new Error("Foto inválida."))), "image/jpeg", 0.82));
}

export async function enviarFoto(arq: File): Promise<string> {
  const f = new FormData();
  f.append("arquivo", await prepararFoto(arq), "foto.jpg");
  const r = await api("/api/admin/upload", { method: "POST", body: f });
  return r.url as string;
}

export const linhas = (v: string[]) => v.join("\n");
export const deLinhas = (t: string) => t.split("\n").map((l) => l.trim()).filter(Boolean);
export const paraPares = (v: [string, string][]) => v.map(([a, b]) => `${a} | ${b}`).join("\n");
export const dePares = (t: string): [string, string][] =>
  deLinhas(t).map((l) => { const i = l.indexOf("|"); return i < 0 ? [l, ""] : [l.slice(0, i).trim(), l.slice(i + 1).trim()]; });
export const deParagrafos = (t: string) => t.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
export const dataBR = (d: string) => d.split("-").reverse().join("/");

export async function enviarPdf(arq: File): Promise<string> {
  if (arq.type !== "application/pdf") throw new Error("Escolha um arquivo PDF.");
  if (arq.size > 20 * 1024 * 1024) throw new Error("O PDF passa de 20 MB.");
  const f = new FormData();
  f.append("arquivo", arq, "documento.pdf");
  return (await api("/api/admin/upload", { method: "POST", body: f })).url as string;
}
