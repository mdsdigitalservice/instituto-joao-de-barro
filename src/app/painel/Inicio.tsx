"use client";

import { useEffect, useState } from "react";
import { projetos } from "@/content/projetos";
import { api, dataBR } from "./api";

type Resumo = { id: string; titulo: string; data: string; publicada: boolean; capa: { arquivo: string } };

export function Inicio({ ir, novaNoticia }: { ir: (a: "noticias" | "projetos") => void; novaNoticia: () => void }) {
  const [noticias, setNoticias] = useState<Resumo[] | null>(null);
  const [editados, setEditados] = useState<number | null>(null);

  useEffect(() => {
    api("/api/admin/noticias").then(setNoticias).catch(() => setNoticias([]));
    api("/api/admin/projetos").then((r) => setEditados(Object.keys(r).length)).catch(() => setEditados(0));
  }, []);

  const pub = noticias?.filter((n) => n.publicada).length;
  const rasc = noticias ? noticias.length - (pub ?? 0) : undefined;
  const num = (v?: number | null) => (v === undefined || v === null ? "…" : v);

  return (
    <section className="admin-bloco">
      <div className="admin-topo">
        <div><h2>Visão geral</h2><p className="admin-sub">Bem-vindo ao painel do Instituto João de Barro.</p></div>
        <button className="btn" onClick={novaNoticia}>+ Nova notícia</button>
      </div>

      <div className="admin-cards">
        <button className="admin-card" onClick={() => ir("noticias")}><b>{num(pub)}</b><span>Notícias publicadas</span></button>
        <button className="admin-card" onClick={() => ir("noticias")}><b>{num(rasc)}</b><span>Rascunhos</span></button>
        <button className="admin-card" onClick={() => ir("projetos")}><b>{projetos.length}</b><span>Projetos no site</span></button>
        <button className="admin-card" onClick={() => ir("projetos")}><b>{num(editados)}</b><span>Projetos editados aqui</span></button>
      </div>

      <div className="admin-duas">
        <div className="admin-painel">
          <h3>Últimas notícias</h3>
          <ul className="admin-mini-lista">
            {(noticias ?? []).slice(0, 4).map((n) => (
              <li key={n.id}>
                {n.capa.arquivo && <img src={n.capa.arquivo} alt="" loading="lazy" />}
                <div><strong>{n.titulo}</strong><span>{dataBR(n.data)} · {n.publicada ? "Publicada" : "Rascunho"}</span></div>
              </li>
            ))}
            {noticias && !noticias.length && <li><span>Nenhuma notícia ainda.</span></li>}
          </ul>
          <button className="admin-link" onClick={() => ir("noticias")}>Ver todas as notícias →</button>
        </div>
        <div className="admin-painel">
          <h3>Como funciona</h3>
          <ol className="admin-passos">
            <li>Escreva ou edite uma notícia ou um projeto e clique em salvar.</li>
            <li>O site é gerado de novo sozinho e a mudança aparece em cerca de 2 minutos.</li>
            <li>Rascunhos ficam guardados e não aparecem no site.</li>
            <li>Nos projetos, “Restaurar original” desfaz as suas edições.</li>
          </ol>
          <a className="admin-link" href="/" target="_blank" rel="noopener">Abrir o site ↗</a>
        </div>
      </div>
    </section>
  );
}
