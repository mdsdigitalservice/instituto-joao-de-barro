// Notícias (fonte: pasta NOTICIAS do Drive). A mais recente vem primeiro.
// Para publicar outra: coloque as fotos em public/img/noticias/<slug>/ e acrescente um item aqui.

export type Noticia = {
  slug: string;
  data: string; // AAAA-MM-DD
  titulo: string;
  resumo: string;
  paragrafos: string[];
  capa: { arquivo: string; legenda: string };
  fotos: string[]; // além da capa
};

export const noticias: Noticia[] = [
  {
    slug: "mato-grosso-por-todas",
    data: "2026-11-09",
    titulo: "Instituto João de Barro participa da mobilização pelo fim da violência contra a mulher em Mato Grosso",
    resumo:
      "Marciele Oliveira, presidente do Instituto, representou a entidade na reunião de alinhamento da campanha Mato Grosso por Todas, em Cuiabá.",
    paragrafos: [
      "A presidente do Instituto João de Barro (IJB), Marciele de Oliveira, participou, em 9 de novembro, da reunião de preparação da campanha 21 Dias de Ativismo pelo Fim da Violência contra a Mulher, no Palácio Paiaguás, em Cuiabá. No encontro, representantes do poder público, de conselhos e de organizações da sociedade civil discutiram a participação das instituições nas ações previstas para o estado.",
      "Com o tema Mato Grosso por Todas, a campanha busca ajudar as mulheres a reconhecer situações de violência, conhecer os canais de denúncia e saber onde buscar atendimento. A programação estadual, de 20 de novembro a 10 de dezembro, previu 144 ações em 33 municípios, incluindo rodas de conversa, palestras, atividades culturais e capacitações.",
      "Em nome do Instituto, Marciele agradeceu a Gisela Simona, ao Governo de Mato Grosso e às instituições, conselhos e organizações parceiras pelo convite para integrar a mobilização. O IJB se soma à campanha na defesa do direito de toda mulher a viver sem violência.",
    ],
    capa: {
      arquivo: "noticias/mato-grosso-por-todas/01.jpg",
      legenda:
        "Marciele Oliveira, presidente do Instituto João de Barro, com participantes da reunião de alinhamento da campanha Mato Grosso por Todas, no Palácio Paiaguás, em Cuiabá.",
    },
    fotos: ["noticias/mato-grosso-por-todas/02.jpg", "noticias/mato-grosso-por-todas/03.jpg"],
  },
];

export const noticiaPorSlug = (slug: string) => noticias.find((n) => n.slug === slug);

export const dataPorExtenso = (data: string) =>
  new Date(`${data}T12:00:00Z`).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
