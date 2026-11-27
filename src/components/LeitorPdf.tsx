"use client";

// Visualizador de PDF dentro do site. Qualquer link com data-pdf abre aqui (PDF.js em /js, na raiz do domínio).
import { useEffect, useRef, useState } from "react";
import { Baixar, Fechar } from "./Icones";

type PdfLib = {
  GlobalWorkerOptions: { workerSrc: string };
  getDocument: (url: string) => { promise: Promise<PdfDoc> };
};
type PdfDoc = { numPages: number; getPage: (n: number) => Promise<PdfPage>; destroy: () => void };
type PdfPage = {
  getViewport: (o: { scale: number }) => { width: number; height: number };
  render: (o: { canvasContext: CanvasRenderingContext2D; viewport: unknown }) => unknown;
};

let libPromise: Promise<PdfLib> | null = null;
function carregaLib(): Promise<PdfLib> {
  if (libPromise) return libPromise;
  libPromise = new Promise((ok, erro) => {
    const w = window as unknown as { pdfjsLib?: PdfLib };
    if (w.pdfjsLib) return ok(w.pdfjsLib);
    const s = document.createElement("script");
    s.src = "/js/pdf.min.js";
    s.onload = () => { w.pdfjsLib!.GlobalWorkerOptions.workerSrc = "/js/pdf.worker.min.js"; ok(w.pdfjsLib!); };
    s.onerror = () => { libPromise = null; erro(new Error("pdfjs")); };
    document.head.appendChild(s);
  });
  return libPromise;
}

export function LeitorPdf() {
  const [doc, setDoc] = useState<{ url: string; titulo: string } | null>(null);
  const [info, setInfo] = useState("");
  const [erro, setErro] = useState(false);
  const area = useRef<HTMLDivElement>(null);
  const fechar = useRef<HTMLButtonElement>(null);
  const origem = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const clique = (e: MouseEvent) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-pdf]");
      if (!a) return;
      e.preventDefault();
      origem.current = a;
      setDoc({ url: a.getAttribute("href")!, titulo: a.dataset.pdf || a.textContent || "Documento" });
      try { history.pushState({ leitor: 1 }, ""); } catch {}
    };
    const voltar = () => setDoc(null);
    document.addEventListener("click", clique);
    window.addEventListener("popstate", voltar);
    return () => { document.removeEventListener("click", clique); window.removeEventListener("popstate", voltar); };
  }, []);

  useEffect(() => {
    if (!doc) { document.documentElement.classList.remove("leitor-aberto"); origem.current?.focus(); return; }
    document.documentElement.classList.add("leitor-aberto");
    fechar.current?.focus();
    setErro(false); setInfo("Carregando…");
    let ativo = true; let pdf: PdfDoc | null = null; let obs: IntersectionObserver | null = null;
    const alvo = area.current!; alvo.innerHTML = "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && pedirFechar();
    window.addEventListener("keydown", esc);
    carregaLib().then((lib) => lib.getDocument(doc.url).promise).then((d) => {
      if (!ativo) return d.destroy();
      pdf = d;
      setInfo(d.numPages === 1 ? "1 página" : `${d.numPages} páginas`);
      obs = new IntersectionObserver((es) => es.forEach((en) => {
        if (!en.isIntersecting) return;
        obs!.unobserve(en.target);
        const box = en.target as HTMLDivElement;
        d.getPage(Number(box.dataset.n)).then((pg) => {
          if (!ativo) return;
          const base = pg.getViewport({ scale: 1 });
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const vp = pg.getViewport({ scale: (box.clientWidth / base.width) * dpr });
          const c = document.createElement("canvas");
          c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
          box.style.aspectRatio = `${base.width} / ${base.height}`;
          box.appendChild(c);
          pg.render({ canvasContext: c.getContext("2d")!, viewport: vp });
        });
      }), { root: alvo, rootMargin: "600px 0px" });
      for (let i = 1; i <= d.numPages; i++) {
        const box = document.createElement("div");
        box.className = "pagina"; box.dataset.n = String(i); box.setAttribute("aria-label", `Página ${i}`);
        alvo.appendChild(box); obs.observe(box);
      }
    }).catch(() => { if (ativo) { setErro(true); setInfo(""); } });
    return () => { ativo = false; obs?.disconnect(); pdf?.destroy(); window.removeEventListener("keydown", esc); };
  }, [doc]);

  function pedirFechar() {
    try { if (history.state?.leitor) { history.back(); return; } } catch {}
    setDoc(null);
  }

  if (!doc) return null;
  return (
    <div className="leitor" role="dialog" aria-modal="true" aria-labelledby="leitor-titulo">
      <div className="leitor-topo">
        <h2 id="leitor-titulo">{doc.titulo}<small>{info}</small></h2>
        <a className="leitor-btn" href={doc.url} download aria-label="Baixar PDF"><Baixar /></a>
        <button ref={fechar} className="leitor-btn" type="button" onClick={pedirFechar} aria-label="Fechar"><Fechar /></button>
      </div>
      <div className="leitor-paginas" ref={area} />
      {erro && (
        <div className="leitor-erro">
          <p>Não foi possível exibir o documento aqui.</p>
          <a className="btn" href={doc.url} target="_blank" rel="noopener">Abrir o PDF</a>
        </div>
      )}
      {!erro && info === "Carregando…" && <div className="leitor-erro"><div className="giro" />Carregando documento…</div>}
    </div>
  );
}
