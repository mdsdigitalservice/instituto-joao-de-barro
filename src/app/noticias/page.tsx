import type { Metadata } from "next";
import Link from "next/link";
import { CabecaPagina } from "@/components/CabecaPagina";
import { ChamadaParceria } from "@/components/ChamadaParceria";
import { Seta } from "@/components/Icones";
import { carregarNoticias, dataPorExtenso } from "@/content/noticias";

export const metadata: Metadata = {
  title: "Notícias",
  description: "Acompanhe as ações e a participação do Instituto João de Barro.",
};

export default async function Noticias() {
  const noticias = await carregarNoticias();
  return (
    <>
      <CabecaPagina
        eyebrow="Notícias"
        titulo={<>O que estamos <em>construindo</em></>}
        texto="Acompanhe as ações e a participação do Instituto João de Barro."
      />
      <section className="sec">
        <div className="wrap lista-noticias">
          {noticias.map((n) => (
            <article key={n.slug} className="noticia-item">
              <img src={n.capa.arquivo} alt="" />
              <div>
                <p className="eyebrow"><time dateTime={n.data}>{dataPorExtenso(n.data)}</time></p>
                <h2><Link href={`/noticias/${n.slug}/`}>{n.titulo}</Link></h2>
                <p>{n.resumo}</p>
                <span className="link-seta" aria-hidden="true">Ler a notícia <Seta /></span>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ChamadaParceria />
    </>
  );
}
