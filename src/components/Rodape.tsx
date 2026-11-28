import Link from "next/link";
import { nav, site, whatsappLink } from "@/content/site";
import { img } from "@/lib/base";
import { Facebook, Instagram, WhatsApp } from "./Icones";

export function Rodape() {
  return (
    <footer className="rodape">
      <div className="wrap">
        <div className="rodape-cols">
          <div className="rodape-marca">
            <img src={img("logo-claro.png")} alt={site.nome} width={194} height={60} />
            <p>{site.slogan}</p>
            <div className="redes">
              <a href={whatsappLink()} target="_blank" rel="noopener" aria-label="WhatsApp"><WhatsApp /></a>
              <a href={site.instagram} target="_blank" rel="noopener" aria-label="Instagram"><Instagram /></a>
              <a href={site.facebook} target="_blank" rel="noopener" aria-label="Facebook"><Facebook /></a>
            </div>
          </div>
          <div>
            <h2 className="rodape-tit">Navegação</h2>
            <ul>
              <li><Link href="/">Início</Link></li>
              {nav.map((n) => (<li key={n.href}><Link href={n.href}>{n.label}</Link></li>))}
            </ul>
          </div>
          <div>
            <h2 className="rodape-tit">Contato</h2>
            <ul>
              <li>{site.endereco}</li>
              <li>{site.enderecoCidade}</li>
              <li><a href={`tel:+55${site.whatsapp}`}>{site.telefone}</a></li>
              {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Faixa final, fora da área em que o botão do WhatsApp flutua (ele para logo acima desta linha).
export function RodapeBase() {
  return (
    <div className="rodape-fim">
      <div className="wrap rodape-base">
        <span>© {new Date().getFullYear()} {site.razaoSocial} · CNPJ {site.cnpj}</span>
        <span>Desenvolvido por <a href="https://mdsdigital.com.br" target="_blank" rel="noopener">MDS Digital</a></span>
      </div>
    </div>
  );
}
