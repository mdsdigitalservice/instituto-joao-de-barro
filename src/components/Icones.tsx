const base = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const Seta = () => (<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...base}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const SetaVoltar = () => (<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...base}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>);
export const Olho = () => (<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...base}><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>);
export const Baixar = () => (<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...base}><path d="M12 3v12M7 10l5 5 5-5M5 20h14" /></svg>);
export const Fechar = () => (<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...base}><path d="M6 6l12 12M18 6L6 18" /></svg>);
export const Chevron = ({ className }: { className?: string }) => (<svg className={className} viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" {...base}><path d="M6 9l6 6 6-6" /></svg>);
export const Local = () => (<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...base}><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>);
export const Calendario = () => (<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...base}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>);

export const Instagram = () => (<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...base}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" /></svg>);
export const Facebook = () => (<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M14 8.5V6.8c0-.8.5-1 .9-1H17V2.1L14.1 2C10.9 2 10.2 4.4 10.2 6v2.5H8v3.9h2.2V22H14v-9.6h2.8l.4-3.9H14z" /></svg>);
export const WhatsApp = () => (<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z" /></svg>);
