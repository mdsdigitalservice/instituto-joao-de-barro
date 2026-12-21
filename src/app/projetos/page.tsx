import type { Metadata } from "next";
import Link from "next/link";
import { atuacaoContinuada, carregarProjetos, projetosIntro } from "@/content/projetos";
import { CabecaPagina } from "@/components/CabecaPagina";
import { ChamadaParceria } from "@/components/ChamadaParceria";
import { FiltroProjetos } from "@/components/FiltroProjetos";
import { Seta } from "@/components/Icones";
import { img } from "@/lib/base";

export const metadata: Metadata = {
  title: "Projetos",
  description: "Projetos e ações do Instituto João de Barro em esporte, cultura, cidadania e empreendedorismo feminino em Mato Grosso.",
};

export default async function Projetos() {
  const projetos = await carregarProjetos();
  const k = projetos.find((p) => p.slug === "karate-em-movimento")!;
  return (
    <>
      <CabecaPagina eyebrow={projetosIntro.eyebrow} titulo={projetosIntro.titulo} texto={projetosIntro.paragrafos[0]} />

      <section className="sec">
        <div className="wrap">
          <div className="prosa intro-proj">
            {projetosIntro.paragrafos.slice(1).map((p) => <p key={p}>{p}</p>)}
          </div>

          <div className="destaque">
            <div className="destaque-foto"><img src={img(k.capa!)} alt="Atletas do projeto Karatê em Movimento" /></div>
            <div className="destaque-txt">
              <p className="eyebrow">{atuacaoContinuada.eyebrow}</p>
              <h2 className="titulo">{k.titulo}</h2>
              <p className="lead">{atuacaoContinuada.texto}</p>
              <dl className="ficha-curta">
                <div><dt>Local</dt><dd>{k.local}</dd></div>
                <div><dt>Período</dt><dd>{k.periodoCurto}</dd></div>
                <div><dt>Situação</dt><dd>Em execução</dd></div>
              </dl>
              <div className="botoes"><Link href={`/projetos/${k.slug}/`} className="btn">Conheça o projeto <Seta /></Link></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec areia2" id="todos">
        <div className="wrap">
          <div className="sec-cab">
            <p className="eyebrow">Todos os projetos</p>
            <h2 className="titulo">Ações que constroem oportunidades</h2>
          </div>
          <FiltroProjetos projetos={projetos} />
        </div>
      </section>

      <ChamadaParceria />
    </>
  );
}
