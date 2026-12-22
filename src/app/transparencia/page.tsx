import type { Metadata } from "next";
import { DOCS, carregarDocumentos, parcerias } from "@/content/transparencia";
import { site } from "@/content/site";
import { CabecaPagina } from "@/components/CabecaPagina";
import { Baixar, Chevron, Olho } from "@/components/Icones";

export const metadata: Metadata = {
  title: "Transparência",
  description: "Documentos oficiais do Instituto João de Barro e parcerias com o poder público, com extratos e publicações oficiais.",
};

const HOJE = new Date().toISOString().slice(0, 10);
const br = (d: string) => d.split("-").reverse().join("/");

export default async function Transparencia() {
  const documentos = await carregarDocumentos();
  return (
    <>
      <CabecaPagina
        eyebrow="Transparência"
        titulo={<>Documentos <em>abertos</em> à sociedade</>}
        texto="O Instituto João de Barro torna públicos seu estatuto, seus documentos de constituição, a composição da diretoria e as parcerias que celebra, para que qualquer pessoa possa consultar como a entidade está organizada e como presta contas."
      />

      <section className="sec">
        <div className="wrap">
          <dl className="ficha">
            <div><dt>Razão social</dt><dd>{site.razaoSocial}</dd></div>
            <div><dt>CNPJ</dt><dd>{site.cnpj}</dd></div>
            <div><dt>Natureza jurídica</dt><dd>Associação privada sem fins lucrativos</dd></div>
            <div><dt>Fundação</dt><dd>05/04/2013</dd></div>
          </dl>

          <div className="sec-cab" id="documentos">
            <p className="eyebrow">Documentos institucionais</p>
            <h2 className="titulo">Documentos oficiais</h2>
          </div>
          <ul className="docs">
            {documentos.map((d) => (
              <li key={d.id} className="doc">
                <a className="doc-link" href={d.pdf} data-pdf={d.titulo}>
                  <span className="doc-capa">{d.capa ? <img src={d.capa} alt="" loading="lazy" /> : <span className="doc-sem-capa" aria-hidden="true">PDF</span>}<span className="doc-olho"><Olho /></span></span>
                  <span className="doc-txt">
                    <span className="doc-meta">{d.categoria} · {d.data}</span>
                    <span className="doc-tit">{d.titulo}</span>
                    <span className="doc-desc">{d.descricao}</span>
                    <span className="doc-info">PDF · {d.paginas === 1 ? "1 página" : `${d.paginas} páginas`}</span>
                  </span>
                </a>
                <a className="doc-baixar" href={d.pdf} download aria-label={`Baixar ${d.titulo}`}><Baixar /></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec areia2" id="parcerias">
        <div className="wrap">
          <div className="sec-cab">
            <p className="eyebrow">Transparência</p>
            <h2 className="titulo">Parcerias e termos de fomento</h2>
            <p className="lead">Em cumprimento ao art. 11 da Lei nº 13.019/2014 (Marco Regulatório das Organizações da Sociedade Civil), o Instituto divulga as parcerias que celebra com o poder público e com outras organizações, com objeto, valor, vigência e origem do recurso, conforme a publicação oficial.</p>
          </div>
          <ul className="parcerias">
            {parcerias.map((x) => {
              const st = x.status ? { t: x.status, c: "pend" } : x.fim && x.fim < HOJE ? { t: "Encerrada", c: "fim" } : { t: "Em vigência", c: "vig" };
              const vig = x.vigencia ?? (x.fim ? `${br(x.inicio)} a ${br(x.fim)}` : x.titulo.includes("Canta") ? "Vigência original até 30/09/2026" : "Justificativa publicada em 01/09/2026");
              const arq = `${DOCS}/parcerias/${x.arquivo}`;
              return (
                <li key={x.titulo}>
                  <details className="parc">
                    <summary className="parc-cab">
                      <span className="parc-id">
                        <span className="parc-meta"><span className="parc-pdf">PDF</span>{x.area} · {x.orgao}</span>
                        <span className="parc-tit">{x.titulo}</span>
                      </span>
                      <span className="parc-num">
                        {x.valor ? <span className="parc-valor">{x.valor}</span> : <span className="parc-valor sem">Valor a publicar</span>}
                        <span className="parc-vig">{vig}</span>
                      </span>
                      <span className={`parc-st ${st.c}`}>{st.t}</span>
                      <Chevron className="parc-chev" />
                    </summary>
                    <div className="parc-corpo">
                      <p className="parc-resumo">{x.resumo}</p>
                      <div className="parc-extrato">
                        <p className="parc-inst"><strong>{x.instrumento}</strong>{x.referencia && <span>{x.referencia}</span>}</p>
                        <p><b>{x.partesRotulo}:</b> {x.partes}</p>
                        <p><b>Objeto:</b> {x.objeto}</p>
                        <dl className="parc-dados">{x.dados.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                        {x.nota && <p className="parc-nota">{x.nota}</p>}
                      </div>
                      <div className="parc-doc">
                        <a className="parc-doc-link" href={arq} data-pdf={`${x.documento} - ${x.titulo}`}>
                          <span className="doc-capa"><img src={`${DOCS}/parcerias/capas/${x.arquivo.replace(".pdf", ".jpg")}`} alt="" loading="lazy" /><span className="doc-olho"><Olho /></span></span>
                          <span className="doc-txt"><span className="doc-tit">{x.documento}</span><span className="doc-info">PDF · toque para visualizar</span></span>
                        </a>
                        <a className="doc-baixar" href={arq} download aria-label={x.baixar}><Baixar /></a>
                      </div>
                    </div>
                  </details>
                </li>
              );
            })}
          </ul>
          <p className="nota-rodape">As informações reproduzem os extratos publicados nos Diários Oficiais e nos instrumentos assinados. Dúvidas sobre as parcerias podem ser enviadas pelos canais de contato do Instituto.</p>
        </div>
      </section>
    </>
  );
}
