import Link from "next/link";
import { eixos, eixosIntro, numeros, proposito, quemSomos } from "@/content/institucional";
import { carregarProjetos } from "@/content/projetos";
import { carregarNoticias, dataPorExtenso } from "@/content/noticias";
import { CartaoProjeto } from "@/components/CartaoProjeto";
import { ChamadaParceria } from "@/components/ChamadaParceria";
import { Seta } from "@/components/Icones";
import { img } from "@/lib/base";

// Slides do topo: [arquivo, enquadramento]. O tempo no CSS (.hero-slide) conta com 5 fotos.
const slides = [
  ["fundo.jpg", "70% center"],
  ["hero/ninho-poste.jpg", "63% 45%"],
  ["hero/no-barro.jpg", "68% 25%"],
  ["hero/no-ninho.jpg", "72% 65%"],
  ["hero/no-gramado.jpg", "58% 55%"],
];

export default async function Inicio() {
  const noticias = await carregarNoticias();
  const projetos = await carregarProjetos();
  const destaque = projetos.find((p) => p.slug === "karate-em-movimento")!;
  const outros = projetos.filter((p) => p.slug !== destaque.slug);

  return (
    <>
      <section className="hero">
        <div className="hero-foto" aria-hidden="true">
          {slides.map(([arquivo, foco], i) => (
            <div key={arquivo} className="hero-slide" style={{ animationDelay: `${i * 6 - 1.2}s` }}>
              <img src={img(arquivo)} alt="" style={{ objectPosition: foco }} />
            </div>
          ))}
        </div>
        <div className="wrap hero-in">
          <p className="eyebrow">Instituto João de Barro · Mato Grosso</p>
          <h1 className="hero-tit">Toda ação <em>constrói!</em></h1>
          <p className="lead">{quemSomos.paragrafos[0]}</p>
          <div className="botoes">
            <Link href="/projetos/" className="btn">Conheça nossos projetos <Seta /></Link>
            <Link href="/transparencia/" className="btn contorno">Transparência</Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap dupla">
          <div>
            <p className="eyebrow">{proposito.eyebrow}</p>
            <h2 className="titulo">{proposito.titulo}</h2>
          </div>
          <div className="prosa">
            <p>{proposito.texto}</p>
            <p>{quemSomos.paragrafos[1]}</p>
            <p><Link href="/quem-somos/" className="link-seta">Conheça o Instituto <Seta /></Link></p>
          </div>
        </div>
      </section>

      <section className="sec noite">
        <div className="wrap">
          <div className="sec-cab">
            <p className="eyebrow">{numeros.eyebrow}</p>
            <h2 className="titulo">{numeros.titulo}</h2>
            <p className="lead">{numeros.texto}</p>
          </div>
          <ul className="numeros">
            {numeros.itens.map((n) => (<li key={n.l}><b>{n.n}</b><span>{n.l}</span></li>))}
          </ul>
        </div>
      </section>

      <section className="sec">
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

      <section className="sec areia2">
        <div className="wrap">
          <div className="destaque">
            <div className="destaque-foto"><img src={img(destaque.capa!)} alt="Atletas do projeto Karatê em Movimento" /></div>
            <div className="destaque-txt">
              <p className="eyebrow">Projeto em destaque · {destaque.rotulo.split("|")[0].trim()}</p>
              <h2 className="titulo">{destaque.titulo}</h2>
              <p className="lead">Projeto de formação esportiva e inclusão social que oferece 150 vagas gratuitas para a prática do karatê, distribuídas em três núcleos de atendimento em Rondonópolis, além da realização de um circuito de competições estaduais.</p>
              <ul className="mini-num">
                {destaque.destaques!.slice(0, 3).map((d) => <li key={d.l}><b>{d.n}</b><span>{d.l}</span></li>)}
              </ul>
              <div className="botoes"><Link href={`/projetos/${destaque.slug}/`} className="btn">Conheça o projeto <Seta /></Link></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-cab linha">
            <div>
              <p className="eyebrow">Nossas ações</p>
              <h2 className="titulo">Cada projeto, uma nova construção</h2>
            </div>
            <Link href="/projetos/" className="link-seta">Ver todos os projetos <Seta /></Link>
          </div>
          <div className="grade-projetos">{outros.slice(0, 6).map((p) => <CartaoProjeto key={p.slug} p={p} />)}</div>
        </div>
      </section>

      <section className="sec areia2">
        <div className="wrap">
          <div className="sec-cab linha">
            <div>
              <p className="eyebrow">Notícias</p>
              <h2 className="titulo">O que estamos construindo</h2>
            </div>
            <Link href="/noticias/" className="link-seta">Ver todas as notícias <Seta /></Link>
          </div>
          <div className="home-noticias">
            {noticias.slice(0, 2).map((n) => (
              <article key={n.slug} className="home-noticia">
                <img src={n.capa.arquivo} alt="" loading="lazy" />
                <div>
                  <p className="eyebrow"><time dateTime={n.data}>{dataPorExtenso(n.data)}</time></p>
                  <h3><Link href={`/noticias/${n.slug}/`}>{n.titulo}</Link></h3>
                  <p className="hn-resumo">{n.resumo}</p>
                  <span className="hn-mais" aria-hidden="true">Ler notícia <Seta /></span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec escuro faixa-transp">
        <div className="wrap dupla">
          <div>
            <p className="eyebrow">Transparência</p>
            <h2 className="titulo">Documentos abertos à sociedade</h2>
          </div>
          <div className="prosa">
            <p>Estatuto, cartão CNPJ, atas da diretoria e todas as parcerias com o poder público, com valores, vigência e a publicação oficial de cada uma, disponíveis para consulta e download.</p>
            <div className="botoes"><Link href="/transparencia/" className="btn claro">Acessar a transparência <Seta /></Link></div>
          </div>
        </div>
      </section>

      <ChamadaParceria />
    </>
  );
}
