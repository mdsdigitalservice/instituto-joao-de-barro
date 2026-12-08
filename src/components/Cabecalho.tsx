"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { img } from "@/lib/base";

export function Cabecalho() {
  const pathname = usePathname();
  const [aberto, setAberto] = useState(false);

  useEffect(() => setAberto(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-aberto", aberto);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [aberto]);

  return (
    <header className="topo">
      <div className="wrap topo-in">
        <Link href="/" className="topo-logo" aria-label={`${site.nome}, página inicial`}>
          <img src={img("logo-claro.png")} alt={site.nome} width={234} height={62} />
        </Link>
        <button
          className="btn-menu"
          type="button"
          aria-expanded={aberto}
          aria-controls="menu-principal"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setAberto((v) => !v)}
        >
          <span /><span /><span />
        </button>
        <nav id="menu-principal" className={`menu${aberto ? " aberto" : ""}`} aria-label="Principal">
          <ul>
            <li><Link href="/" aria-current={pathname === "/" ? "page" : undefined}>Início</Link></li>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={pathname.startsWith(item.href.replace(/\/$/, "")) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contato/" className="btn menu-cta">Seja parceiro</Link>
        </nav>
      </div>
    </header>
  );
}
