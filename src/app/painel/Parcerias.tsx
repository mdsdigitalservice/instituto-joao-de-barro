"use client";

import { useCallback, useEffect, useState } from "react";
import { api, dePares, enviarFoto, enviarPdf, paraPares } from "./api";
import { BotaoIcone, Chave, IcApagar, IcEditar, IcVer } from "./Icones";

type Parc = {
  id: string; area: string; titulo: string; orgao: string; valor: string | null; inicio: string; fim: string | null; status: string | null; vigencia: string | null;
  resumo: string; instrumento: string; referencia: string | null; partesRotulo: string; partes: string; objeto: string; dados: [string, string][]; nota: string | null;
  documento: string; baixar: string; pdf: string; capa: string; ativo: boolean; ordem: number;
};
type Form = Omit<Parc, "valor" | "fim" | "status" | "vigencia" | "referencia" | "nota" | "dados"> & { valor: string; fim: string; status: string; vigencia: string; referencia: string; nota: string; dados: string };

const vazio = (ordem: number): Form => ({
  id: "", area: "Esporte", titulo: "", orgao: "", valor: "", inicio: new Date().toISOString().slice(0, 10), fim: "", status: "", vigencia: "", resumo: "", instrumento: "Extrato do Termo de Fomento nº ",
  referencia: "", partesRotulo: "Partes", partes: "", objeto: "", dados: "", nota: "", documento: "Publicação no Diário Oficial", baixar: "Baixar publicação no Diário Oficial", pdf: "", capa: "", ativo: true, ordem,
});
const paraForm = (p: Parc): Form => ({ ...p, valor: p.valor ?? "", fim: p.fim ?? "", status: p.status ?? "", vigencia: p.vigencia ?? "", referencia: p.referencia ?? "", nota: p.nota ?? "", dados: paraPares(p.dados) });
const paraApi = (f: Form) => ({ ...f, dados: dePares(f.dados), fim: f.fim || null });

