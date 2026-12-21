import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChamadaParceria } from "@/components/ChamadaParceria";
import { Galeria } from "@/components/Galeria";
import { SetaVoltar } from "@/components/Icones";
import { dataPorExtenso, noticiaPorSlug, noticias } from "@/content/noticias";
import { img } from "@/lib/base";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return noticias.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = noticiaPorSlug((await params).slug);
  return n ? { title: n.titulo, description: n.resumo } : {};
}

export default async function PaginaNoticia({ params }: Props) {
  const n = noticiaPorSlug((await params).slug);
  if (!n) notFound();

  return (
    <>
      <article className="noticia">
        <header className="cabeca">
          <div className="wrap cabeca-in">
            <Link href="/noticias/" className="voltar"><SetaVoltar /> Notícias</Link>
            <p className="eyebrow"><time dateTime={n.data}>{dataPorExtenso(n.data)}</time></p>
            <h1 className="titulo">{n.titulo}</h1>
            <p className="lead">{n.resumo}</p>
          </div>
        </header>
        <section className="sec">
          <div className="wrap noticia-corpo">
            <figure>
              <img src={img(n.capa.arquivo)} alt={n.capa.legenda} />
              <figcaption>{n.capa.legenda}</figcaption>
            </figure>
            <div className="prosa">{n.paragrafos.map((p) => p.startsWith("## ") ? <h2 key={p} className="noticia-sub">{p.slice(3)}</h2> : <p key={p}>{p}</p>)}</div>
            {n.fotos.length > 0 && <Galeria fotos={n.fotos.map(img)} titulo={n.titulo} />}
          </div>
        </section>
      </article>
      <ChamadaParceria />
    </>
  );
}
