"use client";

import { useState } from "react";
import { enviarFoto } from "./api";

// Envio e organização de fotos: enviar várias de uma vez, mudar a ordem e remover.
export function Fotos({ fotos, aoMudar, aoErro, rotulo = "Fotos" }: {
  fotos: string[]; aoMudar: (f: string[]) => void; aoErro: (m: string) => void; rotulo?: string;
}) {
  const [enviando, setEnviando] = useState(0);

  async function subir(arqs: FileList | null) {
    if (!arqs?.length) return;
    const lista = Array.from(arqs);
    setEnviando(lista.length);
    const novas: string[] = [];
    for (const a of lista) {
      try { novas.push(await enviarFoto(a)); } catch (e) { aoErro(`${a.name}: ${(e as Error).message}`); }
      setEnviando((n) => n - 1);
    }
    if (novas.length) aoMudar([...fotos, ...novas]);
  }
  const mover = (i: number, d: number) => {
    const c = [...fotos]; const j = i + d;
    if (j < 0 || j >= c.length) return;
    [c[i], c[j]] = [c[j], c[i]]; aoMudar(c);
  };

  return (
    <div className="admin-fotos-bloco">
      {fotos.length > 0 && (
        <ul className="admin-fotos">
          {fotos.map((f, i) => (
            <li key={f}>
              <img src={f} alt="" loading="lazy" />
              <div className="admin-foto-acoes">
                <button type="button" onClick={() => mover(i, -1)} disabled={i === 0} aria-label="Mover para antes">←</button>
                <span>{i + 1}</span>
                <button type="button" onClick={() => mover(i, 1)} disabled={i === fotos.length - 1} aria-label="Mover para depois">→</button>
                <button type="button" className="admin-perigo" onClick={() => aoMudar(fotos.filter((x) => x !== f))} aria-label="Remover foto">✕</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <label className="admin-envio">
        <span className="btn btn-claro">{enviando ? `Enviando ${enviando} foto(s)...` : `+ Adicionar ${rotulo.toLowerCase()}`}</span>
        <input type="file" accept="image/*" multiple hidden disabled={enviando > 0} onChange={(e) => { subir(e.target.files); e.target.value = ""; }} />
      </label>
    </div>
  );
}
