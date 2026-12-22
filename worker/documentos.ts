import { ErroHttp, json, lerJson, metodoNaoPermitido, objeto } from "./http";
import type { Ambiente } from "./env";

type Linha = { id: string; titulo: string; categoria: string; data: string; descricao: string; paginas: number; pdf: string; capa: string; ativo: number; ordem: number; atualizado_em: string };

const doc = (l: Linha) => ({ id: l.id, titulo: l.titulo, categoria: l.categoria, data: l.data, descricao: l.descricao, paginas: l.paginas, pdf: l.pdf, capa: l.capa, ativo: l.ativo === 1, ordem: l.ordem });

function texto(valor: unknown, campo: string, maximo: number, opcional = false): string {
  if (typeof valor !== "string" || valor.length > maximo || (!opcional && !valor.trim())) {
    throw new ErroHttp(400, `${campo} ${opcional ? "deve ser um texto" : "é obrigatório"} e aceita até ${maximo} caracteres.`);
  }
  return valor.trim();
}

function caminho(valor: unknown, campo: string, ext: RegExp, opcional = false): string {
  const c = texto(valor, campo, 512, opcional);
  if (!c && opcional) return "";
  if (!/^\/(?:documentos|midia)(?:\/[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)+$/.test(c) || !ext.test(c)) {
    throw new ErroHttp(400, `${campo} tem um caminho inválido.`);
  }
  return c;
}

async function ler(request: Request) {
  const d = await lerJson(request, 64 * 1024);
  if (!objeto(d)) throw new ErroHttp(400, "Informe os dados do documento.");
  const data = d.data;
  if (typeof data !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(data) || new Date(`${data}T00:00:00Z`).toISOString().slice(0, 10) !== data) {
    throw new ErroHttp(400, "Informe uma data válida.");
  }
  if (typeof d.paginas !== "number" || !Number.isInteger(d.paginas) || d.paginas < 1 || d.paginas > 2000) throw new ErroHttp(400, "Informe o número de páginas.");
  if (typeof d.ativo !== "boolean") throw new ErroHttp(400, "Informe se o documento está ativo.");
  if (typeof d.ordem !== "number" || !Number.isInteger(d.ordem) || d.ordem < 0 || d.ordem > 100000) throw new ErroHttp(400, "Ordem inválida.");
  return {
    titulo: texto(d.titulo, "O título", 200), categoria: texto(d.categoria, "A categoria", 80), data,
    descricao: texto(d.descricao, "A descrição", 600), paginas: d.paginas, ativo: d.ativo ? 1 : 0, ordem: d.ordem,
    pdf: caminho(d.pdf, "O PDF", /\.pdf$/), capa: caminho(d.capa ?? "", "A capa", /\.(?:jpg|png|webp)$/, true),
  };
}

export async function listarDocumentos(db: Ambiente["DB"], publica: boolean): Promise<Response> {
  const { results } = await db.prepare(`SELECT * FROM documentos ${publica ? "WHERE ativo = 1" : ""} ORDER BY ordem, data DESC, id`).all<Linha>();
  return json(results.map(doc));
}

export async function administrarDocumentos(request: Request, db: Ambiente["DB"], id?: string): Promise<Response> {
  if (id === undefined) {
    if (request.method === "GET") return listarDocumentos(db, false);
    if (request.method !== "POST") return metodoNaoPermitido("GET, POST");
    const x = await ler(request);
    const novo = crypto.randomUUID();
    await db.prepare("INSERT INTO documentos (id, titulo, categoria, data, descricao, paginas, pdf, capa, ativo, ordem, atualizado_em) VALUES (?,?,?,?,?,?,?,?,?,?,?)")
      .bind(novo, x.titulo, x.categoria, x.data, x.descricao, x.paginas, x.pdf, x.capa, x.ativo, x.ordem, new Date().toISOString()).run();
    return json({ id: novo }, 201);
  }
  if (request.method === "PUT") {
    const x = await ler(request);
    const r = await db.prepare("UPDATE documentos SET titulo=?, categoria=?, data=?, descricao=?, paginas=?, pdf=?, capa=?, ativo=?, ordem=?, atualizado_em=? WHERE id=?")
      .bind(x.titulo, x.categoria, x.data, x.descricao, x.paginas, x.pdf, x.capa, x.ativo, x.ordem, new Date().toISOString(), id).run();
    if (r.meta.changes === 0) throw new ErroHttp(404, "Documento não encontrado.");
    return json({ ok: true });
  }
  if (request.method === "DELETE") {
    const r = await db.prepare("DELETE FROM documentos WHERE id = ?").bind(id).run();
    if (r.meta.changes === 0) throw new ErroHttp(404, "Documento não encontrado.");
    return json({ ok: true });
  }
  return metodoNaoPermitido("PUT, DELETE");
}
