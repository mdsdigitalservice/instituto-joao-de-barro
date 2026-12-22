"use client";

import { useCallback, useEffect, useState } from "react";
import { aplicarEdicao, projetos, statusRotulo, type Projeto } from "@/content/projetos";
import { eixos } from "@/content/institucional";
import { api, deLinhas, deParagrafos, dePares, enviarFoto, linhas, paraPares } from "./api";
import { Fotos } from "./Fotos";
import { BotaoIcone, Chave, IcApagar, IcEditar, IcPublicar, IcVer } from "./Icones";

type Edicoes = Record<string, Partial<Projeto>>;

// Campos que o painel edita. Seções especiais (agenda, premiação etc.) continuam no código.
type Form = {
  titulo: string; rotulo: string; status: Projeto["status"]; periodoCurto: string; local: string;
  resumo: string; tagsCartao: string; intro: string; tags: string; sobre: string; numeros: string; frentes: string;
  impactoTitulo: string; impacto: string; info: string; realizacao: string; transparencia: string;
  galeriaTexto: string; capa: string; fotos: string[];
};

const paraForm = (p: Projeto): Form => ({
  titulo: p.titulo, rotulo: p.rotulo, status: p.status, periodoCurto: p.periodoCurto, local: p.local,
  resumo: p.resumo, tagsCartao: p.tagsCartao.join(", "), intro: p.intro, tags: p.tags.join(", "),
  sobre: p.sobre.join("\n\n"), numeros: linhas(p.numeros), frentes: linhas(p.frentes),
  impactoTitulo: p.impacto.titulo, impacto: p.impacto.paragrafos.join("\n\n"),
  info: paraPares(p.info), realizacao: paraPares(p.realizacao), transparencia: paraPares(p.transparencia),
  galeriaTexto: p.galeriaTexto, capa: p.capa ?? "", fotos: p.fotos,
});
const virgulas = (t: string) => t.split(",").map((x) => x.trim()).filter(Boolean);

function dePForm(f: Form): Partial<Projeto> {
  return {
    titulo: f.titulo.trim(), rotulo: f.rotulo.trim(), status: f.status, periodoCurto: f.periodoCurto.trim(), local: f.local.trim(),
    resumo: f.resumo.trim(), tagsCartao: virgulas(f.tagsCartao), intro: f.intro.trim(), tags: virgulas(f.tags),
    sobre: deParagrafos(f.sobre), numeros: deLinhas(f.numeros), frentes: deLinhas(f.frentes),
    impacto: { titulo: f.impactoTitulo.trim(), paragrafos: deParagrafos(f.impacto) },
    info: dePares(f.info), realizacao: dePares(f.realizacao), transparencia: dePares(f.transparencia),
    galeriaTexto: f.galeriaTexto.trim(), capa: f.capa, fotos: f.fotos,
  };
}

