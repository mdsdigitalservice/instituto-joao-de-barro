"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const CHAVE = "ijb-aviso-cookies";

// Aviso de cookies: some depois do "Aceitar" e não volta neste navegador.
export function AvisoCookies() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    try {
      setVisivel(!localStorage.getItem(CHAVE));
    } catch {
      setVisivel(true);
    }
  }, []);

  if (!visivel) return null;

  const aceitar = () => {
    try {
      localStorage.setItem(CHAVE, new Date().toISOString());
    } catch {
      // Navegador sem armazenamento: o aviso só fecha nesta visita.
    }
    setVisivel(false);
  };

  return (
    <section className="cookies" aria-label="Aviso de cookies">
      <p>
        Usamos apenas recursos essenciais para o site funcionar, sem cookies de publicidade ou de rastreamento. Saiba mais na{" "}
        <Link href="/politica-de-privacidade/">Política de Privacidade</Link>.
      </p>
      <button type="button" className="btn" onClick={aceitar}>Aceitar</button>
    </section>
  );
}
