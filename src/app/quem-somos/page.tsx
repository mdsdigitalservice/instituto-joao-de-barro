import type { Metadata } from "next";
import Link from "next/link";
import { diretrizes, eixos, eixosIntro, historia, parceiros, proposito, quemSomos, simbologia } from "@/content/institucional";
import { CabecaPagina } from "@/components/CabecaPagina";
import { ChamadaParceria } from "@/components/ChamadaParceria";
import { Seta } from "@/components/Icones";
import { img } from "@/lib/base";

export const metadata: Metadata = {
  title: "Quem Somos",
  description: "Conheça o Instituto João de Barro: propósito, missão, visão, valores, história e frentes de atuação.",
};

export default function QuemSomos() {
  return (
    <>
      <CabecaPagina eyebrow={quemSomos.eyebrow} titulo={<>Toda ação <em>constrói!</em></>} texto={quemSomos.paragrafos[0]} foto={img("joao-de-barro.jpg")} />

      <section className="sec">
        <div className="wrap dupla">
          <div className="prosa grande">
            {quemSomos.paragrafos.slice(1).map((p) => <p key={p}>{p}</p>)}
          </div>
          <aside className="caixa-proposito">
            <p className="eyebrow">{proposito.eyebrow}</p>
            <h2>{proposito.titulo}</h2>
            <p>{proposito.texto}</p>
          </aside>
        </div>
      </section>

      <section className="sec areia2">
        <div className="wrap">
          <div className="sec-cab">
            <p className="eyebrow">{diretrizes.eyebrow}</p>
            <h2 className="titulo">{diretrizes.titulo}</h2>
          </div>
          <div className="mv">
            <div className="mv-item"><h3>Missão</h3><p>{diretrizes.missao}</p></div>
            <div className="mv-item"><h3>Visão</h3><p>{diretrizes.visao}</p></div>
          </div>
          <h3 className="sub">Valores</h3>
          <ul className="valores">
            {diretrizes.valores.map((v) => (<li key={v.nome}><b>{v.nome}</b><span>{v.texto}</span></li>))}
          </ul>
        </div>
      </section>

      <section className="sec noite simbolo">
        <div className="wrap dupla centro">
          <div className="simbolo-foto"><img src={img("ninho.jpg")} alt="Ninho de joão-de-barro construído com barro sobre um galho" loading="lazy" /></div>
          <div>
            <p className="eyebrow">{simbologia.eyebrow}</p>
            <h2 className="titulo">{simbologia.titulo}</h2>
            <div className="prosa">{simbologia.paragrafos.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-cab">
            <p className="eyebrow">{historia.eyebrow}</p>
            <h2 className="titulo">{historia.titulo}</h2>
          </div>
          <ol className="linha-tempo">
            {historia.marcos.map((m) => (
              <li key={m.quando}>
                <span className="lt-quando">{m.quando}</span>
                <h3>{m.titulo}</h3>
                <p>{m.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec areia2">
        <div className="wrap">
          <div className="sec-cab">
            <p className="eyebrow">{eixosIntro.eyebrow}</p>
            <h2 className="titulo">{eixosIntro.titulo}</h2>
            <p className="lead">{eixosIntro.texto}</p>
          </div>
          <ol className="eixos">
            {eixos.map((e) => (
              <li key={e.id} className={`eixo eixo-${e.id}`}>
                <span className="eixo-num" aria-hidden="true">{e.num}</span>
                <h3>{e.nome}</h3>
                <p>{e.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-cab">
            <p className="eyebrow">{parceiros.eyebrow}</p>
            <h2 className="titulo">{parceiros.titulo}</h2>
            <p className="lead">{parceiros.texto}</p>
          </div>
          <ul className="parceiros">{parceiros.logos.map(([arq, nome]) => <li key={arq}><img src={img(`parceiros/${arq}.png`)} alt={nome} loading="lazy" /></li>)}</ul>
          <div className="chamada-acoes">
            <div>
              <h3>Conheça nossas ações</h3>
              <p>Veja como esse propósito se transforma em projetos e iniciativas junto às comunidades.</p>
            </div>
            <Link href="/projetos/" className="btn">Conheça nossos projetos <Seta /></Link>
          </div>
        </div>
      </section>

      <ChamadaParceria />
    </>
  );
}
