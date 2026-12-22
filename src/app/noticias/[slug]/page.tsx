import type React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChamadaParceria } from "@/components/ChamadaParceria";
import { Galeria } from "@/components/Galeria";
import { SetaVoltar } from "@/components/Icones";
import { carregarNoticias, dataPorExtenso, noticiaPorSlug } from "@/content/noticias";

// "## " vira intertítulo; linhas seguidas com "- " viram uma lista.
function blocos(paragrafos: string[]) {
  const saida: React.ReactNode[] = [];
  let itens: string[] = [];
  const fechar = () => {
    if (itens.length) saida.push(<ul key={`ul-${saida.length}`}>{itens.map((i) => <li key={i}>{i}</li>)}</ul>);
    itens = [];
  };
  paragrafos.forEach((p, i) => {
    if (p.startsWith("- ")) return void itens.push(p.slice(2));
    fechar();
    saida.push(p.startsWith("## ") ? <h2 key={i} className="noticia-sub">{p.slice(3)}</h2> : <p key={i}>{p}</p>);
  });
  fechar();
  return saida;
}

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await carregarNoticias()).map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = noticiaPorSlug(await carregarNoticias(), (await params).slug);
  return n ? { title: n.titulo, description: n.resumo } : {};
}

export default async function PaginaNoticia({ params }: Props) {
  const n = noticiaPorSlug(await carregarNoticias(), (await params).slug);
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
              <img src={n.capa.arquivo} alt={n.capa.legenda} />
              <figcaption>{n.capa.legenda}</figcaption>
            </figure>
            <div className="prosa">{blocos(n.paragrafos)}</div>
            {n.fotos.length > 0 && <Galeria fotos={n.fotos} titulo={n.titulo} />}
          </div>
        </section>
      </article>
      <ChamadaParceria />
    </>
  );
}
