"use client";

import { useEffect, useState } from "react";
import { Fechar, Seta, SetaVoltar } from "./Icones";

export function Galeria({ fotos, titulo }: { fotos: string[]; titulo: string }) {
  const [i, setI] = useState<number | null>(null);
  useEffect(() => {
    if (i === null) return;
    document.documentElement.classList.add("leitor-aberto");
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setI(null);
      if (e.key === "ArrowRight") setI((v) => (v === null ? v : (v + 1) % fotos.length));
      if (e.key === "ArrowLeft") setI((v) => (v === null ? v : (v - 1 + fotos.length) % fotos.length));
    };
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); document.documentElement.classList.remove("leitor-aberto"); };
  }, [i, fotos.length]);

  return (
    <>
      <ul className="galeria">
        {fotos.map((f, n) => (
          <li key={f}>
            <button type="button" onClick={() => setI(n)} aria-label={`Ampliar foto ${n + 1} de ${fotos.length}`}>
              <img src={f} alt="" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
      {i !== null && (
        <div className="foto-aberta" role="dialog" aria-modal="true" aria-label={`${titulo}: foto ${i + 1} de ${fotos.length}`} onClick={(e) => e.target === e.currentTarget && setI(null)}>
          <img src={fotos[i]} alt={`${titulo}, foto ${i + 1}`} />
          <button className="fa-fechar" type="button" onClick={() => setI(null)} aria-label="Fechar" autoFocus><Fechar /></button>
          {fotos.length > 1 && <>
            <button className="fa-ant" type="button" onClick={() => setI((i - 1 + fotos.length) % fotos.length)} aria-label="Foto anterior"><SetaVoltar /></button>
            <button className="fa-prox" type="button" onClick={() => setI((i + 1) % fotos.length)} aria-label="Próxima foto"><Seta /></button>
          </>}
          <p className="fa-cont">{i + 1} / {fotos.length}</p>
        </div>
      )}
    </>
  );
}
