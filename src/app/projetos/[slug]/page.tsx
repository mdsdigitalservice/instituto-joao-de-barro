import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eixos } from "@/content/institucional";
import { carregarProjetos, projetoDaLista, type Secao, statusRotulo } from "@/content/projetos";
import { DOCS } from "@/content/transparencia";
import { CapaProjeto, CartaoProjeto } from "@/components/CartaoProjeto";
import { ChamadaParceria } from "@/components/ChamadaParceria";
import { Galeria } from "@/components/Galeria";
import { Olho, Seta, SetaVoltar } from "@/components/Icones";
import { img } from "@/lib/base";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await carregarProjetos()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = projetoDaLista(await carregarProjetos(), (await params).slug);
  return p ? { title: p.titulo, description: p.resumo } : {};
}

function BlocoSecao({ s }: { s: Secao }) {
  switch (s.tipo) {
    case "lista":
      return (
        <section className="bloco">
          <h2 className="bloco-tit">{s.titulo}</h2>
          <ul className="lista-check">{s.itens.map((i) => <li key={i}>{i}</li>)}</ul>
        </section>
      );
    case "cartoes":
      return (
        <section className="bloco">
          <h2 className="bloco-tit">{s.titulo}</h2>
          {s.texto && <p className="bloco-txt">{s.texto}</p>}
          <ul className="cartoes-info">
            {s.itens.map((c) => (
              <li key={c.titulo}><h3>{c.titulo}</h3>{c.linhas.map((l) => <p key={l}>{l}</p>)}</li>
            ))}
          </ul>
        </section>
      );
    case "linha":
      return (
        <section className="bloco">
          <h2 className="bloco-tit">{s.titulo}</h2>
          {s.texto && <p className="bloco-txt">{s.texto}</p>}
          <ol className="agenda">
            {s.itens.map((e) => (
              <li key={e.titulo}>
                <span className="ag-quando">{e.quando}</span>
                <div>
                  <h3>{e.titulo}</h3>
                  {e.onde && <p className="ag-onde">{e.onde}</p>}
                  {e.linhas && <ul className="ag-num">{e.linhas.map((l) => <li key={l}>{l}</li>)}</ul>}
                  {e.texto && <p>{e.texto}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>
      );
    case "premiacao":
      return (
        <section className="bloco">
          <h2 className="bloco-tit">{s.titulo}</h2>
          <ol className="podio">
            {s.itens.map((i) => (
              <li key={i.pos}><span className="podio-pos">{i.pos}</span><span className="podio-nome">{i.nome}</span><span className="podio-valor">{i.valor}</span></li>
            ))}
          </ol>
          <p className="podio-total">Premiação total: <b>{s.total}</b></p>
        </section>
      );
    case "definicoes":
      return (
        <section className="bloco">
          <h2 className="bloco-tit">{s.titulo}</h2>
          <dl className="definicoes">
            {s.itens.map((d) => (<div key={d.termo}><dt>{d.termo}</dt><dd>{d.texto}</dd></div>))}
          </dl>
        </section>
      );
    case "texto":
      return (
        <section className="bloco">
          <h2 className="bloco-tit">{s.titulo}</h2>
          <div className="prosa">{s.paragrafos.map((p) => <p key={p}>{p}</p>)}</div>
        </section>
      );
  }
}

export default async function PaginaProjeto({ params }: Props) {
  const projetos = await carregarProjetos();
  const p = projetoDaLista(projetos, (await params).slug);
  if (!p) notFound();
  const eixo = eixos.find((e) => e.id === p.eixo)!;
  const relacionados = [
    ...projetos.filter((o) => o.slug !== p.slug && o.eixo === p.eixo),
    ...projetos.filter((o) => o.slug !== p.slug && o.eixo !== p.eixo),
  ].slice(0, 3);

  return (
    <>
      <section className="proj-cabeca">
        <div className="proj-fundo" aria-hidden="true"><CapaProjeto p={p} grande /></div>
        <div className="wrap proj-cabeca-in">
          <Link href="/projetos/" className="voltar"><SetaVoltar /> Projetos</Link>
          <p className="eyebrow">{p.rotulo}</p>
          <h1 className="titulo">{p.titulo}</h1>
          <p className="lead">{p.intro}</p>
          <div className="proj-meta">
            <span className={`status ${p.status}`}>{statusRotulo[p.status]}</span>
            <ul className="tags claras" aria-label="Temas">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </section>

      <div className="wrap">
        <dl className="ficha-projeto">
          {p.info.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </dl>
      </div>

      <section className="sec proj-corpo">
        <div className="wrap proj-grade">
          <div className="proj-principal">
            <section className="bloco">
              <h2 className="bloco-tit">Sobre o projeto</h2>
              <div className="prosa">{p.sobre.map((t) => <p key={t}>{t}</p>)}</div>
            </section>

            {(p.destaques?.length || p.numeros.length > 0) && (
              <section className="bloco">
                <h2 className="bloco-tit">{p.numerosTitulo ?? "O projeto em números"}</h2>
                {p.destaques && (
                  <ul className="destaques">{p.destaques.map((d) => <li key={d.l}><b>{d.n}</b><span>{d.l}</span></li>)}</ul>
                )}
                {p.numeros.length > 0 && <ul className="lista-check">{p.numeros.map((n) => <li key={n}>{n.replace(/\.$/, "")}</li>)}</ul>}
              </section>
            )}

            {p.secoes.map((s) => <BlocoSecao key={s.titulo} s={s} />)}

            <section className="bloco">
              <h2 className="bloco-tit">{p.impacto.titulo}</h2>
              <div className="prosa">{p.impacto.paragrafos.map((t) => <p key={t}>{t}</p>)}</div>
            </section>

            <section className="bloco">
              <h2 className="bloco-tit">Frentes de atuação</h2>
              <ul className="chips-lista">{p.frentes.map((f) => <li key={f}>{f}</li>)}</ul>
            </section>
          </div>

          <aside className="proj-lateral">
            <div className="caixa">
              <h2>Realização e parcerias</h2>
              <dl>{p.realizacao.map(([k, v]) => (<div key={k + v}><dt>{k}</dt><dd>{v}</dd></div>))}</dl>
            </div>
            {(p.transparencia.length > 0 || p.documento) && (
              <div className="caixa caixa-transp">
                <h2>Transparência</h2>
                {p.transparencia.length > 0 && <dl>{p.transparencia.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}</dl>}
                {p.documento && (
                  <a className="btn bloco-btn" href={`${DOCS}/parcerias/${p.documento}`} data-pdf={`Publicação oficial - ${p.titulo}`}>
                    <Olho /> Ver publicação oficial
                  </a>
                )}
                <Link href="/transparencia/#parcerias" className="link-seta">Todas as parcerias <Seta /></Link>
              </div>
            )}
            <div className="caixa caixa-eixo">
              <span className="eixo-num" aria-hidden="true">{eixo.num}</span>
              <p>Eixo de atuação</p>
              <h2>{eixo.nome}</h2>
            </div>
          </aside>
        </div>
      </section>

      <section className="sec areia2">
        <div className="wrap">
          <div className="sec-cab">
            <p className="eyebrow">Galeria</p>
            <h2 className="titulo">Galeria do projeto</h2>
            <p className="lead">{p.galeriaTexto}</p>
          </div>
          {p.fotos.length > 0 ? (
            <Galeria fotos={p.fotos} titulo={p.titulo} />
          ) : (
            <div className="vazio"><p><b>As fotos deste projeto serão publicadas em breve.</b></p><p>Enquanto isso, acompanhe as novidades no Instagram do Instituto.</p></div>
          )}
        </div>
      </section>

      <ChamadaParceria />

      <section className="sec">
        <div className="wrap">
          <div className="sec-cab linha">
            <div>
              <p className="eyebrow">Conheça outras iniciativas</p>
              <h2 className="titulo">Cada projeto, uma nova construção</h2>
            </div>
            <Link href="/projetos/" className="link-seta">Ver todos os projetos <Seta /></Link>
          </div>
          <div className="grade-projetos">{relacionados.map((o) => <CartaoProjeto key={o.slug} p={o} />)}</div>
        </div>
      </section>
    </>
  );
}
