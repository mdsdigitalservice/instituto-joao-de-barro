"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { api, dataBR, deParagrafos, enviarFoto, slugDe } from "./api";
import { Fotos } from "./Fotos";
import { BotaoIcone, IcApagar, IcDespublicar, IcEditar, IcPublicar, IcVer } from "./Icones";

type Noticia = {
  id?: string; slug: string; data: string; titulo: string; resumo: string; paragrafos: string[];
  capa: { arquivo: string; legenda: string }; fotos: string[]; publicada: boolean;
};

const vazia = (): Noticia => ({
  slug: "", data: new Date().toISOString().slice(0, 10), titulo: "", resumo: "", paragrafos: [],
  capa: { arquivo: "", legenda: "" }, fotos: [], publicada: true,
});

export function Noticias({ avisar, novo = 0 }: { avisar: (m: string) => void; novo?: number }) {
  const [lista, setLista] = useState<Noticia[] | null>(null);
  const [edit, setEdit] = useState<Noticia | null>(null);
  const [texto, setTexto] = useState("");
  const [sujo, setSujo] = useState(false);
  const [msg, setMsg] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<"todas" | "publicadas" | "rascunhos">("todas");

  const carregar = useCallback(async () => {
    try { setLista(await api("/api/admin/noticias")); } catch (e) { setMsg((e as Error).message); setLista([]); }
  }, []);
  useEffect(() => { carregar(); }, [carregar]);

  const visiveis = useMemo(() => (lista ?? []).filter((n) =>
    (filtro === "todas" || (filtro === "publicadas") === n.publicada) &&
    n.titulo.toLowerCase().includes(busca.trim().toLowerCase())), [lista, busca, filtro]);

  useEffect(() => { if (novo) abrir(vazia()); }, [novo]); // eslint-disable-line react-hooks/exhaustive-deps

  function abrir(n: Noticia) { setEdit(n); setTexto(n.paragrafos.join("\n\n")); setMsg(""); setSujo(false); }
  function fechar() { if (!sujo || confirm("Descartar as alterações que ainda não foram salvas?")) setEdit(null); }
  const campo = <K extends keyof Noticia>(k: K, v: Noticia[K]) => { setEdit((e) => (e ? { ...e, [k]: v } : e)); setSujo(true); };

  async function gravar(n: Noticia, paragrafos = n.paragrafos) {
    const dados = { ...n, slug: n.slug || slugDe(n.titulo), paragrafos };
    await api(n.id ? `/api/admin/noticias/${n.id}` : "/api/admin/noticias", {
      method: n.id ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(dados),
    });
  }

  async function salvar() {
    if (!edit) return;
    const paragrafos = deParagrafos(texto);
    const falta = !edit.titulo.trim() ? "Escreva o título." : !edit.resumo.trim() ? "Escreva o resumo." : !paragrafos.length ? "Escreva o texto da notícia." : !edit.capa.arquivo ? "Envie a foto de capa." : "";
    if (falta) { setMsg(falta); return; }
    setOcupado(true); setMsg("");
    try {
      await gravar(edit, paragrafos);
      setEdit(null); setSujo(false); await carregar();
      avisar("Notícia salva. O site é atualizado em cerca de 2 minutos.");
    } catch (e) { setMsg((e as Error).message); }
    setOcupado(false);
  }

  async function alternar(n: Noticia) {
    try { await gravar({ ...n, publicada: !n.publicada }); await carregar(); avisar(n.publicada ? "Notícia retirada do site (rascunho). Atualiza em cerca de 2 minutos." : "Notícia publicada. Aparece no site em cerca de 2 minutos."); }
    catch (e) { setMsg((e as Error).message); }
  }

  async function apagar(n: Noticia) {
    if (!confirm(`Apagar “${n.titulo}”? Isso não pode ser desfeito.`)) return;
    try { await api(`/api/admin/noticias/${n.id}`, { method: "DELETE" }); await carregar(); avisar("Notícia apagada. O site é atualizado em cerca de 2 minutos."); } catch (e) { setMsg((e as Error).message); }
  }

  async function trocarCapa(arqs: FileList | null) {
    if (!arqs?.[0]) return;
    setOcupado(true); setMsg("");
    try { const u = await enviarFoto(arqs[0]); campo("capa", { ...edit!.capa, arquivo: u }); } catch (e) { setMsg((e as Error).message); }
    setOcupado(false);
  }

  if (edit) {
    return (
      <section className="admin-form">
        <button className="admin-link" onClick={fechar}>← Voltar para a lista</button>
        <h2>{edit.id ? "Editar notícia" : "Nova notícia"}</h2>
        <label>Título<input value={edit.titulo} onChange={(e) => campo("titulo", e.target.value)} maxLength={200} /><small className="admin-contador">{edit.titulo.length}/200</small></label>
        <div className="admin-linha">
          <label>Data da notícia<input type="date" value={edit.data} onChange={(e) => campo("data", e.target.value)} /></label>
          <label>Endereço da página (opcional)<input value={edit.slug} placeholder={slugDe(edit.titulo) || "gerado do título"} onChange={(e) => campo("slug", slugDe(e.target.value))} /></label>
        </div>
        <label>Resumo (aparece na lista e no Google)<textarea rows={3} value={edit.resumo} onChange={(e) => campo("resumo", e.target.value)} maxLength={600} /><small className="admin-contador">{edit.resumo.length}/600</small></label>
        <label>Texto da notícia
          <textarea rows={14} value={texto} onChange={(e) => { setTexto(e.target.value); setSujo(true); }} />
          <small className="admin-contador">Separe os parágrafos com uma linha em branco. Para um subtítulo, comece o parágrafo com <b>## </b>.</small>
        </label>
        <fieldset>
          <legend>Foto de capa</legend>
          {edit.capa.arquivo && <img className="admin-capa" src={edit.capa.arquivo} alt="" />}
          <label className="admin-envio">
            <span className="btn btn-claro">{ocupado ? "Enviando..." : edit.capa.arquivo ? "Trocar foto de capa" : "+ Enviar foto de capa"}</span>
            <input type="file" accept="image/*" hidden onChange={(e) => { trocarCapa(e.target.files); e.target.value = ""; }} />
          </label>
          <label>Legenda da capa<input value={edit.capa.legenda} onChange={(e) => campo("capa", { ...edit.capa, legenda: e.target.value })} maxLength={500} /></label>
        </fieldset>
        <fieldset>
          <legend>Outras fotos (galeria)</legend>
          <Fotos fotos={edit.fotos} aoMudar={(f) => campo("fotos", f)} aoErro={setMsg} />
        </fieldset>
        <label className="admin-check"><input type="checkbox" checked={edit.publicada} onChange={(e) => campo("publicada", e.target.checked)} /> Publicada (visível no site). Desmarque para guardar como rascunho.</label>
        {msg && <p className="admin-erro">{msg}</p>}
        <div className="admin-linha admin-barra">
          <button className="btn" onClick={salvar} disabled={ocupado}>{ocupado ? "Aguarde..." : "Salvar notícia"}</button>
          <button className="btn btn-claro" onClick={fechar}>Cancelar</button>
        </div>
      </section>
    );
  }

  return (
    <section className="admin-bloco">
      <div className="admin-topo">
        <div><h2>Notícias</h2><p className="admin-sub">{lista ? `${lista.length} no total · ${lista.filter((n) => n.publicada).length} publicadas` : "Carregando..."}</p></div>
        <button className="btn" onClick={() => abrir(vazia())}>+ Nova notícia</button>
      </div>
      <div className="admin-filtros">
        <input type="search" placeholder="Buscar por título" value={busca} onChange={(e) => setBusca(e.target.value)} />
        <div className="admin-abas-mini" role="group" aria-label="Filtrar">
          {(["todas", "publicadas", "rascunhos"] as const).map((f) => <button key={f} aria-pressed={filtro === f} onClick={() => setFiltro(f)}>{f[0].toUpperCase() + f.slice(1)}</button>)}
        </div>
      </div>
      {msg && <p className="admin-erro">{msg}</p>}
      <ul className="admin-lista">
        {visiveis.map((n) => (
          <li key={n.id}>
            {n.capa.arquivo && <img className="admin-thumb" src={n.capa.arquivo} alt="" loading="lazy" />}
            <div className="admin-item">
              <strong>{n.titulo}</strong>
              <span>{dataBR(n.data)} <i className={n.publicada ? "admin-selo ok" : "admin-selo"}>{n.publicada ? "Publicada" : "Rascunho"}</i></span>
            </div>
            <div className="admin-acoes">
              {n.publicada && <BotaoIcone titulo="Ver no site" href={`/noticias/${n.slug}/`}><IcVer /></BotaoIcone>}
              <BotaoIcone titulo="Editar" onClick={() => abrir(n)}><IcEditar /></BotaoIcone>
              <BotaoIcone titulo={n.publicada ? "Despublicar" : "Publicar"} onClick={() => alternar(n)}>{n.publicada ? <IcDespublicar /> : <IcPublicar />}</BotaoIcone>
              <BotaoIcone titulo="Apagar" perigo onClick={() => apagar(n)}><IcApagar /></BotaoIcone>
            </div>
          </li>
        ))}
        {lista && !visiveis.length && <li><span>Nenhuma notícia encontrada.</span></li>}
      </ul>
    </section>
  );
}
