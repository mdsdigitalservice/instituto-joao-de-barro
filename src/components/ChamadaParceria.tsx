import Link from "next/link";
import { chamadaParceria } from "@/content/institucional";
import { whatsappLink } from "@/content/site";
import { Seta } from "./Icones";

export function ChamadaParceria() {
  return (
    <section className="parceria-cta">
      <div className="wrap parceria-in">
        <div>
          <p className="eyebrow">{chamadaParceria.eyebrow}</p>
          <h2 className="titulo">{chamadaParceria.titulo}</h2>
        </div>
        <div className="parceria-txt">
          {chamadaParceria.paragrafos.map((p) => <p key={p}>{p}</p>)}
          <p>Juntos, podemos transformar iniciativas em oportunidades e contribuir para o desenvolvimento das comunidades.</p>
          <div className="botoes">
            <Link href="/contato/" className="btn claro">Fale conosco <Seta /></Link>
            <a href={whatsappLink("Olá! Gostaria de conversar sobre uma parceria com o Instituto João de Barro.")} className="btn contorno" target="_blank" rel="noopener">WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
