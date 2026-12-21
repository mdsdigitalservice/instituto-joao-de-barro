import { ErroHttp, json, lerJson, metodoNaoPermitido, objeto } from "./http";
import type { Ambiente } from "./env";

type LinhaNoticia = {
  id: string;
  slug: string;
  data: string;
  titulo: string;
  resumo: string;
  paragrafos: string;
  capa_arquivo: string;
  capa_legenda: string;
  fotos: string;
  publicada: number;
  criada_em: string;
  atualizada_em: string;
};

function noticia(linha: LinhaNoticia) {
  return {
    id: linha.id,
    slug: linha.slug,
    data: linha.data,
    titulo: linha.titulo,
    resumo: linha.resumo,
    paragrafos: JSON.parse(linha.paragrafos) as string[],
    capa: { arquivo: linha.capa_arquivo, legenda: linha.capa_legenda },
    fotos: JSON.parse(linha.fotos) as string[],
    publicada: linha.publicada === 1,
    criadaEm: linha.criada_em,
    atualizadaEm: linha.atualizada_em,
  };
}

function texto(valor: unknown, campo: string, maximo: number, opcional = false): string {
  if (typeof valor !== "string" || valor.length > maximo || (!opcional && !valor.trim())) {
    const exigencia = opcional ? "deve ser um texto" : "é obrigatório";
    throw new ErroHttp(400, `${campo} ${exigencia} e aceita até ${maximo} caracteres.`);
  }
  return valor.trim();
}

function caminhoImagem(valor: unknown): string {
  const caminho = texto(valor, "O caminho da imagem", 512);
  if (!/^\/(?:img\/noticias|midia)(?:\/[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)+$/.test(caminho)) {
    throw new ErroHttp(400, "A imagem deve usar um caminho em /img/noticias/ ou /midia/.");
  }
  return caminho;
}

async function lerNoticia(request: Request) {
  const dados = await lerJson(request, 1024 * 1024);
  if (!objeto(dados)) throw new ErroHttp(400, "Informe os dados da notícia.");

  const slug = texto(dados.slug, "O slug", 120);
  if (!/^[a-z0-9-]+$/.test(slug)) {
    throw new ErroHttp(400, "O slug deve conter apenas letras minúsculas, números e hífens.");
  }
  const data = dados.data;
  if (typeof data !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(data)) {
    throw new ErroHttp(400, "Informe a data no formato AAAA-MM-DD.");
  }
  const instante = new Date(`${data}T00:00:00Z`);
  if (!Number.isFinite(instante.getTime()) || instante.toISOString().slice(0, 10) !== data) {
    throw new ErroHttp(400, "A data informada não existe.");
  }
  if (!Array.isArray(dados.paragrafos) || dados.paragrafos.length < 1 || dados.paragrafos.length > 40) {
    throw new ErroHttp(400, "Informe entre 1 e 40 parágrafos.");
  }
  if (!objeto(dados.capa)) throw new ErroHttp(400, "Informe a capa da notícia.");
  if (!Array.isArray(dados.fotos) || dados.fotos.length > 30) {
    throw new ErroHttp(400, "Informe uma lista com até 30 fotos.");
  }
  if (typeof dados.publicada !== "boolean") {
    throw new ErroHttp(400, "Informe se a notícia está publicada.");
  }

  return {
    slug,
    data,
    titulo: texto(dados.titulo, "O título", 200),
    resumo: texto(dados.resumo, "O resumo", 600),
    paragrafos: JSON.stringify(dados.paragrafos.map((p) => texto(p, "Cada parágrafo", 4000))),
    capaArquivo: caminhoImagem(dados.capa.arquivo),
    capaLegenda: texto(dados.capa.legenda, "A legenda", 500, true),
    fotos: JSON.stringify(dados.fotos.map(caminhoImagem)),
    publicada: dados.publicada ? 1 : 0,
  };
}

export async function listar(db: Ambiente["DB"], publica: boolean): Promise<Response> {
  const consulta = publica
    ? "SELECT * FROM noticias WHERE publicada = 1 ORDER BY data DESC, criada_em DESC, id DESC"
    : "SELECT * FROM noticias ORDER BY data DESC, criada_em DESC, id DESC";
  const { results } = await db.prepare(consulta).all<LinhaNoticia>();
  return json(results.map(noticia));
}

export async function buscar(db: Ambiente["DB"], chave: string, publica: boolean): Promise<Response> {
  const consulta = publica
    ? "SELECT * FROM noticias WHERE slug = ? AND publicada = 1"
    : "SELECT * FROM noticias WHERE id = ?";
  const linha = await db.prepare(consulta).bind(chave).first<LinhaNoticia>();
  if (!linha) throw new ErroHttp(404, "Notícia não encontrada.");
  return json(noticia(linha));
}

async function salvar(request: Request, db: Ambiente["DB"], id?: string): Promise<Response> {
  const dados = await lerNoticia(request);
  const valores = [
    dados.slug, dados.data, dados.titulo, dados.resumo, dados.paragrafos,
    dados.capaArquivo, dados.capaLegenda, dados.fotos, dados.publicada,
  ];
  const agora = new Date().toISOString();
  const conflito = new ErroHttp(409, "Já existe uma notícia com esse slug.");

  if (id === undefined) {
    const novoId = crypto.randomUUID();
    const linha = await db.prepare(`
      INSERT INTO noticias (
        slug, data, titulo, resumo, paragrafos, capa_arquivo, capa_legenda,
        fotos, publicada, atualizada_em, criada_em, id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT (slug) DO NOTHING RETURNING *
    `).bind(...valores, agora, agora, novoId).first<LinhaNoticia>();
    if (!linha) throw conflito;
    return json(noticia(linha), 201, { Location: `/api/admin/noticias/${novoId}` });
  }

  const [alteracao, existente] = await db.batch<LinhaNoticia>([
    db.prepare(`
      UPDATE noticias SET slug = ?, data = ?, titulo = ?, resumo = ?, paragrafos = ?,
        capa_arquivo = ?, capa_legenda = ?, fotos = ?, publicada = ?, atualizada_em = ?
      WHERE id = ? AND NOT EXISTS (SELECT 1 FROM noticias WHERE slug = ? AND id <> ?)
      RETURNING *
    `).bind(...valores, agora, id, dados.slug, id),
    db.prepare("SELECT id FROM noticias WHERE id = ?").bind(id),
  ]);
  if (alteracao.results[0]) return json(noticia(alteracao.results[0]));
  if (existente.results.length) throw conflito;
  throw new ErroHttp(404, "Notícia não encontrada.");
}

export async function administrarNoticias(request: Request, db: Ambiente["DB"], id?: string): Promise<Response> {
  if (id === undefined) {
    if (request.method === "GET") return listar(db, false);
    if (request.method === "POST") return salvar(request, db);
    return metodoNaoPermitido("GET, POST");
  }
  if (request.method === "GET") return buscar(db, id, false);
  if (request.method === "PUT") return salvar(request, db, id);
  if (request.method === "DELETE") {
    const resultado = await db.prepare("DELETE FROM noticias WHERE id = ?").bind(id).run();
    if (resultado.meta.changes === 0) throw new ErroHttp(404, "Notícia não encontrada.");
    return json({ ok: true });
  }
  return metodoNaoPermitido("GET, PUT, DELETE");
}
