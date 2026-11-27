import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <section className="cabeca">
      <div className="wrap cabeca-in">
        <p className="eyebrow">Página não encontrada</p>
        <h1 className="titulo">Esta página ainda está em construção</h1>
        <p className="lead">O endereço pode ter mudado. Volte para o início e continue navegando.</p>
        <div className="botoes"><Link href="/" className="btn">Ir para o início</Link></div>
      </div>
    </section>
  );
}
