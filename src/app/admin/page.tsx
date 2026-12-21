"use client";

import { useCallback, useEffect, useState } from "react";
import { img } from "@/lib/base";

type Noticia = {
  id?: number;
  slug: string;
  data: string;
  titulo: string;
  resumo: string;
  paragrafos: string[];
  capa: { arquivo: string; legenda: string };
  fotos: string[];
  publicada: boolean;
};

const vazia = (): Noticia => ({
  slug: "", data: new Date().toISOString().slice(0, 10), titulo: "", resumo: "", paragrafos: [],
  capa: { arquivo: "", legenda: "" }, fotos: [], publicada: false,
});

const slugDe = (t: string) =>
  t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function api(caminho: string, opcoes: RequestInit = {}): Promise<any> {
  const r = await fetch(caminho, { credentials: "same-origin", ...opcoes });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const corpo: any = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(corpo.erro || "Não foi possível concluir."), { status: r.status });
  return corpo;
}

// Reduz a foto no navegador (1600 px, JPEG): fica leve e perde dados de localização (EXIF).
async function prepararFoto(arq: File): Promise<Blob> {
  const bmp = await createImageBitmap(arq);
  const escala = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * escala);
  c.height = Math.round(bmp.height * escala);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((ok, falha) => c.toBlob((b) => (b ? ok(b) : falha(new Error("Foto inválida."))), "image/jpeg", 0.82));
}

async function enviarFoto(arq: File): Promise<string> {
  const f = new FormData();
  f.append("arquivo", await prepararFoto(arq), "foto.jpg");
  const r = await api("/api/admin/upload", { method: "POST", body: f });
  return r.url as string;
}

