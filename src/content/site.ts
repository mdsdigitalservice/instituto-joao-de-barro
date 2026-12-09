// Dados gerais do Instituto. Campos vazios ("") não aparecem no site.

export const site = {
  nome: "Instituto João de Barro",
  sigla: "IJB",
  slogan: "Toda ação constrói!",
  cidade: "Cuiabá - MT",
  descricao:
    "Organização da sociedade civil sem fins lucrativos que desenvolve projetos de esporte, cultura, cidadania e empreendedorismo para promover o bem-estar, a educação e o desenvolvimento social em Mato Grosso.",
  razaoSocial: "Instituto João de Barro - IJB",
  cnpj: "17.984.579/0001-77",
  endereco: "Av. Haiti esquina com Rua Caracas, nº 610, Sala 05 - Centro Empresarial América",
  enderecoCidade: "Cuiabá - MT · CEP 78060-618",
  mapa: "https://www.google.com/maps/search/?api=1&query=Centro+Empresarial+Am%C3%A9rica+Av.+Haiti+610+Cuiab%C3%A1+MT",
  telefone: "+55 (65) 99215-1877",
  whatsapp: "65992151877", // só números com DDD
  email: "InstitutoJoaoDeBarro.adm@gmail.com",
  instagram: "https://www.instagram.com/institutojoaodebarromt/",
  instagramUser: "@institutojoaodebarromt",
  facebook: "https://www.facebook.com/institutojoaodebarromt/",
};

export const nav = [
  { href: "/quem-somos/", label: "Quem Somos" },
  { href: "/projetos/", label: "Projetos" },
  { href: "/noticias/", label: "Notícias" },
  { href: "/transparencia/", label: "Transparência" },
  { href: "/contato/", label: "Contato" },
];

export function whatsappLink(texto = "Olá! Vim pelo site do Instituto João de Barro.") {
  if (!site.whatsapp) return "";
  return `https://wa.me/55${site.whatsapp}?text=${encodeURIComponent(texto)}`;
}
