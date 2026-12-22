import { ErroHttp, json, lerJson, metodoNaoPermitido, objeto } from "./http";
import type { Ambiente } from "./env";

// O painel edita só os campos abaixo; estrutura complexa (seções, eixo, documento) continua no código do site.
// Guardamos apenas o que foi alterado e o site mistura com o conteúdo original ao ser gerado.

function texto(valor: unknown, campo: string, maximo: number, opcional = false): string {
  if (typeof valor !== "string" || valor.length > maximo || (!opcional && !valor.trim())) {
    throw new ErroHttp(400, `${campo} é inválido: use um texto${opcional ? "" : " não vazio"} de até ${maximo} caracteres.`);
  }
  return valor.trim();
}

function lista(valor: unknown, campo: string, itens: number, maximo: number): string[] {
  if (!Array.isArray(valor) || valor.length > itens) throw new ErroHttp(400, `${campo} aceita até ${itens} itens.`);
  return valor.map((v) => texto(v, campo, maximo)).filter(Boolean);
}

function pares(valor: unknown, campo: string): [string, string][] {
  if (!Array.isArray(valor) || valor.length > 30) throw new ErroHttp(400, `${campo} aceita até 30 linhas.`);
  return valor.map((p) => {
    if (!Array.isArray(p) || p.length !== 2) throw new ErroHttp(400, `${campo} tem uma linha inválida.`);
    return [texto(p[0], campo, 200), texto(p[1], campo, 600)] as [string, string];
  });
}

function imagem(valor: unknown): string {
  const caminho = texto(valor, "O caminho da imagem", 512);
  if (!/^\/(?:img\/projetos|midia)(?:\/[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)+$/.test(caminho)) {
    throw new ErroHttp(400, "A imagem deve usar um caminho em /img/projetos/ ou /midia/.");
  }
  return caminho;
}

function limpar(dados: Record<string, unknown>): Record<string, unknown> {
  const o: Record<string, unknown> = {};
  const tem = (k: string) => dados[k] !== undefined;
  if (tem("ativo")) {
    if (typeof dados.ativo !== "boolean") throw new ErroHttp(400, "Valor inv�lido para ativo.");
    o.ativo = dados.ativo;
  }
  if (tem("removido")) {
    if (typeof dados.removido !== "boolean") throw new ErroHttp(400, "Valor inv�lido para removido.");
    o.removido = dados.removido;
  }
  if (tem("titulo")) o.titulo = texto(dados.titulo, "O título", 200);
  if (tem("rotulo")) o.rotulo = texto(dados.rotulo, "O rótulo", 200);
  if (tem("periodoCurto")) o.periodoCurto = texto(dados.periodoCurto, "O período", 100);
  if (tem("local")) o.local = texto(dados.local, "O local", 200);
  if (tem("resumo")) o.resumo = texto(dados.resumo, "O resumo", 600);
  if (tem("intro")) o.intro = texto(dados.intro, "A introdução", 1500);
  if (tem("galeriaTexto")) o.galeriaTexto = texto(dados.galeriaTexto, "O texto da galeria", 600);
  if (tem("status")) {
    if (dados.status !== "execucao" && dados.status !== "realizado") throw new ErroHttp(400, "Situação inválida.");
    o.status = dados.status;
  }
  if (tem("tagsCartao")) o.tagsCartao = lista(dados.tagsCartao, "As etiquetas do cartão", 8, 60);
  if (tem("tags")) o.tags = lista(dados.tags, "As etiquetas", 12, 60);
  if (tem("sobre")) o.sobre = lista(dados.sobre, "O texto Sobre", 20, 4000);
  if (tem("numeros")) o.numeros = lista(dados.numeros, "Os números", 20, 300);
  if (tem("frentes")) o.frentes = lista(dados.frentes, "As frentes de atuação", 20, 300);
  if (tem("info")) o.info = pares(dados.info, "As informações");
  if (tem("realizacao")) o.realizacao = pares(dados.realizacao, "A realização");
  if (tem("transparencia")) o.transparencia = pares(dados.transparencia, "A transparência");
  if (tem("impacto")) {
    if (!objeto(dados.impacto)) throw new ErroHttp(400, "Impacto inválido.");
    o.impacto = {
      titulo: texto(dados.impacto.titulo, "O título do impacto", 200),
      paragrafos: lista(dados.impacto.paragrafos, "Os parágrafos do impacto", 10, 4000),
    };
  }
  if (tem("capa")) o.capa = dados.capa === "" ? "" : imagem(dados.capa);
  if (tem("fotos")) {
    if (!Array.isArray(dados.fotos) || dados.fotos.length > 60) throw new ErroHttp(400, "A galeria aceita até 60 fotos.");
    o.fotos = dados.fotos.map(imagem);
  }
  return o;
}

export async function edicoes(db: Ambiente["DB"]): Promise<Response> {
  const { results } = await db.prepare("SELECT slug, dados FROM projetos_edicoes").all<{ slug: string; dados: string }>();
  return json(Object.fromEntries(results.map((r) => [r.slug, JSON.parse(r.dados)])));
}

export async function administrarProjetos(request: Request, db: Ambiente["DB"], slug?: string): Promise<Response> {
  if (slug === undefined) return request.method === "GET" ? edicoes(db) : metodoNaoPermitido("GET");
  if (request.method === "PUT") {
    const corpo = await lerJson(request, 256 * 1024);
    if (!objeto(corpo)) throw new ErroHttp(400, "Informe os dados do projeto.");
    const dados = limpar(corpo);
    await db.prepare(`
      INSERT INTO projetos_edicoes (slug, dados, atualizada_em) VALUES (?, ?, ?)
      ON CONFLICT (slug) DO UPDATE SET dados = excluded.dados, atualizada_em = excluded.atualizada_em
    `).bind(slug, JSON.stringify(dados), new Date().toISOString()).run();
    return json(dados);
  }
  if (request.method === "DELETE") {
    await db.prepare("DELETE FROM projetos_edicoes WHERE slug = ?").bind(slug).run();
    return json({ ok: true });
  }
  return metodoNaoPermitido("PUT, DELETE");
}
