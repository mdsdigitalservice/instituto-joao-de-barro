// Prefixo do site publicado. Links com next/link já recebem o prefixo; caminhos de imagem e arquivos não.
export const BASE = "/site";
export const img = (arquivo: string) => `${BASE}/img/${arquivo}`;
