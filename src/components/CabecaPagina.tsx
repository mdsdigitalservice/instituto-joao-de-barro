export function CabecaPagina({ eyebrow, titulo, texto, foto, children }: {
  eyebrow: string; titulo: React.ReactNode; texto?: string; foto?: string; children?: React.ReactNode;
}) {
  return (
    <section className="cabeca">
      {foto && <div className="cabeca-foto" aria-hidden="true"><img src={foto} alt="" /></div>}
      <div className="wrap cabeca-in">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="titulo">{titulo}</h1>
        {texto && <p className="lead">{texto}</p>}
        {children}
      </div>
    </section>
  );
}
