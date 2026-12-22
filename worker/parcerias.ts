import { ErroHttp, json, lerJson, metodoNaoPermitido, objeto } from "./http";
import type { Ambiente } from "./env";

type Linha = { id: string; dados: string; ativo: number; ordem: number };

const parcer = (l: Linha) => ({ id: l.id, ...(JSON.parse(l.dados) as Record<string, unknown>), ativo: l.ativo === 1, ordem: l.ordem });

function texto(valor: unknown, campo: string, maximo: number, opcional = false): string {
  if (typeof valor !== "string" || valor.length > maximo || (!opcional && !valor.trim())) {
    throw new ErroHttp(400, `${campo} ${opcional ? "deve ser um texto" : "é obrigatório"} e aceita até ${maximo} caracteres.`);
  }
  return valor.trim();
}
const ouNulo = (v: unknown, campo: string, max: number) => (typeof v === "string" && v.trim() ? texto(v, campo, max) : null);

function data(v: unknown, campo: string, opcional = false): string | null {
  if (opcional && (v === null || v === "" || v === undefined)) return null;
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v) || new Date(`${v}T00:00:00Z`).toISOString().slice(0, 10) !== v) throw new ErroHttp(400, `${campo} é uma data inválida.`);
  return v;
}

function caminho(valor: unknown, campo: string, ext: RegExp, opcional = false): string {
  const c = texto(valor ?? "", campo, 512, opcional);
  if (!c && opcional) return "";
  if (!/^\/(?:documentos|midia)(?:\/[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)+$/.test(c) || !ext.test(c)) throw new ErroHttp(400, `${campo} tem um caminho inválido.`);
  return c;
}

async function ler(request: Request) {
  const d = await lerJson(request, 128 * 1024);
  if (!objeto(d)) throw new ErroHttp(400, "Informe os dados da parceria.");
  if (typeof d.ativo !== "boolean") throw new ErroHttp(400, "Informe se a parceria está ativa.");
  if (typeof d.ordem !== "number" || !Number.isInteger(d.ordem) || d.ordem < 0 || d.ordem > 100000) throw new ErroHttp(400, "Ordem inválida.");
  if (!Array.isArray(d.dados) || d.dados.length > 30) throw new ErroHttp(400, "Os dados aceitam até 30 linhas.");
  const dados = d.dados.map((p) => {
    if (!Array.isArray(p) || p.length !== 2) throw new ErroHttp(400, "Linha de dados inválida.");
    return [texto(p[0], "O título do dado", 200), texto(p[1], "O valor do dado", 600)];
  });
  const conteudo = {
    area: texto(d.area, "A área", 80), titulo: texto(d.titulo, "O título", 250), orgao: texto(d.orgao, "O órgão", 200),
    valor: ouNulo(d.valor, "O valor", 60), inicio: data(d.inicio, "O início"), fim: data(d.fim, "O fim", true),
    status: ouNulo(d.status, "A situação", 100), vigencia: ouNulo(d.vigencia, "A vigência", 150),
    resumo: texto(d.resumo, "O resumo", 1500), instrumento: texto(d.instrumento, "O instrumento", 300), referencia: ouNulo(d.referencia, "A referência", 300),
    partesRotulo: texto(d.partesRotulo, "O rótulo das partes", 60), partes: texto(d.partes, "As partes", 1500), objeto: texto(d.objeto, "O objeto", 2000),
    dados, nota: ouNulo(d.nota, "A nota", 1500),
    documento: texto(d.documento, "O nome do documento", 200), baixar: texto(d.baixar, "O texto do botão baixar", 200),
    pdf: caminho(d.pdf, "O PDF", /\.pdf$/), capa: caminho(d.capa, "A capa", /\.(?:jpg|png|webp)$/, true),
  };
  return { conteudo: JSON.stringify(conteudo), ativo: d.ativo ? 1 : 0, ordem: d.ordem };
}

export async function listarParcerias(db: Ambiente["DB"], publica: boolean): Promise<Response> {
  const { results } = await db.prepare(`SELECT * FROM parcerias ${publica ? "WHERE ativo = 1" : ""} ORDER BY ordem, id`).all<Linha>();
  return json(results.map(parcer));
}

export async function administrarParcerias(request: Request, db: Ambiente["DB"], id?: string): Promise<Response> {
  if (id === undefined) {
    if (request.method === "GET") return listarParcerias(db, false);
    if (request.method !== "POST") return metodoNaoPermitido("GET, POST");
    const x = await ler(request);
    const novo = crypto.randomUUID();
    await db.prepare("INSERT INTO parcerias (id, dados, ativo, ordem, atualizado_em) VALUES (?,?,?,?,?)").bind(novo, x.conteudo, x.ativo, x.ordem, new Date().toISOString()).run();
    return json({ id: novo }, 201);
  }
  if (request.method === "PUT") {
    const x = await ler(request);
    const r = await db.prepare("UPDATE parcerias SET dados=?, ativo=?, ordem=?, atualizado_em=? WHERE id=?").bind(x.conteudo, x.ativo, x.ordem, new Date().toISOString(), id).run();
    if (r.meta.changes === 0) throw new ErroHttp(404, "Parceria não encontrada.");
    return json({ ok: true });
  }
  if (request.method === "DELETE") {
    const r = await db.prepare("DELETE FROM parcerias WHERE id = ?").bind(id).run();
    if (r.meta.changes === 0) throw new ErroHttp(404, "Parceria não encontrada.");
    return json({ ok: true });
  }
  return metodoNaoPermitido("PUT, DELETE");
}
