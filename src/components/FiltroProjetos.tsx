"use client";

import { useState } from "react";
import { eixos, type EixoId } from "@/content/institucional";
import { type Projeto, type Status } from "@/content/projetos";
import { CartaoProjeto } from "./CartaoProjeto";

export function FiltroProjetos({ projetos }: { projetos: Projeto[] }) {
  const [eixo, setEixo] = useState<EixoId | "todos">("todos");
  const [status, setStatus] = useState<Status | "todos">("todos");
  const lista = projetos.filter((p) => (eixo === "todos" || p.eixo === eixo) && (status === "todos" || p.status === status));

  return (
    <>
      <div className="filtros">
        <div className="filtro" role="group" aria-label="Filtrar por área de atuação">
          <span className="filtro-rot">Área</span>
          <div className="chips">
            <button type="button" aria-pressed={eixo === "todos"} onClick={() => setEixo("todos")}>Todos</button>
            {eixos.map((e) => (
              <button key={e.id} type="button" aria-pressed={eixo === e.id} onClick={() => setEixo(e.id)}>{e.curto}</button>
            ))}
          </div>
        </div>
        <div className="filtro" role="group" aria-label="Filtrar por situação">
          <span className="filtro-rot">Situação</span>
          <div className="chips">
            {([["todos", "Todos"], ["execucao", "Em execução"], ["realizado", "Realizados"]] as const).map(([v, l]) => (
              <button key={v} type="button" aria-pressed={status === v} onClick={() => setStatus(v)}>{l}</button>
            ))}
          </div>
        </div>
      </div>
      <p className="filtro-total" aria-live="polite">{lista.length === 1 ? "1 projeto" : `${lista.length} projetos`}</p>
      {lista.length ? (
        <div className="grade-projetos">{lista.map((p) => <CartaoProjeto key={p.slug} p={p} />)}</div>
      ) : (
        <div className="vazio">
          <p><b>Nenhum projeto nesta combinação ainda.</b></p>
          <p>Novas iniciativas serão publicadas aqui conforme forem desenvolvidas.</p>
          <button type="button" className="btn" onClick={() => { setEixo("todos"); setStatus("todos"); }}>Ver todos os projetos</button>
        </div>
      )}
    </>
  );
}
