"use client";

import { useEffect, useState } from "react";
import { img } from "@/lib/base";

// Página aberta pelo link mágico. O token só é consumido ao clicar (scanners de e-mail abrem links, mas não clicam).
export default function Entrar() {
  const [token, setToken] = useState("");
  const [estado, setEstado] = useState<"pronto" | "enviando" | "erro">("pronto");

  useEffect(() => setToken(new URLSearchParams(window.location.search).get("token") ?? ""), []);

  async function entrar() {
    setEstado("enviando");
    try {
      const r = await fetch("/api/auth/entrar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token }) });
      if (r.ok) { window.location.replace("/painel/"); return; }
    } catch {}
    setEstado("erro");
  }

  return (
    <section className="admin-caixa admin-login">
      <img className="admin-logo" src={img("logo-escuro.png")} alt="Instituto João de Barro" width={260} height={69} />
      <span className="eyebrow">Área restrita</span>
      <h1>Painel de notícias</h1>
      {!token ? (
        <p>Link inválido. <a href="/painel/">Pedir um novo link</a></p>
      ) : (
        <>
          <p>Clique para entrar no painel.</p>
          <button className="btn admin-largo" onClick={entrar} disabled={estado === "enviando"}>{estado === "enviando" ? "Entrando..." : "Entrar"}</button>
          {estado === "erro" && <p className="admin-erro">Link vencido ou já usado. <a href="/painel/">Pedir um novo link</a></p>}
        </>
      )}
    </section>
  );
}