export default function Painel() {
  const [sessao, setSessao] = useState<"carregando" | "fora" | "dentro">("carregando");
  const [lista, setLista] = useState<Noticia[]>([]);
  const [edit, setEdit] = useState<Noticia | null>(null);
  const [texto, setTexto] = useState("");
  const [msg, setMsg] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const [linkEnviado, setLinkEnviado] = useState(false);

  const carregar = useCallback(async () => {
    try {
      await api("/api/admin/eu");
      const r = await api("/api/admin/noticias");
      setLista(Array.isArray(r) ? r : r.noticias ?? []);
      setSessao("dentro");
    } catch { setSessao("fora"); }
  }, []);
  useEffect(() => { carregar(); }, [carregar]);

  function abrir(n: Noticia) { setEdit(n); setTexto(n.paragrafos.join("\n\n")); setMsg(""); }

  async function pedirLink() {
    setOcupado(true);
    try { await api("/api/auth/enviar", { method: "POST" }); setLinkEnviado(true); } catch (e) { setMsg((e as Error).message); }
    setOcupado(false);
  }

  async function salvar() {
    if (!edit) return;
    const dados = { ...edit, slug: edit.slug || slugDe(edit.titulo), paragrafos: texto.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean) };
    setOcupado(true); setMsg("");
    try {
      await api(edit.id ? `/api/admin/noticias/${edit.id}` : "/api/admin/noticias", {
        method: edit.id ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(dados),
      });
      setEdit(null); await carregar();
    } catch (e) { setMsg((e as Error).message); }
    setOcupado(false);
  }

  async function apagar(n: Noticia) {
    if (!confirm(`Apagar “${n.titulo}”? Isso não pode ser desfeito.`)) return;
    try { await api(`/api/admin/noticias/${n.id}`, { method: "DELETE" }); await carregar(); } catch (e) { setMsg((e as Error).message); }
  }

  async function subir(arqs: FileList | null, aoTerminar: (urls: string[]) => void) {
    if (!arqs?.length) return;
    setOcupado(true); setMsg("");
    try { aoTerminar(await Promise.all(Array.from(arqs).map(enviarFoto))); } catch (e) { setMsg((e as Error).message); }
    setOcupado(false);
  }

  async function sair() { await api("/api/auth/sair", { method: "POST" }).catch(() => {}); setSessao("fora"); setLinkEnviado(false); }

  if (sessao === "carregando") return <section className="admin-caixa"><p>Carregando...</p></section>;

  if (sessao === "fora") {
    return (
      <section className="admin-caixa admin-login">
        <img className="admin-logo" src={img("logo-escuro.png")} alt="Instituto João de Barro" width={260} height={69} />
        <span className="eyebrow">Área restrita</span>
        <h1>Painel de notícias</h1>
        {linkEnviado ? (
          <>
            <p className="admin-ok"><strong>Pedido enviado.</strong> Se o e-mail do Instituto estiver autorizado, o link de acesso chega em instantes.</p>
            <ol className="admin-passos">
              <li>Abra o e-mail cadastrado e procure a mensagem do Instituto João de Barro.</li>
              <li>Não achou? Olhe também o spam ou a lixeira.</li>
              <li>Clique no link e depois em “Entrar”. Ele vale por 15 minutos e só funciona uma vez.</li>
            </ol>
            <button className="btn btn-claro" onClick={() => { setLinkEnviado(false); setMsg(""); }}>Solicitar um novo link</button>
          </>
        ) : (
          <>
            <p>Aqui a equipe do Instituto publica e edita as notícias do site. O acesso é por link enviado ao e-mail cadastrado, sem senha.</p>
            <button className="btn admin-largo" onClick={pedirLink} disabled={ocupado}>{ocupado ? "Enviando..." : "Solicitar acesso"}</button>
            <small className="admin-dica">Você receberá um link de uso único, válido por 15 minutos.</small>
          </>
        )}
        {msg && <p className="admin-erro">{msg}</p>}
        <a className="admin-link" href="/">← Voltar ao site</a>
      </section>
    );
  }

  if (edit) {
    const campo = <K extends keyof Noticia>(k: K, v: Noticia[K]) => setEdit({ ...edit, [k]: v });
    return (
      <section className="admin-wrap">
        <button className="admin-link" onClick={() => setEdit(null)}>← Voltar para a lista</button>
        <h1>{edit.id ? "Editar notícia" : "Nova notícia"}</h1>
        <label>Título<input value={edit.titulo} onChange={(e) => campo("titulo", e.target.value)} maxLength={200} /></label>
        <div className="admin-linha">
          <label>Data da notícia<input type="date" value={edit.data} onChange={(e) => campo("data", e.target.value)} /></label>
          <label>Endereço (opcional)<input value={edit.slug} placeholder={slugDe(edit.titulo) || "gerado do título"} onChange={(e) => campo("slug", slugDe(e.target.value))} /></label>
        </div>
        <label>Resumo (aparece na lista)<textarea rows={3} value={edit.resumo} onChange={(e) => campo("resumo", e.target.value)} maxLength={400} /></label>
        <label>Texto (separe os parágrafos com uma linha em branco)<textarea rows={12} value={texto} onChange={(e) => setTexto(e.target.value)} /></label>
        <fieldset>
          <legend>Foto de capa</legend>
          {edit.capa.arquivo && <img className="admin-mini" src={edit.capa.arquivo} alt="" />}
          <input type="file" accept="image/*" onChange={(e) => subir(e.target.files, ([u]) => campo("capa", { ...edit.capa, arquivo: u }))} />
          <label>Legenda da capa<input value={edit.capa.legenda} onChange={(e) => campo("capa", { ...edit.capa, legenda: e.target.value })} maxLength={300} /></label>
        </fieldset>
        <fieldset>
          <legend>Outras fotos</legend>
          <div className="admin-fotos">
            {edit.fotos.map((f) => (
              <div key={f}><img className="admin-mini" src={f} alt="" /><button className="admin-link" onClick={() => campo("fotos", edit.fotos.filter((x) => x !== f))}>Remover</button></div>
            ))}
          </div>
          <input type="file" accept="image/*" multiple onChange={(e) => subir(e.target.files, (u) => campo("fotos", [...edit.fotos, ...u]))} />
        </fieldset>
        <label className="admin-check"><input type="checkbox" checked={edit.publicada} onChange={(e) => campo("publicada", e.target.checked)} /> Publicada (visível no site)</label>
        {msg && <p className="admin-erro">{msg}</p>}
        <div className="admin-linha">
          <button className="btn" onClick={salvar} disabled={ocupado}>{ocupado ? "Aguarde..." : "Salvar"}</button>
          <button className="btn btn-claro" onClick={() => setEdit(null)}>Cancelar</button>
        </div>
      </section>
    );
  }

  return (
    <section className="admin-wrap">
      <div className="admin-topo">
        <a href="/" aria-label="Voltar ao site"><img className="admin-logo" src={img("logo-escuro.png")} alt="Instituto João de Barro" width={200} height={53} /></a>
        <h1>Notícias</h1>
        <div className="admin-linha">
          <button className="btn" onClick={() => abrir(vazia())}>Nova notícia</button>
          <button className="admin-link" onClick={sair}>Sair</button>
        </div>
      </div>
      {msg && <p className="admin-erro">{msg}</p>}
      <ul className="admin-lista">
        {lista.map((n) => (
          <li key={n.id}>
            <div>
              <strong>{n.titulo}</strong>
              <span>{n.data.split("-").reverse().join("/")} · {n.publicada ? "Publicada" : "Rascunho"}</span>
            </div>
            <div className="admin-linha">
              {n.publicada && <a className="admin-link" href={`/noticias/${n.slug}/`} target="_blank" rel="noopener">Ver</a>}
              <button className="admin-link" onClick={() => abrir(n)}>Editar</button>
              <button className="admin-link admin-perigo" onClick={() => apagar(n)}>Apagar</button>
            </div>
          </li>
        ))}
        {!lista.length && <li><span>Nenhuma notícia ainda.</span></li>}
      </ul>
    </section>
  );
}
