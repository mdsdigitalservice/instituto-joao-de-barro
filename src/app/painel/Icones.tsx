const base = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const IcVer = () => <svg {...base}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>;
export const IcEditar = () => <svg {...base}><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>;
export const IcPublicar = () => <svg {...base}><path d="M12 19V5" /><path d="m5 12 7-7 7 7" /></svg>;
export const IcDespublicar = () => <svg {...base}><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></svg>;
export const IcApagar = () => <svg {...base}><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="m6 6 1 14h10l1-14" /></svg>;

type Props = { titulo: string; onClick?: () => void; href?: string; perigo?: boolean; desativado?: boolean; children: React.ReactNode };

export function BotaoIcone({ titulo, onClick, href, perigo, desativado, children }: Props) {
  const cls = "admin-ic" + (perigo ? " perigo" : "");
  if (href) return <a className={cls} href={href} target="_blank" rel="noopener" title={titulo} aria-label={titulo}>{children}</a>;
  return <button type="button" className={cls} onClick={onClick} disabled={desativado} title={titulo} aria-label={titulo}>{children}</button>;
}

export function Chave({ ligado, rotulo, onClick, desativado }: { ligado: boolean; rotulo: string; onClick: () => void; desativado?: boolean }) {
  return <button type="button" role="switch" aria-checked={ligado} className="admin-chave" onClick={onClick} disabled={desativado} title={rotulo} aria-label={rotulo}><span /></button>;
}
