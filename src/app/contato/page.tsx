import type { Metadata } from "next";
import { site, whatsappLink } from "@/content/site";
import { CabecaPagina } from "@/components/CabecaPagina";
import { Facebook, Instagram, Local, Seta, WhatsApp } from "@/components/Icones";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com o Instituto João de Barro: WhatsApp, endereço em Cuiabá - MT, Instagram e Facebook.",
};

export default function Contato() {
  return (
    <>
      <CabecaPagina
        eyebrow="Contato"
        titulo={<>Vamos construir <em>juntos?</em></>}
        texto="Conecte-se ao Instituto João de Barro para estabelecer parcerias, apresentar propostas, manifestar interesse em patrocínios, voluntariado ou outras formas de colaboração institucional."
      />
      <section className="sec">
        <div className="wrap">
          <ul className="contatos">
            <li className="contato destaque-zap">
              <span className="contato-ico"><WhatsApp /></span>
              <h2>WhatsApp</h2>
              <p className="contato-valor">{site.telefone}</p>
              <p>Atendimento para parcerias, projetos e informações gerais.</p>
              <a className="btn claro" href={whatsappLink()} target="_blank" rel="noopener">Conversar no WhatsApp <Seta /></a>
            </li>
            <li className="contato">
              <span className="contato-ico"><Local /></span>
              <h2>Endereço</h2>
              <p className="contato-valor">{site.endereco}</p>
              <p>{site.enderecoCidade}</p>
              <a className="link-seta" href={site.mapa} target="_blank" rel="noopener">Abrir no mapa <Seta /></a>
            </li>
            <li className="contato">
              <span className="contato-ico"><Instagram /></span>
              <h2>Instagram</h2>
              <p className="contato-valor">{site.instagramUser}</p>
              <p>Acompanhe as ações e os bastidores dos projetos.</p>
              <a className="link-seta" href={site.instagram} target="_blank" rel="noopener">Seguir no Instagram <Seta /></a>
            </li>
            <li className="contato">
              <span className="contato-ico"><Facebook /></span>
              <h2>Facebook</h2>
              <p className="contato-valor">/institutojoaodebarromt</p>
              <p>Notícias e registros das iniciativas.</p>
              <a className="link-seta" href={site.facebook} target="_blank" rel="noopener">Abrir no Facebook <Seta /></a>
            </li>
          </ul>
          <dl className="ficha">
            <div><dt>Razão social</dt><dd>{site.razaoSocial}</dd></div>
            <div><dt>CNPJ</dt><dd>{site.cnpj}</dd></div>
            <div><dt>Cidade</dt><dd>{site.cidade}</dd></div>
          </dl>
        </div>
      </section>
    </>
  );
}
