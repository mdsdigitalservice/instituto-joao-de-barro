// Textos institucionais (fonte: documento "TEXTOS - PARA SITE", pasta IJB - SITE).

export const quemSomos = {
  eyebrow: "Quem somos",
  titulo: "Toda ação constrói!",
  paragrafos: [
    "O Instituto João de Barro é uma organização da sociedade civil sem fins lucrativos que desenvolve projetos para promover o bem-estar, a educação e o desenvolvimento social.",
    "Acreditamos que construir uma sociedade com mais oportunidades exige compromisso, colaboração e ações concretas. Por isso, conectamos pessoas, instituições e comunidades para transformar necessidades em iniciativas que façam a diferença no dia a dia.",
    "Nossa atuação é orientada pela ética, pela transparência e pelo cuidado com os recursos e com as relações que tornam cada projeto possível.",
  ],
};

export const proposito = {
  eyebrow: "Nosso propósito",
  titulo: "Construir oportunidades, fortalecer comunidades",
  texto:
    "Cada projeto é uma oportunidade de ampliar o acesso ao conhecimento, incentivar a participação e valorizar o potencial das pessoas. Trabalhamos de forma colaborativa para criar soluções que respondam às necessidades das comunidades e contribuam para seu desenvolvimento.",
};

export const diretrizes = {
  eyebrow: "O que nos orienta",
  titulo: "Missão, visão e valores",
  missao:
    "Promover o desenvolvimento social por meio de projetos e ações colaborativas que ampliem oportunidades, fortaleçam valores e contribuam para o bem-estar das comunidades.",
  visao:
    "Ser reconhecido pela atuação ética, pela qualidade dos projetos e pela contribuição ao desenvolvimento de comunidades mais participativas, inclusivas e sustentáveis.",
  valores: [
    { nome: "Colaboração", texto: "Somamos conhecimentos, esforços e parcerias para construir resultados coletivos." },
    { nome: "Inovação", texto: "Buscamos soluções criativas e adequadas às necessidades de cada comunidade." },
    { nome: "Sustentabilidade", texto: "Agimos com responsabilidade social e ambiental, considerando os efeitos de nossas escolhas no presente e no futuro." },
    { nome: "Compromisso", texto: "Trabalhamos com dedicação, planejamento e respeito às pessoas em todas as etapas dos projetos." },
    { nome: "Ética e transparência", texto: "Pautamos nossas ações pela integridade, pela clareza das informações e pela responsabilidade na gestão dos recursos." },
  ],
};

export const simbologia = {
  eyebrow: "A inspiração do nosso nome",
  titulo: "Construir é um compromisso diário",
  paragrafos: [
    "O joão-de-barro representa o cuidado, a dedicação e a persistência na construção. Essa inspiração traduz a maneira como enxergamos nosso trabalho: cada ação contribui para uma construção coletiva, feita com responsabilidade e atenção ao futuro.",
    "Assim como uma construção ganha forma aos poucos, os projetos se desenvolvem pela união de pessoas, conhecimentos e esforços. É desse compromisso que nasce nossa assinatura: Toda ação constrói!",
  ],
};

export const historia = {
  eyebrow: "Nossa história",
  titulo: "Uma história em constante construção",
  marcos: [
    {
      quando: "Abril de 2013",
      titulo: "Fundação e identidade institucional",
      texto:
        "Fundado em 5 de abril de 2013, em Cuiabá, Mato Grosso, o Instituto João de Barro foi constituído como uma associação civil sem fins lucrativos, de atuação nacional. Sua criação estabeleceu as bases para o desenvolvimento de iniciativas nas áreas social, cultural, esportiva, educacional e ambiental, tendo como propósito a promoção da cidadania e do desenvolvimento humano.",
    },
    {
      quando: "Outubro de 2024",
      titulo: "Modernização e fortalecimento institucional",
      texto:
        "A atualização e consolidação do Estatuto Social marcaram uma importante etapa de evolução do Instituto João de Barro. Esse processo fortaleceu suas diretrizes institucionais, aprimorou sua estrutura organizacional e estabeleceu bases para a ampliação das áreas de atuação, a articulação de parcerias e o desenvolvimento de novas iniciativas.",
    },
    {
      quando: "2026",
      titulo: "Expansão e consolidação da atuação",
      texto:
        "O Instituto João de Barro iniciou um novo ciclo de desenvolvimento institucional, investindo no fortalecimento da governança, na capacidade técnica, no planejamento estratégico e na transparência. A ampliação das parcerias com o poder público e a execução de projetos em diferentes municípios de Mato Grosso consolidaram uma nova etapa de atuação, orientada pela responsabilidade na gestão dos recursos, pela inclusão e pelo impacto social.",
    },
  ],
};

export type EixoId = "cultura" | "social" | "esporte" | "educacao" | "alimentar" | "mulheres";