export function ProjetosPainel({ avisar }: { avisar: (m: string) => void }) {
  const [edicoes, setEdicoes] = useState<Edicoes | null>(null);
  const [slug, setSlug] = useState<string | null>(null);
  const [f, setF] = useState<Form | null>(null);
  const [sujo, setSujo] = useState(false);
  const [msg, setMsg] = useState("");
  const [ocupado, setOcupado] = useState(false);

  const carregar = useCallback(async () => {
    try { setEdicoes(await api("/api/admin/projetos")); } catch (e) { setMsg((e as Error).message); setEdicoes({}); }
  }, []);
  useEffect(() => { carregar(); }, [carregar]);

  const atual = (s: string) => aplicarEdicao(projetos.find((p) => p.slug === s)!, edicoes?.[s]);
  const original = (s: string) => aplicarEdicao(projetos.find((p) => p.slug === s)!);

  const marcas = (s: string) => { const e = (edicoes?.[s] ?? {}) as Record<string, unknown>; return Object.fromEntries(Object.entries(e).filter(([k]) => k === "ativo" || k === "removido")); };
  async function gravar(s: string, dados: Record<string, unknown>) {
    if (Object.keys(dados).length) await api(`/api/admin/projetos/${s}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(dados) });
    else await api(`/api/admin/projetos/${s}`, { method: "DELETE" });
  }
  async function alternar(s: string, ativo: boolean) {
    const e = { ...((edicoes?.[s] ?? {}) as Record<string, unknown>) };
    if (ativo) delete e.ativo; else e.ativo = false;
    try { await gravar(s, e); await carregar(); avisar(ativo ? "Projeto ativado. Aparece no site em cerca de 2 minutos." : "Projeto desativado. Sai do site em cerca de 2 minutos."); } catch (er) { setMsg((er as Error).message); }
  }
  async function apagar(s: string, titulo: string) {
    if (!confirm(`Apagar “${titulo}” do site? Ele some das páginas e só pode ser recuperado aqui, pelo botão de recuperar.`)) return;
    const e = { ...((edicoes?.[s] ?? {}) as Record<string, unknown>), removido: true };
    try { await gravar(s, e); await carregar(); avisar("Projeto apagado. O site é atualizado em cerca de 2 minutos."); } catch (er) { setMsg((er as Error).message); }
  }
  async function recuperar(s: string) {
    const e = { ...((edicoes?.[s] ?? {}) as Record<string, unknown>) };
    delete e.removido;
    try { await gravar(s, e); await carregar(); avisar("Projeto recuperado. Volta ao site em cerca de 2 minutos."); } catch (er) { setMsg((er as Error).message); }
  }

  function abrir(s: string) { setSlug(s); setF(paraForm(atual(s))); setSujo(false); setMsg(""); }
  function fechar() { if (!sujo || confirm("Descartar as alterações que ainda não foram salvas?")) setSlug(null); }
  const campo = <K extends keyof Form>(k: K, v: Form[K]) => { setF((x) => (x ? { ...x, [k]: v } : x)); setSujo(true); };

  async function salvar() {
    if (!slug || !f) return;
    if (!f.titulo.trim() || !f.resumo.trim() || !f.intro.trim()) { setMsg("Preencha título, resumo e introdução."); return; }
    // Só envia o que mudou em relação ao conteúdo original do site.
    const base = dePForm(paraForm(original(slug))) as Record<string, unknown>;
    const novo = dePForm(f) as Record<string, unknown>;
    const diff = Object.fromEntries(Object.keys(novo).filter((k) => JSON.stringify(novo[k]) !== JSON.stringify(base[k])).map((k) => [k, novo[k]]));
    setOcupado(true); setMsg("");
    try {
      await gravar(slug, { ...marcas(slug), ...diff });
      setSlug(null); setSujo(false); await carregar();
      avisar("Projeto salvo. O site é atualizado em cerca de 2 minutos.");
    } catch (e) { setMsg((e as Error).message); }
    setOcupado(false);
  }

  async function restaurar() {
    if (!slug || !confirm("Voltar este projeto ao texto e às fotos originais do site? As suas edições serão perdidas.")) return;
    setOcupado(true);
    try { await gravar(slug, marcas(slug)); setSlug(null); setSujo(false); await carregar(); avisar("Projeto restaurado ao original. O site é atualizado em cerca de 2 minutos."); }
    catch (e) { setMsg((e as Error).message); }
    setOcupado(false);
  }

  async function trocarCapa(arqs: FileList | null) {
    if (!arqs?.[0]) return;
    setOcupado(true); setMsg("");
    try { campo("capa", await enviarFoto(arqs[0])); } catch (e) { setMsg((e as Error).message); }
    setOcupado(false);
  }

  if (slug && f) {
    const editado = !!edicoes?.[slug];
    return (
      <section className="admin-form">
        <button className="admin-link" onClick={fechar}>← Voltar para os projetos</button>
        <h2>Editar projeto</h2>
        <p className="admin-sub">{eixos.find((e) => e.id === original(slug).eixo)?.nome}. As seções especiais da página (agenda, premiação, quadros) são ajustadas pela MDS Digital.</p>

        <fieldset><legend>Identificação</legend>
          <label>Título<input value={f.titulo} maxLength={200} onChange={(e) => campo("titulo", e.target.value)} /></label>
          <label>Linha acima do título<input value={f.rotulo} maxLength={200} onChange={(e) => campo("rotulo", e.target.value)} /></label>
          <div className="admin-linha">
            <label>Situação<select value={f.status} onChange={(e) => campo("status", e.target.value as Projeto["status"])}><option value="execucao">Em execução</option><option value="realizado">Realizado</option></select></label>
            <label>Período<input value={f.periodoCurto} maxLength={100} onChange={(e) => campo("periodoCurto", e.target.value)} /></label>
          </div>
          <label>Local<input value={f.local} maxLength={200} onChange={(e) => campo("local", e.target.value)} /></label>
        </fieldset>

        <fieldset><legend>Cartão na lista de projetos</legend>
          <label>Resumo<textarea rows={3} value={f.resumo} maxLength={600} onChange={(e) => campo("resumo", e.target.value)} /><small className="admin-contador">{f.resumo.length}/600</small></label>
          <label>Etiquetas do cartão (separe por vírgula)<input value={f.tagsCartao} onChange={(e) => campo("tagsCartao", e.target.value)} /></label>
        </fieldset>

        <fieldset><legend>Página do projeto</legend>
          <label>Introdução<textarea rows={4} value={f.intro} maxLength={1500} onChange={(e) => campo("intro", e.target.value)} /></label>
          <label>Etiquetas (separe por vírgula)<input value={f.tags} onChange={(e) => campo("tags", e.target.value)} /></label>
          <label>Sobre o projeto<textarea rows={8} value={f.sobre} onChange={(e) => campo("sobre", e.target.value)} /><small className="admin-contador">Separe os parágrafos com uma linha em branco.</small></label>
          <label>Números (um por linha)<textarea rows={5} value={f.numeros} onChange={(e) => campo("numeros", e.target.value)} /></label>
          <label>Frentes de atuação (uma por linha)<textarea rows={5} value={f.frentes} onChange={(e) => campo("frentes", e.target.value)} /></label>
          <label>Título do impacto<input value={f.impactoTitulo} maxLength={200} onChange={(e) => campo("impactoTitulo", e.target.value)} /></label>
          <label>Texto do impacto<textarea rows={6} value={f.impacto} onChange={(e) => campo("impacto", e.target.value)} /></label>
        </fieldset>

        <fieldset><legend>Quadros de informações</legend>
          <p className="admin-sub">Uma linha por item, no formato <b>Título | Valor</b>.</p>
          <label>Informações gerais<textarea rows={6} value={f.info} onChange={(e) => campo("info", e.target.value)} /></label>
          <label>Realização<textarea rows={4} value={f.realizacao} onChange={(e) => campo("realizacao", e.target.value)} /></label>
          <label>Transparência<textarea rows={4} value={f.transparencia} onChange={(e) => campo("transparencia", e.target.value)} /></label>
        </fieldset>

        <fieldset><legend>Fotos</legend>
          <p className="admin-sub">Foto de capa (aparece no cartão)</p>
          {f.capa && <img className="admin-capa" src={f.capa} alt="" />}
          <label className="admin-envio">
            <span className="btn btn-claro">{ocupado ? "Enviando..." : f.capa ? "Trocar foto de capa" : "+ Enviar foto de capa"}</span>
            <input type="file" accept="image/*" hidden onChange={(e) => { trocarCapa(e.target.files); e.target.value = ""; }} />
          </label>
          <label>Texto acima da galeria<textarea rows={2} value={f.galeriaTexto} maxLength={600} onChange={(e) => campo("galeriaTexto", e.target.value)} /></label>
          <p className="admin-sub">Galeria de fotos ({f.fotos.length})</p>
          <Fotos fotos={f.fotos} aoMudar={(x) => campo("fotos", x)} aoErro={setMsg} />
        </fieldset>

        {msg && <p className="admin-erro">{msg}</p>}
        <div className="admin-linha admin-barra">
          <button className="btn" onClick={salvar} disabled={ocupado}>{ocupado ? "Aguarde..." : "Salvar projeto"}</button>
          <button className="btn btn-claro" onClick={fechar}>Cancelar</button>
          {editado && <button className="admin-link admin-perigo" onClick={restaurar} disabled={ocupado}>Restaurar original</button>}
        </div>
      </section>
    );
  }

  return (
    <section className="admin-bloco">
      <div className="admin-topo"><div><h2>Projetos</h2><p className="admin-sub">Edite textos e fotos dos projetos que aparecem no site.</p></div></div>
      {msg && <p className="admin-erro">{msg}</p>}
      <ul className="admin-lista">
        {projetos.map((o) => {
          const p = atual(o.slug);
          const m = marcas(o.slug) as { ativo?: boolean; removido?: boolean };
          const removido = !!m.removido;
          const ativo = m.ativo !== false;
          return (
            <li key={o.slug} className={removido || !ativo ? "inativo" : undefined}>
              {p.capa && <img className="admin-thumb" src={p.capa} alt="" loading="lazy" />}
              <div className="admin-item">
                <strong>{p.titulo}</strong>
                <span>{statusRotulo[p.status]} · {p.fotos.length} fotos {removido ? <i className="admin-selo">Apagado</i> : !ativo ? <i className="admin-selo">Desativado</i> : edicoes?.[o.slug] && Object.keys(edicoes[o.slug]).some((k) => k !== "ativo") && <i className="admin-selo ok">Editado</i>}</span>
              </div>
              <div className="admin-acoes">
                {removido ? <BotaoIcone titulo="Recuperar projeto" onClick={() => recuperar(o.slug)}><IcPublicar /></BotaoIcone> : <>
                  {ativo && <BotaoIcone titulo="Ver no site" href={`/projetos/${o.slug}/`}><IcVer /></BotaoIcone>}
                  <BotaoIcone titulo="Editar" onClick={() => abrir(o.slug)} desativado={!edicoes}><IcEditar /></BotaoIcone>
                  <Chave ligado={ativo} rotulo={ativo ? "Ativo no site — clique para desativar" : "Desativado — clique para ativar"} onClick={() => alternar(o.slug, !ativo)} desativado={!edicoes} />
                  <BotaoIcone titulo="Apagar" perigo onClick={() => apagar(o.slug, p.titulo)} desativado={!edicoes}><IcApagar /></BotaoIcone>
                </>}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
