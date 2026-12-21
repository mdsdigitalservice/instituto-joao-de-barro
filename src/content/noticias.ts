// Notícias (fonte: pasta NOTICIAS do Drive). A mais recente vem primeiro.
// Para publicar outra: coloque as fotos em public/img/noticias/<slug>/ e acrescente um item aqui.

export type Noticia = {
  slug: string;
  data: string; // AAAA-MM-DD
  titulo: string;
  resumo: string;
  paragrafos: string[]; // "## " no início vira intertítulo
  capa: { arquivo: string; legenda: string };
  fotos: string[]; // além da capa
};

export const noticias: Noticia[] = [
  {
    "slug": "doacao-fraldas-lar-dos-idosos-pocone",
    "data": "2026-12-21",
    "titulo": "Instituto João de Barro doa 500 fraldas geriátricas ao Lar dos Idosos de Poconé",
    "resumo": "Iniciativa reúne solidariedade, responsabilidade social e inclusão por meio de parceria com o Lions Clube Juara Centenário e a unidade prisional de Juara.",
    "paragrafos": [
      "O Instituto João de Barro (IJB) realizou a doação de 500 fraldas geriátricas à Associação Frei Carlos Vallet - Lar dos Idosos, localizada no bairro Cruz Preta, no município de Poconé (MT). A iniciativa tem como objetivo contribuir com os cuidados diários, a higiene, o conforto e a dignidade das pessoas idosas acolhidas pela instituição.",
      "Durante a entrega, os representantes do Instituto foram recebidos carinhosamente pela administração do Lar dos Idosos, que desempenha um importante trabalho de acolhimento, assistência e cuidado com a população idosa do município.",
      "## Solidariedade e inclusão social",
      "As fraldas doadas são provenientes do projeto Banco de Fraldas, desenvolvido pelo Lions Clube Juara Centenário, em parceria com a unidade prisional de Juara, com a participação de reeducandos na confecção de fraldas infantis e geriátricas destinadas à doação gratuita.",
      "O projeto possui um duplo impacto social ao proporcionar oportunidades de trabalho e reintegração social aos reeducandos e, simultaneamente, atender às necessidades de famílias e instituições que dependem dessas doações.",
      "A entrega em Poconé também contou com o apoio dos Fuscarinos, grupo de admiradores de veículos antigos, que colaborou com o transporte das fraldas até a instituição.",
      "## Uma rede de solidariedade",
      "Para o Instituto João de Barro, a união entre entidades, voluntários e parceiros é fundamental para ampliar o alcance das ações sociais e garantir que as doações cheguem a quem mais precisa.",
      "O Instituto agradece ao Lions Clube Juara Centenário, à unidade prisional de Juara, aos reeducandos envolvidos na produção das fraldas, aos voluntários que contribuíram com a entrega e à administração da Associação Frei Carlos Vallet pela calorosa recepção e pelo trabalho desenvolvido em benefício das pessoas idosas.",
      "A ação reafirma o compromisso do Instituto João de Barro com a promoção da dignidade humana, o fortalecimento das instituições de assistência social e a construção de uma sociedade mais solidária e inclusiva em Mato Grosso."
    ],
    "capa": {
      "arquivo": "noticias/doacao-fraldas-lar-dos-idosos-pocone/01.jpg",
      "legenda": "Representantes do Instituto João de Barro, voluntários e parceiros em frente à Associação Frei Carlos Vallet - Lar dos Idosos, em Poconé, com as fraldas doadas."
    },
    "fotos": []
  },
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

const absoluto = (a: string) => (a.startsWith("/") ? a : `/img/${a}`);

// Lê as notícias do painel (D1) na hora de gerar o site. Se o painel não responder, usa a lista acima.
// Os caminhos das fotos saem sempre absolutos (/img/... ou /midia/...).
export async function carregarNoticias(): Promise<Noticia[]> {
  let lista: Noticia[] = noticias;
  try {
    const r = await fetch("https://institutojoaodebarro.org.br/api/noticias", { signal: AbortSignal.timeout(8000), cache: "no-store" });
    const dados: unknown = r.ok && (r.headers.get("content-type") ?? "").includes("json") ? await r.json() : null;
    if (Array.isArray(dados) && dados.length) lista = dados as Noticia[];
  } catch {}
  return lista
    .map((n) => ({ ...n, capa: { ...n.capa, arquivo: absoluto(n.capa.arquivo) }, fotos: n.fotos.map(absoluto) }))
    .sort((x, y) => y.data.localeCompare(x.data));
}

export const noticiaPorSlug = (lista: Noticia[], slug: string) => lista.find((n) => n.slug === slug);

export const dataPorExtenso = (data: string) =>
  new Date(`${data}T12:00:00Z`).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
