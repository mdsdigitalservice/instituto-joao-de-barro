"use client";

import { useCallback, useEffect, useState } from "react";
import { img } from "@/lib/base";
import { api } from "./api";
import { Noticias } from "./Noticias";
import { ProjetosPainel } from "./Projetos";

type Aba = "noticias" | "projetos";

export default function Painel() {
  const [sessao, setSessao] = useState<"carregando" | "fora" | "dentro">("carregando");
  const [aba, setAba] = useState<Aba>("noticias");
  const [aviso, setAviso] = useState("");
  const [msg, setMsg] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const [linkEnviado, setLinkEnviado] = useState(false);

  const carregar = useCallback(async () => {
    try { await api("/api/admin/eu"); setSessao("dentro"); } catch { setSessao("fora"); }
  }, []);
  useEffect(() => { carregar(); if (location.hash === "#projetos") setAba("projetos"); }, [carregar]);
  const trocar = (a: Aba) => { setAba(a); setAviso(""); history.replaceState(null, "", a === "projetos" ? "#projetos" : "#"); };

  async function pedirLink() {
    setOcupado(true);
    try { await api("/api/auth/enviar", { method: "POST" }); setLinkEnviado(true); } catch (e) { setMsg((e as Error).message); }
    setOcupado(false);
  }
  async function sair() { await api("/api/auth/sair", { method: "POST" }).catch(() => {}); setSessao("fora"); setLinkEnviado(false); }

  if (sessao === "carregando") return <section className="admin-caixa"><p>Carregando...</p></section>;

  if (sessao === "fora") {
    return (
      <section className="admin-caixa admin-login">
        <img className="admin-logo" src={img("logo-escuro.png")} alt="Instituto João de Barro" width={260} height={69} />
        <span className="eyebrow">Área restrita</span>
        <h1>Painel de notícias</h1>
        {linkEnviado ? (
          <>
            <p className="admin-ok"><strong>Pedido enviado.</strong> Se o e-mail do Instituto estiver autorizado, o link de acesso chega em instantes.</p>
            <ol className="admin-passos">
              <li>Abra o e-mail cadastrado e procure a mensagem do Instituto João de Barro.</li>
              <li>Não achou? Olhe também o spam ou a lixeira.</li>
              <li>Clique no link e depois em “Entrar”. Ele vale por 24 horas e só funciona uma vez.</li>
            </ol>
            <button className="btn btn-claro" onClick={() => { setLinkEnviado(false); setMsg(""); }}>Solicitar um novo link</button>
          </>
        ) : (
          <>
            <p>Aqui a equipe do Instituto publica e edita as notícias do site. O acesso é por link enviado ao e-mail cadastrado, sem senha.</p>
            <button className="btn admin-largo" onClick={pedirLink} disabled={ocupado}>{ocupado ? "Enviando..." : "Solicitar acesso"}</button>
            <small className="admin-dica">Você receberá um link de uso único, válido por 24 horas.</small>
          </>
        )}
        {msg && <p className="admin-erro">{msg}</p>}
        <a className="admin-link" href="/">← Voltar ao site</a>
      </section>
    );
  }

  return (
    <div className="admin-wrap">
      <header className="admin-cab">
        <a href="/" aria-label="Voltar ao site"><img className="admin-logo" src={img("logo-escuro.png")} alt="Instituto João de Barro" width={170} height={45} /></a>
        <nav className="admin-abas" aria-label="Seções do painel">
          <button aria-pressed={aba === "noticias"} onClick={() => trocar("noticias")}>Notícias</button>
          <button aria-pressed={aba === "projetos"} onClick={() => trocar("projetos")}>Projetos</button>
        </nav>
        <div className="admin-linha">
          <a className="admin-link" href="/" target="_blank" rel="noopener">Ver o site</a>
          <button className="admin-link" onClick={sair}>Sair</button>
        </div>
      </header>
      {aviso && <p className="admin-aviso" role="status">{aviso} <button className="admin-link" onClick={() => setAviso("")}>Fechar</button></p>}
      {aba === "noticias" ? <Noticias avisar={setAviso} /> : <ProjetosPainel avisar={setAviso} />}
    </div>
  );
}
