// Prefixo do site publicado. Links com next/link já recebem o prefixo; caminhos de imagem e arquivos não.
export const BASE = "";
export const img = (arquivo: string) => (arquivo.startsWith("/") ? arquivo : `${BASE}/img/${arquivo}`);
