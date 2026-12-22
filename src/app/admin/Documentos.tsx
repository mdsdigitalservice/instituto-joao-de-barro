"use client";

import { useCallback, useEffect, useState } from "react";
import { api, dataBR, enviarFoto, enviarPdf } from "./api";
import { BotaoIcone, Chave, IcApagar, IcEditar, IcVer } from "./Icones";

type Doc = { id: string; titulo: string; categoria: string; data: string; descricao: string; paginas: number; pdf: string; capa: string; ativo: boolean; ordem: number };
const hoje = () => new Date().toISOString().slice(0, 10);
const vazio = (ordem: number): Doc => ({ id: "", titulo: "", categoria: "Constituição", data: hoje(), descricao: "", paginas: 1, pdf: "", capa: "", ativo: true, ordem });
const categorias = ["Cadastro", "Constituição", "Diretoria", "Financeiro", "Outros"];

export function Documentos({ avisar }: { avisar: (m: string) => void }) {
  const [lista, setLista] = useState<Doc[] | null>(null);
  const [f, setF] = useState<Doc | null>(null);
  const [sujo, setSujo] = useState(false);
  const [msg, setMsg] = useState("");
  const [ocupado, setOcupado] = useState(false);

  const carregar = useCallback(async () => {
    try { setLista(await api("/api/admin/documentos")); } catch (e) { setMsg((e as Error).message); setLista([]); }
  }, []);
  useEffect(() => { carregar(); }, [carregar]);

  const campo = <K extends keyof Doc>(k: K, v: Doc[K]) => { setF((x) => (x ? { ...x, [k]: v } : x)); setSujo(true); };
  const fechar = () => { if (!sujo || confirm("Descartar as alterações que ainda não foram salvas?")) setF(null); };
  const novo = () => { setF(vazio((lista?.reduce((m, d) => Math.max(m, d.ordem), 0) ?? 0) + 1)); setSujo(false); setMsg(""); };
  const abrir = (d: Doc) => { setF({ ...d }); setSujo(false); setMsg(""); };

  async function gravar(d: Doc) {
    if (d.id) await api(`/api/admin/documentos/${d.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
    else await api("/api/admin/documentos", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
  }

  async function salvar() {
    if (!f) return;
    if (!f.titulo.trim() || !f.descricao.trim()) { setMsg("Preencha título e descrição."); return; }
    if (!f.pdf) { setMsg("Envie o arquivo PDF do documento."); return; }
    setOcupado(true); setMsg("");
    try { await gravar(f); setF(null); setSujo(false); await carregar(); avisar("Documento salvo. O site é atualizado em cerca de 2 minutos."); }
    catch (e) { setMsg((e as Error).message); }
    setOcupado(false);
  }

  async function alternar(d: Doc) {
    try { await gravar({ ...d, ativo: !d.ativo }); await carregar(); avisar(d.ativo ? "Documento retirado do site. Atualiza em cerca de 2 minutos." : "Documento ativado. Aparece no site em cerca de 2 minutos."); }
    catch (e) { setMsg((e as Error).message); }
  }

  async function apagar(d: Doc) {
    if (!confirm(`Apagar “${d.titulo}”? Isso não pode ser desfeito.`)) return;
    try { await api(`/api/admin/documentos/${d.id}`, { method: "DELETE" }); await carregar(); avisar("Documento apagado. O site é atualizado em cerca de 2 minutos."); } catch (e) { setMsg((e as Error).message); }
  }

  async function enviar(tipo: "pdf" | "capa", arqs: FileList | null) {
    if (!arqs?.[0]) return;
    setOcupado(true); setMsg("");
    try { campo(tipo, tipo === "pdf" ? await enviarPdf(arqs[0]) : await enviarFoto(arqs[0])); } catch (e) { setMsg((e as Error).message); }
    setOcupado(false);
  }

  if (f) {
    return (
      <section className="admin-bloco">
        <div className="admin-topo"><h2>{f.id ? "Editar documento" : "Novo documento"}</h2></div>
        <fieldset><legend>Informações</legend>
          <label>Título<input value={f.titulo} maxLength={200} onChange={(e) => campo("titulo", e.target.value)} /></label>
          <div className="admin-linha">
            <label>Categoria<input list="cats-docs" value={f.categoria} maxLength={80} onChange={(e) => campo("categoria", e.target.value)} /><datalist id="cats-docs">{categorias.map((c) => <option key={c} value={c} />)}</datalist></label>
            <label>Data do documento<input type="date" value={f.data} onChange={(e) => campo("data", e.target.value)} /></label>
          </div>
          <div className="admin-linha">
            <label>Páginas<input type="number" min={1} value={f.paginas} onChange={(e) => campo("paginas", Math.max(1, Math.floor(Number(e.target.value) || 1)))} /></label>
            <label>Posição na lista (menor aparece primeiro)<input type="number" min={0} value={f.ordem} onChange={(e) => campo("ordem", Math.max(0, Math.floor(Number(e.target.value) || 0)))} /></label>
          </div>
          <label>Descrição<textarea rows={3} value={f.descricao} maxLength={600} onChange={(e) => campo("descricao", e.target.value)} /><small className="admin-contador">{f.descricao.length}/600</small></label>
        </fieldset>
        <fieldset><legend>Arquivos</legend>
          <p className="admin-sub">Arquivo PDF (até 20 MB) {f.pdf && <a className="admin-link" href={f.pdf} target="_blank" rel="noopener">abrir atual</a>}</p>
          <label className="admin-envio">
            <span className="btn btn-claro">{ocupado ? "Enviando..." : f.pdf ? "Trocar PDF" : "+ Enviar PDF"}</span>
            <input type="file" accept="application/pdf" hidden onChange={(e) => { enviar("pdf", e.target.files); e.target.value = ""; }} />
          </label>
          <p className="admin-sub">Imagem de capa (opcional, uma foto ou print da primeira página)</p>
          {f.capa && <img className="admin-capa" src={f.capa} alt="" />}
          <label className="admin-envio">
            <span className="btn btn-claro">{f.capa ? "Trocar capa" : "+ Enviar capa"}</span>
            <input type="file" accept="image/*" hidden onChange={(e) => { enviar("capa", e.target.files); e.target.value = ""; }} />
          </label>
          {f.capa && <button type="button" className="admin-link" onClick={() => campo("capa", "")}>Remover capa</button>}
        </fieldset>
        {msg && <p className="admin-erro">{msg}</p>}
        <div className="admin-linha admin-barra">
          <button className="btn" onClick={salvar} disabled={ocupado}>{ocupado ? "Aguarde..." : "Salvar documento"}</button>
          <button className="btn btn-claro" onClick={fechar}>Cancelar</button>
        </div>
      </section>
    );
  }

  return (
    <section className="admin-bloco">
      <div className="admin-topo">
        <div><h2>Documentos oficiais</h2><p className="admin-sub">Arquivos públicos da página Transparência.</p></div>
        <button className="btn" onClick={novo}>+ Novo documento</button>
      </div>
      {msg && <p className="admin-erro">{msg}</p>}
      <ul className="admin-lista">
        {lista?.map((d) => (
          <li key={d.id} className={d.ativo ? undefined : "inativo"}>
            {d.capa ? <img className="admin-thumb" src={d.capa} alt="" loading="lazy" /> : <span className="admin-thumb admin-pdf">PDF</span>}
            <div className="admin-item">
              <strong>{d.titulo}</strong>
              <span>{d.categoria} · {dataBR(d.data)} · {d.paginas} {d.paginas === 1 ? "página" : "páginas"} {!d.ativo && <i className="admin-selo">Desativado</i>}</span>
            </div>
            <div className="admin-acoes">
              <BotaoIcone titulo="Abrir PDF" href={d.pdf}><IcVer /></BotaoIcone>
              <BotaoIcone titulo="Editar" onClick={() => abrir(d)}><IcEditar /></BotaoIcone>
              <Chave ligado={d.ativo} rotulo={d.ativo ? "Ativo no site — clique para desativar" : "Desativado — clique para ativar"} onClick={() => alternar(d)} />
              <BotaoIcone titulo="Apagar" perigo onClick={() => apagar(d)}><IcApagar /></BotaoIcone>
            </div>
          </li>
        ))}
        {lista && !lista.length && <li><span>Nenhum documento cadastrado.</span></li>}
      </ul>
    </section>
  );
}