export const eixos: { id: EixoId; num: string; nome: string; curto: string; texto: string }[] = [
  {
    id: "cultura", num: "01", nome: "Cultura, Arte e Economia Criativa", curto: "Cultura e Arte",
    texto: "Valorizamos as manifestações culturais, a diversidade artística, o patrimônio e a identidade regional. Incentivamos a produção cultural, a democratização do acesso à cultura e o fortalecimento da economia criativa como instrumento de desenvolvimento e geração de oportunidades.",
  },
  {
    id: "social", num: "02", nome: "Desenvolvimento Social, Cidadania e Direitos Humanos", curto: "Desenvolvimento Social",
    texto: "Promovemos iniciativas voltadas à inclusão social, à equidade, à proteção de direitos e ao fortalecimento de vínculos familiares e comunitários. Buscamos contribuir para a redução das desigualdades, a participação social e o exercício da cidadania.",
  },
  {
    id: "esporte", num: "03", nome: "Esporte, Lazer, Saúde e Bem-Estar", curto: "Esporte e Lazer",
    texto: "Incentivamos a prática esportiva, a formação de atletas, o paradesporto e as atividades de lazer. Reconhecemos o esporte como instrumento de educação, inclusão, desenvolvimento humano, integração social e promoção da saúde e da qualidade de vida.",
  },
  {
    id: "educacao", num: "04", nome: "Educação, Tecnologia e Inovação", curto: "Educação e Inovação",
    texto: "Incentivamos o acesso ao conhecimento, à inclusão digital, à capacitação e à qualificação profissional. Buscamos aproximar educação, ciência, tecnologia e inovação para desenvolver competências, estimular a criatividade e ampliar oportunidades.",
  },
  {
    id: "alimentar", num: "05", nome: "Segurança Alimentar e Nutricional", curto: "Segurança Alimentar",
    texto: "Buscamos desenvolver iniciativas de combate à fome e à insegurança alimentar, promoção da alimentação adequada e saudável, educação alimentar e nutricional e redução do desperdício de alimentos. Atuamos para fortalecer redes de colaboração e contribuir para a dignidade e a qualidade de vida das famílias.",
  },
  {
    id: "mulheres", num: "06", nome: "Empreendedorismo Feminino, Autonomia e Geração de Renda", curto: "Empreendedorismo Feminino",
    texto: "Incentivamos o protagonismo feminino, a autonomia econômica e o desenvolvimento de competências empreendedoras. Buscamos promover oportunidades de capacitação, liderança, inclusão produtiva, geração de renda e fortalecimento de redes de apoio às mulheres.",
  },
];

export const eixosIntro = {
  eyebrow: "Nossas frentes de atuação",
  titulo: "Seis eixos, um propósito: construir oportunidades",
  texto:
    "Nossas frentes de atuação se complementam e traduzem o compromisso do Instituto João de Barro com o desenvolvimento humano, social e econômico. Por meio de iniciativas integradas, buscamos ampliar o acesso a direitos, incentivar o protagonismo das pessoas e fortalecer comunidades.",
};

export const numeros = {
  eyebrow: "Nossa atuação em números",
  titulo: "Construindo oportunidades, multiplicando impactos",
  texto:
    "Cada iniciativa desenvolvida pelo Instituto João de Barro contribui para ampliar o acesso ao esporte, à cultura, ao lazer, à cidadania e ao desenvolvimento social. Nossos números refletem o alcance das ações e o compromisso com a construção de novas oportunidades.",
  itens: [
    { n: "≈ 2 mil", l: "Atendimentos e participações diretas" },
    { n: "7 mil+", l: "Presenças estimadas em programação esportiva" },
    { n: "1.800", l: "Atendimentos mensais acumulados previstos em 12 meses" },
    { n: "07", l: "Projetos e ações desenvolvidos" },
    { n: "03", l: "Municípios alcançados" },
    { n: "03", l: "Núcleos de atendimento continuado" },
    { n: "288", l: "Aulas esportivas previstas por ano" },
    { n: "06", l: "Eixos estratégicos de atuação" },
    { n: "13 anos", l: "De existência institucional" },
  ],
};

export const parceiros = {
  eyebrow: "Quem constrói conosco",
  titulo: "Nossos parceiros",
  texto:
    "A colaboração faz parte da nossa atuação. Unimos esforços com instituições públicas, empresas, organizações da sociedade civil, profissionais e comunidades para viabilizar projetos e ampliar oportunidades.",
  // [arquivo em public/img/parceiros/, nome]. Logomarcas enviadas pelo Instituto.
  logos: [
    ["secel-mt", "SECEL - Secretaria de Estado de Cultura, Esporte e Lazer de Mato Grosso"],
    ["setasc-mt", "SETASC - Secretaria de Estado de Assistência Social e Cidadania de Mato Grosso"],
    ["seaf-mt", "SEAF - Secretaria de Estado de Agricultura Familiar de Mato Grosso"],
    ["almt", "Assembleia Legislativa de Mato Grosso"],
    ["prefeitura-rondonopolis", "Prefeitura de Rondonópolis - Secretaria Municipal Adjunta de Esporte e Lazer"],
    ["ministerio-empreendedorismo", "Ministério do Empreendedorismo, da Microempresa e da Empresa de Pequeno Porte - Governo Federal"],
    ["rede-mulher-empreendedora", "Rede Mulher Empreendedora"],
    ["fkemt", "Federação de Karatê do Estado de Mato Grosso"],
  ],
};

export const chamadaParceria = {
  eyebrow: "Parcerias institucionais",
  titulo: "Vamos construir novas oportunidades?",
  paragrafos: [
    "Acreditamos que a colaboração é fundamental para ampliar o alcance das iniciativas de desenvolvimento social.",
    "Conecte-se ao Instituto João de Barro para estabelecer parcerias, apresentar propostas, manifestar interesse em patrocínios, voluntariado ou outras formas de colaboração institucional.",
  ],
};