export function Parcerias({ avisar }: { avisar: (m: string) => void }) {
  const [lista, setLista] = useState<Parc[] | null>(null);
  const [f, setF] = useState<Form | null>(null);
  const [sujo, setSujo] = useState(false);
  const [msg, setMsg] = useState("");
  const [ocupado, setOcupado] = useState(false);

  const carregar = useCallback(async () => {
    try { setLista(await api("/api/admin/parcerias")); } catch (e) { setMsg((e as Error).message); setLista([]); }
  }, []);
  useEffect(() => { carregar(); }, [carregar]);

  const campo = <K extends keyof Form>(k: K, v: Form[K]) => { setF((x) => (x ? { ...x, [k]: v } : x)); setSujo(true); };
  const fechar = () => { if (!sujo || confirm("Descartar as alterações que ainda não foram salvas?")) setF(null); };
  const novo = () => { setF(vazio((lista?.reduce((m, d) => Math.max(m, d.ordem), 0) ?? 0) + 1)); setSujo(false); setMsg(""); };

  async function gravar(id: string, corpo: unknown) {
    const h = { "Content-Type": "application/json" };
    if (id) await api(`/api/admin/parcerias/${id}`, { method: "PUT", headers: h, body: JSON.stringify(corpo) });
    else await api("/api/admin/parcerias", { method: "POST", headers: h, body: JSON.stringify(corpo) });
  }

  async function salvar() {
    if (!f) return;
    const falta = [["título", f.titulo], ["órgão", f.orgao], ["resumo", f.resumo], ["instrumento", f.instrumento], ["partes", f.partes], ["objeto", f.objeto]].find(([, v]) => !v.trim());
    if (falta) { setMsg(`Preencha o campo ${falta[0]}.`); return; }
    if (!f.pdf) { setMsg("Envie o PDF da publicação."); return; }
    setOcupado(true); setMsg("");
    try { await gravar(f.id, paraApi(f)); setF(null); setSujo(false); await carregar(); avisar("Parceria salva. O site é atualizado em cerca de 2 minutos."); }
    catch (e) { setMsg((e as Error).message); }
    setOcupado(false);
  }

  async function alternar(p: Parc) {
    try { await gravar(p.id, { ...p, ativo: !p.ativo }); await carregar(); avisar(p.ativo ? "Parceria retirada do site. Atualiza em cerca de 2 minutos." : "Parceria ativada. Aparece no site em cerca de 2 minutos."); }
    catch (e) { setMsg((e as Error).message); }
  }

  async function apagar(p: Parc) {
    if (!confirm(`Apagar “${p.titulo}”? Isso não pode ser desfeito.`)) return;
    try { await api(`/api/admin/parcerias/${p.id}`, { method: "DELETE" }); await carregar(); avisar("Parceria apagada. O site é atualizado em cerca de 2 minutos."); } catch (e) { setMsg((e as Error).message); }
  }

  async function enviar(tipo: "pdf" | "capa", arqs: FileList | null) {
    if (!arqs?.[0]) return;
    setOcupado(true); setMsg("");
    try { campo(tipo, tipo === "pdf" ? await enviarPdf(arqs[0]) : await enviarFoto(arqs[0])); } catch (e) { setMsg((e as Error).message); }
    setOcupado(false);
  }

  const t = (k: keyof Form, rot: string, max: number) => <label>{rot}<input value={f![k] as string} maxLength={max} onChange={(e) => campo(k, e.target.value as never)} /></label>;
  const a = (k: keyof Form, rot: string, linhas: number, max?: number) => <label>{rot}<textarea rows={linhas} maxLength={max} value={f![k] as string} onChange={(e) => campo(k, e.target.value as never)} /></label>;

  if (f) {
    return (
      <section className="admin-bloco">
        <div className="admin-topo"><h2>{f.id ? "Editar parceria" : "Nova parceria"}</h2></div>
        <fieldset><legend>Identificação</legend>
          {t("titulo", "Título", 250)}
          <div className="admin-linha">{t("area", "Área (ex.: Esporte, Cultura)", 80)}{t("orgao", "Órgão parceiro", 200)}</div>
          <div className="admin-linha">{t("valor", "Valor (deixe vazio se ainda não publicado)", 60)}{t("status", "Situação especial (opcional, ex.: Prorrogação a publicar)", 100)}</div>
          <div className="admin-linha">
            <label>Início<input type="date" value={f.inicio} onChange={(e) => campo("inicio", e.target.value)} /></label>
            <label>Fim (opcional)<input type="date" value={f.fim} onChange={(e) => campo("fim", e.target.value)} /></label>
          </div>
          {t("vigencia", "Texto da vigência (opcional; vazio = calculado pelas datas)", 150)}
          <label>Posição na lista (menor aparece primeiro)<input type="number" min={0} value={f.ordem} onChange={(e) => campo("ordem", Math.max(0, Math.floor(Number(e.target.value) || 0)))} /></label>
        </fieldset>
        <fieldset><legend>Extrato</legend>
          {a("resumo", "Resumo (aparece ao abrir a parceria)", 3, 1500)}
          {t("instrumento", "Instrumento (ex.: Extrato do Termo de Fomento nº ...)", 300)}
          {t("referencia", "Referência (opcional, ex.: Processo ...)", 300)}
          <div className="admin-linha">{t("partesRotulo", "Rótulo das partes (ex.: Partes)", 60)}</div>
          {a("partes", "Partes", 3, 1500)}
          {a("objeto", "Objeto", 4, 2000)}
          <label>Dados da publicação (uma linha por item, no formato Título | Valor)<textarea rows={8} value={f.dados} onChange={(e) => campo("dados", e.target.value)} /></label>
          {a("nota", "Nota (opcional)", 3, 1500)}
        </fieldset>
        <fieldset><legend>Documento</legend>
          {t("documento", "Nome do documento", 200)}
          {t("baixar", "Texto do botão de baixar", 200)}
          <p className="admin-sub">PDF da publicação (até 20 MB) {f.pdf && <a className="admin-link" href={f.pdf} target="_blank" rel="noopener">abrir atual</a>}</p>
          <label className="admin-envio"><span className="btn btn-claro">{ocupado ? "Enviando..." : f.pdf ? "Trocar PDF" : "+ Enviar PDF"}</span><input type="file" accept="application/pdf" hidden onChange={(e) => { enviar("pdf", e.target.files); e.target.value = ""; }} /></label>
          <p className="admin-sub">Imagem de capa (opcional)</p>
          {f.capa && <img className="admin-capa" src={f.capa} alt="" />}
          <label className="admin-envio"><span className="btn btn-claro">{f.capa ? "Trocar capa" : "+ Enviar capa"}</span><input type="file" accept="image/*" hidden onChange={(e) => { enviar("capa", e.target.files); e.target.value = ""; }} /></label>
          {f.capa && <button type="button" className="admin-link" onClick={() => campo("capa", "")}>Remover capa</button>}
        </fieldset>
        {msg && <p className="admin-erro">{msg}</p>}
        <div className="admin-linha admin-barra">
          <button className="btn" onClick={salvar} disabled={ocupado}>{ocupado ? "Aguarde..." : "Salvar parceria"}</button>
          <button className="btn btn-claro" onClick={fechar}>Cancelar</button>
        </div>
      </section>
    );
  }

  return (
    <section className="admin-bloco">
      <div className="admin-topo">
        <div><h2>Parcerias e termos de fomento</h2><p className="admin-sub">Lista pública com extrato de cada parceria.</p></div>
        <button className="btn" onClick={novo}>+ Nova parceria</button>
      </div>
      {msg && <p className="admin-erro">{msg}</p>}
      <ul className="admin-lista">
        {lista?.map((p) => (
          <li key={p.id} className={p.ativo ? undefined : "inativo"}>
            {p.capa ? <img className="admin-thumb" src={p.capa} alt="" loading="lazy" /> : <span className="admin-thumb admin-pdf">PDF</span>}
            <div className="admin-item">
              <strong>{p.titulo}</strong>
              <span>{p.area} · {p.orgao} · {p.valor || "Valor a publicar"} {!p.ativo && <i className="admin-selo">Desativada</i>}</span>
            </div>
            <div className="admin-acoes">
              <BotaoIcone titulo="Abrir PDF" href={p.pdf}><IcVer /></BotaoIcone>
              <BotaoIcone titulo="Editar" onClick={() => { setF(paraForm(p)); setSujo(false); setMsg(""); }}><IcEditar /></BotaoIcone>
              <Chave ligado={p.ativo} rotulo={p.ativo ? "Ativa no site — clique para desativar" : "Desativada — clique para ativar"} onClick={() => alternar(p)} />
              <BotaoIcone titulo="Apagar" perigo onClick={() => apagar(p)}><IcApagar /></BotaoIcone>
            </div>
          </li>
        ))}
        {lista && !lista.length && <li><span>Nenhuma parceria cadastrada.</span></li>}
      </ul>
    </section>
  );
}
