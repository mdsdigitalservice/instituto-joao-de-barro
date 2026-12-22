"use client";

import { useCallback, useEffect, useState } from "react";
import { img } from "@/lib/base";
import { api } from "./api";
import { Inicio } from "./Inicio";
import { Noticias } from "./Noticias";
import { ProjetosPainel } from "./Projetos";
import { Transparencia } from "./Transparencia";

type Aba = "inicio" | "noticias" | "projetos" | "transparencia";

export default function Painel() {
  const [sessao, setSessao] = useState<"carregando" | "fora" | "dentro">("carregando");
  const [aba, setAba] = useState<Aba>("inicio");
  const [aviso, setAviso] = useState("");
  const [novo, setNovo] = useState(0);
  const [menu, setMenu] = useState(false);
  const [msg, setMsg] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const [linkEnviado, setLinkEnviado] = useState(false);
  const [email, setEmail] = useState("");

  const carregar = useCallback(async () => {
    try { await api("/api/admin/eu"); setSessao("dentro"); } catch { setSessao("fora"); }
  }, []);
  useEffect(() => { carregar(); const h = location.hash.slice(1); if (h === "projetos" || h === "noticias" || h === "transparencia") setAba(h); }, [carregar]);
  const trocar = (a: Aba) => { setAba(a); setAviso(""); setMenu(false); history.replaceState(null, "", a === "inicio" ? "#" : `#${a}`); };

  async function pedirLink(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setMsg("Digite um e-mail válido."); return; }
    setOcupado(true); setMsg("");
    try { await api("/api/auth/enviar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: email.trim() }) }); setLinkEnviado(true); } catch (e) { setMsg((e as Error).message); }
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
            <p className="admin-ok"><strong>Pedido enviado.</strong> Se o e-mail {email.trim()} estiver autorizado, o link de acesso chega em instantes.</p>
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
            <form className="admin-form-email" onSubmit={pedirLink} noValidate>
              <label htmlFor="admin-email">E-mail cadastrado</label>
              <input id="admin-email" type="email" inputMode="email" autoComplete="email" placeholder="seuemail@exemplo.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <button className="btn admin-largo" type="submit" disabled={ocupado}>{ocupado ? "Enviando..." : "Solicitar acesso"}</button>
            </form>
            <small className="admin-dica">Você receberá um link de uso único, válido por 24 horas.</small>
          </>
        )}
        {msg && <p className="admin-erro">{msg}</p>}
        <a className="admin-link" href="/">← Voltar ao site</a>
      </section>
    );
  }

  const itens: [Aba, string][] = [["inicio", "Visão geral"], ["noticias", "Notícias"], ["projetos", "Projetos"], ["transparencia", "Transparência"]];
  return (
    <div className="admin-app">
      <aside className={menu ? "admin-lado aberto" : "admin-lado"}>
        <div className="admin-lado-topo">
          <a href="/" aria-label="Voltar ao site"><img className="admin-logo" src={img("logo-escuro.png")} alt="Instituto João de Barro" width={170} height={45} /></a>
          <button className="admin-hamb" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu">☰</button>
        </div>
        <nav className="admin-nav" aria-label="Seções do painel">
          {itens.map(([a, r]) => <button key={a} aria-current={aba === a ? "page" : undefined} onClick={() => trocar(a)}>{r}</button>)}
        </nav>
        <div className="admin-lado-fim">
          <a href="/" target="_blank" rel="noopener">Ver o site ↗</a>
          <button onClick={sair}>Sair</button>
        </div>
      </aside>
      <main className="admin-main">
        {aviso && <p className="admin-aviso" role="status">{aviso} <button className="admin-link" onClick={() => setAviso("")}>Fechar</button></p>}
        {aba === "inicio" && <Inicio ir={trocar} novaNoticia={() => { trocar("noticias"); setNovo((n) => n + 1); }} />}
        {aba === "noticias" && <Noticias avisar={setAviso} novo={novo} />}
        {aba === "projetos" && <ProjetosPainel avisar={setAviso} />}
        {aba === "transparencia" && <Transparencia avisar={setAviso} />}
      </main>
    </div>
  );
}
