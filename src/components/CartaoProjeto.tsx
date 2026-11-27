import Link from "next/link";
import { eixos } from "@/content/institucional";
import { type Projeto, statusRotulo } from "@/content/projetos";
import { img } from "@/lib/base";
import { Seta } from "./Icones";

export function CapaProjeto({ p, grande = false }: { p: Projeto; grande?: boolean }) {
  const eixo = eixos.find((e) => e.id === p.eixo)!;
  if (p.capa) return <img className="capa-img" src={img(p.capa)} alt="" loading={grande ? "eager" : "lazy"} />;
  return (
    <div className={`capa-vazia eixo-${p.eixo}`} aria-hidden="true">
      <span className="capa-num">{eixo.num}</span>
      <span className="capa-eixo">{eixo.curto}</span>
    </div>
  );
}

export function CartaoProjeto({ p }: { p: Projeto }) {
  return (
    <article className="cartao-projeto">
      <div className="cp-capa">
        <CapaProjeto p={p} />
        <span className={`status ${p.status}`}>{statusRotulo[p.status]}</span>
      </div>
      <div className="cp-corpo">
        <p className="cp-meta">{p.local} · {p.periodoCurto}</p>
        <h3><Link href={`/projetos/${p.slug}/`} className="cp-link">{p.titulo}</Link></h3>
        <p className="cp-resumo">{p.resumo}</p>
        <ul className="tags" aria-label="Temas">{p.tagsCartao.map((t) => <li key={t}>{t}</li>)}</ul>
        <span className="cp-mais" aria-hidden="true">Ver detalhes <Seta /></span>
      </div>
    </article>
  );
}
