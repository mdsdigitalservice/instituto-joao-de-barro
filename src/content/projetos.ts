// Projetos do Instituto (fonte: documento "TEXTOS - PARA SITE", pasta IJB - SITE).
// Para incluir fotos: coloque os arquivos em public/img/projetos/<slug>/ e liste-os em `fotos`.

import type { EixoId } from "./institucional";

export type Status = "execucao" | "realizado";

export type Secao =
  | { tipo: "lista"; titulo: string; itens: string[] }
  | { tipo: "cartoes"; titulo: string; texto?: string; itens: { titulo: string; linhas: string[]; texto?: string }[] }
  | { tipo: "linha"; titulo: string; texto?: string; itens: { quando: string; titulo: string; onde?: string; linhas?: string[]; texto?: string }[] }
  | { tipo: "premiacao"; titulo: string; itens: { pos: string; nome: string; valor: string }[]; total: string }
  | { tipo: "definicoes"; titulo: string; itens: { termo: string; texto: string }[] }
  | { tipo: "texto"; titulo: string; paragrafos: string[] };

export type Projeto = {
  slug: string;
  titulo: string;
  eixo: EixoId;
  rotulo: string; // linha acima do título
  status: Status;
  periodoCurto: string;
  local: string;
  resumo: string; // texto do cartão
  tagsCartao: string[];
  intro: string;
  tags: string[];
  info: [string, string][];
  sobre: string[];
  numerosTitulo?: string;
  numeros: string[];
  destaques?: { n: string; l: string }[];
  secoes: Secao[];
  impacto: { titulo: string; paragrafos: string[] };
  frentes: string[];
  realizacao: [string, string][];
  transparencia: [string, string][];
  documento?: string; // PDF em /documentos/parcerias
  galeriaTexto: string;
  capa?: string;
  fotos: string[];
};

export const projetosIntro = {
  eyebrow: "Portfólio institucional",
  titulo: "Nosso propósito transformado em ações",
  paragrafos: [
    "O Instituto João de Barro desenvolve projetos e iniciativas que promovem o desenvolvimento humano, social, cultural e econômico em Mato Grosso.",
    "Por meio do esporte, da cultura, da educação, da cidadania e do empreendedorismo, conectamos pessoas, instituições e comunidades para ampliar oportunidades e contribuir para a transformação social.",
    "Nosso portfólio reúne projetos de atuação continuada, competições esportivas, eventos culturais, ações formativas e iniciativas de integração comunitária, desenvolvidos com planejamento, responsabilidade e compromisso com a sociedade.",
  ],
};

export const atuacaoContinuada = {
  eyebrow: "Projetos de atuação continuada",
  titulo: "Construindo oportunidades por meio de ações permanentes",
  texto:
    "Desenvolvemos projetos de atuação continuada que promovem o aprendizado, a inclusão e o desenvolvimento humano por meio de atividades regulares, proporcionando oportunidades de participação e fortalecendo os vínculos comunitários.",
};

export const projetos: Projeto[] = [
  {
    slug: "karate-em-movimento",
    titulo: "Karatê em Movimento",
    eixo: "esporte",
    rotulo: "Esporte | Projeto de atuação continuada",
    status: "execucao",
    periodoCurto: "2026-2027",
    local: "Rondonópolis, Sinop e Cuiabá - MT",
    resumo:
      "Projeto de atuação continuada com 150 vagas gratuitas, três núcleos de atendimento, atividades esportivas regulares e competições estaduais de karatê.",
    tagsCartao: ["Esporte", "Artes Marciais", "Educação", "Inclusão Social"],
    intro:
      "O esporte como instrumento de formação, inclusão e transformação social. O Karatê em Movimento promove o acesso gratuito às artes marciais, incentivando a disciplina, o respeito, o desenvolvimento humano e a participação esportiva.",
    tags: ["Esporte", "Educação", "Artes Marciais", "Inclusão Social", "Saúde", "Cidadania", "Paradesporto"],
    info: [
      ["Atendimento continuado", "Rondonópolis - MT"],
      ["Circuito estadual", "Rondonópolis, Sinop e Cuiabá"],
      ["Público-alvo", "Crianças e adolescentes de 7 a 17 anos"],
      ["Capacidade", "150 vagas gratuitas"],
      ["Vigência", "13/08/2026 a 12/08/2027"],
      ["Eixo", "Esporte, Lazer, Saúde e Bem-Estar"],
    ],
    sobre: [
      "O Karatê em Movimento é um projeto de atuação continuada desenvolvido pelo Instituto João de Barro com o objetivo de ampliar o acesso à prática esportiva e contribuir para a formação integral de seus participantes.",
      "A iniciativa oferece aulas gratuitas de karatê em três núcleos de atendimento no município de Rondonópolis, com atividades regulares, acompanhamento técnico e metodologia voltada ao desenvolvimento esportivo e humano.",
      "Durante 12 meses, o projeto prevê uma programação contínua de aulas, proporcionando aos participantes oportunidades de aprendizado, desenvolvimento físico, fortalecimento da autoestima e convivência coletiva.",
      "Além das atividades regulares, o projeto contempla a realização de competições esportivas em diferentes municípios de Mato Grosso, fortalecendo a modalidade, valorizando atletas e incentivando a integração entre academias e equipes.",
      "O karatê é trabalhado como instrumento de educação, cidadania e inclusão, valorizando princípios como respeito, disciplina, responsabilidade, autocontrole e persistência.",
    ],
    destaques: [
      { n: "150", l: "Vagas gratuitas" },
      { n: "03", l: "Núcleos de atendimento" },
      { n: "12 meses", l: "De atividades previstas" },
      { n: "288", l: "Aulas previstas" },
      { n: "03", l: "Competições estaduais" },
      { n: "100%", l: "Aulas gratuitas" },
    ],
    numerosTitulo: "Atendimento continuado em números",
    numeros: [
      "02 aulas semanais por turma.",
      "24 aulas mensais previstas.",
      "Capacidade acumulada prevista de 1.800 atendimentos mensais ao longo do projeto.",
      "03 municípios contemplados pelo conjunto das ações.",
    ],
    secoes: [
      {
        tipo: "cartoes",
        titulo: "Núcleos de atendimento",
        itens: [
          { titulo: "Núcleo 01 - Academia Delta", linhas: ["Rondonópolis - MT", "Capacidade: 50 alunos"] },
          { titulo: "Núcleo 02 - 3º Batalhão de Bombeiros Militar", linhas: ["Rondonópolis - MT", "Período matutino", "Capacidade: 50 alunos"] },
          { titulo: "Núcleo 03 - 3º Batalhão de Bombeiros Militar", linhas: ["Rondonópolis - MT", "Período vespertino", "Capacidade: 50 alunos"] },
        ],
      },
      {
        tipo: "lista",
        titulo: "Atividades desenvolvidas",
        itens: [
          "Aulas gratuitas de karatê",
          "Formação e desenvolvimento esportivo",
          "Aprendizado de técnicas e fundamentos das artes marciais",
          "Desenvolvimento da coordenação motora e da consciência corporal",
          "Incentivo à disciplina, ao respeito e à convivência coletiva",
          "Vivência e participação em competições esportivas",
          "Incentivo à inclusão por meio do parakaratê",
        ],
      },
      {
        tipo: "linha",
        titulo: "Circuito estadual de karatê",
        texto:
          "Como parte das ações do Karatê em Movimento, o projeto contempla competições que contribuem para o fortalecimento da modalidade, a integração esportiva e a valorização dos atletas de Mato Grosso.",
        itens: [
          {
            quando: "22 de agosto de 2026",
            titulo: "Copa Delta de Karatê",
            onde: "Rondonópolis - MT",
            linhas: ["166 atletas participantes registrados"],
            texto: "A competição incentivou a integração entre atletas e academias, proporcionando experiências competitivas e oportunidades de desenvolvimento esportivo.",
          },
          {
            quando: "26 de setembro de 2026",
            titulo: "3ª Etapa Regional do Campeonato Estadual de Karatê",
            onde: "Sinop - MT",
            linhas: ["257 atletas participantes", "488 participações registradas nas categorias", "108 atletas do sexo feminino"],
            texto: "A etapa fortaleceu a prática esportiva na região norte de Mato Grosso, ampliando a participação de atletas em diferentes categorias.",
          },
          {
            quando: "21 de novembro de 2026",
            titulo: "Etapa Final do Campeonato Estadual de Karatê",
            onde: "Palácio das Artes, Anexo Arena Pantanal - Cuiabá - MT",
            linhas: ["Previsão de até 194 categorias competitivas", "100 categorias masculinas e 94 femininas"],
            texto: "A etapa final reuniu atletas em disputas individuais e coletivas de kata, kumite e parakaratê, valorizando a inclusão, o desempenho esportivo e a integração entre equipes.",
          },
        ],
      },
      {
        tipo: "lista",
        titulo: "Categorias da etapa final",
        itens: [
          "Kata individual: 58 categorias previstas",
          "Kumite individual: 104 categorias previstas",
          "Parakaratê: 18 categorias previstas",
          "Kata por equipes: 08 categorias previstas",
          "Kumite por equipes: 06 categorias previstas",
        ],
      },
      {
        tipo: "texto",
        titulo: "Participação nas competições",
        paragrafos: [
          "As duas primeiras competições registraram conjuntamente 423 participações de atletas.",
          "A etapa de Sinop apresentou 488 participações em categorias, considerando que um mesmo atleta pode competir em mais de uma modalidade ou categoria.",
        ],
      },
    ],
    impacto: {
      titulo: "Impacto esportivo e social",
      paragrafos: [
        "O Karatê em Movimento proporciona oportunidades de acesso ao esporte por meio de atividades continuadas e competições, contribuindo para o desenvolvimento físico, emocional e social dos participantes.",
        "A iniciativa fortalece a formação esportiva, incentiva a participação feminina, valoriza a inclusão de pessoas com deficiência por meio do parakaratê e contribui para a integração entre atletas, famílias, profissionais e comunidades.",
      ],
    },
    frentes: [
      "Iniciação esportiva", "Formação de atletas", "Karatê educacional", "Esporte de participação", "Desenvolvimento técnico",
      "Competições esportivas", "Paradesporto", "Inclusão social", "Promoção da saúde e do bem-estar",
    ],
    realizacao: [
      ["Realização", "Instituto João de Barro - IJB"],
      ["Parceria", "Governo de Mato Grosso, por meio da Secretaria de Estado de Cultura, Esporte e Lazer - SECEL/MT"],
      ["Apoio parlamentar", "Deputado Estadual Nininho"],
      ["Apoio técnico", "Federação de Karatê"],
    ],
    transparencia: [
      ["Instrumento jurídico", "Termo de Fomento"],
      ["SIGCON", "1865/2026"],
      ["Emenda parlamentar", "106/2026"],
      ["Valor global", "R$ 200.000,00"],
    ],
    documento: "do-mt-2026-08-14-pag-40.pdf",
    galeriaTexto:
      "Acompanhe os registros das aulas regulares, dos núcleos de atendimento, das competições estaduais e das experiências dos participantes do Karatê em Movimento.",
    capa: "karate.jpg",
    fotos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg"],
  },
  {
    slug: "festival-canta-rondonopolis",
    titulo: "Festival Canta Rondonópolis - Cultura Gospel",
    eixo: "cultura",
    rotulo: "Cultura | Arte e Economia Criativa",
    status: "realizado",
    periodoCurto: "Out. e nov. 2026",
    local: "Rondonópolis - MT",
    resumo:
      "Festival cultural dedicado à valorização da música gospel, à descoberta de talentos, à formação de público e ao fortalecimento da produção artística local, com programação gratuita e R$ 15 mil em premiação cultural.",
    tagsCartao: ["Cultura", "Música", "Arte", "Economia Criativa"],
    intro:
      "Uma iniciativa de valorização da música gospel, incentivo à produção artística e democratização do acesso à cultura, proporcionando visibilidade, reconhecimento e oportunidades para talentos locais.",
    tags: ["Cultura", "Música", "Arte", "Economia Criativa", "Cidadania", "Inclusão Social"],
    info: [
      ["Local", "Rondonópolis - Mato Grosso"],
      ["Público-alvo", "Cantores, duplas, artistas da música gospel e comunidade em geral"],
      ["Período", "Outubro e novembro de 2026"],
      ["Eixo", "Cultura, Arte e Economia Criativa"],
      ["Acesso", "Gratuito"],
    ],
    sobre: [
      "O Festival Canta Rondonópolis foi desenvolvido pelo Instituto João de Barro com o propósito de fortalecer a cultura gospel, incentivar a produção musical e ampliar as oportunidades de participação de artistas locais no cenário cultural mato-grossense.",
      "A iniciativa proporcionou aos participantes uma estrutura profissional de apresentações, avaliação artística, reconhecimento e premiação cultural, promovendo a integração entre artistas, comunidades, igrejas e diferentes segmentos da sociedade.",
      "Com inscrições gratuitas nas modalidades solo e dupla, o festival foi estruturado em etapas classificatórias, grande final e uma mostra cultural prevista na programação.",
      "As apresentações foram avaliadas por uma comissão de cinco jurados, considerando critérios estabelecidos no regulamento do festival.",
      "Além de valorizar novos talentos, o projeto contribuiu para a descentralização das atividades culturais, levando programação musical gratuita às comunidades de Rondonópolis.",
    ],
    destaques: [
      { n: "R$ 15 mil", l: "Em premiação cultural" },
      { n: "14", l: "Finalistas na etapa final" },
      { n: "05", l: "Jurados" },
      { n: "20", l: "Troféus previstos" },
    ],
    numeros: [
      "02 etapas classificatórias.",
      "01 grande final e 01 apresentação cultural.",
      "05 colocações premiadas.",
      "02 modalidades de participação: solo e dupla.",
      "Inscrições e acesso do público gratuitos.",
    ],
    secoes: [
      {
        tipo: "linha",
        titulo: "Etapas do festival",
        itens: [
          { quando: "30 de outubro de 2026", titulo: "1ª Etapa Classificatória", onde: "Parque Residencial Universitário, Rondonópolis" },
          { quando: "06 de novembro de 2026", titulo: "2ª Etapa Classificatória", onde: "Feira do Conjunto São José, Rondonópolis" },
          { quando: "16 de novembro de 2026", titulo: "Grande Final", onde: "Feira do Conjunto São José, Rondonópolis" },
          { quando: "17 de novembro de 2026", titulo: "Apresentação Cultural", onde: "Feira do Conjunto São José, Rondonópolis" },
        ],
      },
      {
        tipo: "premiacao",
        titulo: "Resultado e premiação cultural",
        itens: [
          { pos: "1º lugar", nome: "Marcos Martins", valor: "R$ 5.000,00" },
          { pos: "2º lugar", nome: "Mikael Santos", valor: "R$ 4.000,00" },
          { pos: "3º lugar", nome: "Sandy Mariany", valor: "R$ 3.000,00" },
          { pos: "4º lugar", nome: "Letícia Carvalho", valor: "R$ 2.000,00" },
          { pos: "5º lugar", nome: "Gideana Gomes", valor: "R$ 1.000,00" },
        ],
        total: "R$ 15.000,00",
      },
    ],
    impacto: {
      titulo: "Impacto cultural e social",
      paragrafos: [
        "O Festival Canta Rondonópolis contribuiu para a valorização da identidade cultural local, o reconhecimento de artistas independentes e o fortalecimento da música gospel como manifestação artística.",
        "A iniciativa incentivou a participação comunitária, a circulação cultural, a formação de público e a movimentação da cadeia produtiva da cultura, envolvendo profissionais da música, produção de eventos, comunicação e serviços técnicos.",
        "O acesso gratuito às apresentações ampliou as oportunidades de participação da população em atividades culturais.",
      ],
    },
    frentes: [
      "Valorização da música gospel", "Incentivo à produção artística", "Descoberta e reconhecimento de talentos",
      "Democratização do acesso à cultura", "Economia criativa", "Integração comunitária", "Formação de público",
    ],
    realizacao: [
      ["Realização", "Instituto João de Barro - IJB"],
      ["Parceria", "Governo de Mato Grosso, por meio da Secretaria de Estado de Cultura, Esporte e Lazer - SECEL/MT"],
      ["Apoio parlamentar", "Deputado Estadual Sebastião Rezende"],
    ],
    transparencia: [
      ["Termo de Fomento", "1156/2026"],
      ["Valor global", "R$ 300.000,00"],
    ],
    documento: "do-mt-2026-08-14-pag-40.pdf",
    galeriaTexto:
      "Confira os registros das apresentações, etapas classificatórias, finalistas, premiação e momentos que marcaram o Festival Canta Rondonópolis.",
    capa: "projetos/festival-canta-rondonopolis/capa.jpg",
    fotos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg"],
  },
  {
    slug: "copa-craques-do-amanha",
    titulo: "1ª Copa Craques do Amanhã",
    eixo: "esporte",
    rotulo: "Esporte | Lazer e Bem-Estar",
    status: "realizado",
    periodoCurto: "Out. 2026",
    local: "Rondonópolis - MT",
    resumo:
      "Competição de futebol de base que reuniu cerca de mil jovens atletas em três dias de programação esportiva, incentivando a formação, a integração e a valorização de novos talentos.",
    tagsCartao: ["Futebol", "Esporte Educacional", "Infância", "Lazer"],
    intro:
      "Uma iniciativa de valorização do futebol de base que promove oportunidades para crianças e adolescentes desenvolverem suas habilidades, vivenciarem o espírito esportivo e fortalecerem valores fundamentais para a formação cidadã.",
    tags: ["Esporte", "Futebol", "Infância", "Educação", "Inclusão Social", "Lazer"],
    info: [
      ["Local", "CT União Esporte Clube - Rondonópolis, Mato Grosso"],
      ["Público-alvo", "Crianças, adolescentes, atletas de futebol de base, equipes esportivas e comunidade"],
      ["Período", "10 a 12 de outubro de 2026"],
      ["Eixo", "Esporte, Lazer, Saúde e Bem-Estar"],
    ],
    sobre: [
      "A 1ª Copa Craques do Amanhã foi desenvolvida com o objetivo de fortalecer o futebol de base em Mato Grosso, incentivando a participação esportiva de crianças e adolescentes em diferentes categorias e modalidades.",
      "Realizada durante três dias, em Rondonópolis, a competição reuniu cerca de mil jovens atletas, proporcionando experiências de integração, aprendizado, convivência e desenvolvimento esportivo.",
      "A programação contemplou competições de futebol de campo e futebol society, respeitando as diferentes faixas etárias e promovendo oportunidades de participação desde os primeiros anos de iniciação esportiva.",
      "Mais do que uma competição, a Copa Craques do Amanhã representou um espaço de valorização da infância, da juventude, do trabalho em equipe e da participação das famílias na formação esportiva dos atletas.",
    ],
    destaques: [
      { n: "≈ 1.000", l: "Jovens atletas participantes" },
      { n: "03", l: "Dias de programação" },
      { n: "09", l: "Categorias etárias" },
      { n: "7.000+", l: "Presenças estimadas" },
    ],
    numeros: [
      "02 modalidades de futebol.",
      "Até 1.200 crianças e adolescentes previstos no planejamento.",
      "96 partidas previstas no plano de trabalho.",
      "Mais de 7.000 presenças estimadas ao longo da programação, incluindo atletas, familiares e espectadores.",
    ],
    secoes: [
      {
        tipo: "definicoes",
        titulo: "Categorias esportivas",
        itens: [
          { termo: "Futebol de campo", texto: "Sub-11, Sub-12, Sub-13, Sub-14 e Sub-15." },
          { termo: "Futebol society", texto: "Atletas nascidos em 2016, 2017, 2018 e 2019." },
        ],
      },
    ],
    impacto: {
      titulo: "Impacto esportivo e social",
      paragrafos: [
        "A Copa Craques do Amanhã contribuiu para o fortalecimento das atividades de futebol de base, incentivando a prática esportiva, a convivência coletiva e a descoberta de novos talentos.",
        "A iniciativa proporcionou oportunidades de desenvolvimento físico, social e emocional, estimulando valores como disciplina, respeito, responsabilidade, cooperação e espírito esportivo.",
        "A participação de familiares, equipes técnicas e comunidades fortaleceu a integração social e a valorização do esporte como instrumento de educação e desenvolvimento humano.",
      ],
    },
    frentes: [
      "Futebol de base", "Iniciação esportiva", "Desenvolvimento de atletas", "Esporte educacional",
      "Integração familiar e comunitária", "Incentivo à prática esportiva", "Formação cidadã",
    ],
    realizacao: [
      ["Realização", "Instituto João de Barro - IJB"],
      ["Parceria", "Prefeitura de Rondonópolis"],
    ],
    transparencia: [
      ["Termo de Colaboração", "507/2026"],
      ["Órgão parceiro", "Prefeitura de Rondonópolis"],
    ],
    documento: "diorondon-2026-09-01-craques-do-amanha.pdf",
    galeriaTexto:
      "Confira os registros das partidas, equipes participantes, premiações e momentos de integração da 1ª Copa Craques do Amanhã.",
    capa: "projetos/copa-craques-do-amanha/capa.jpg",
    fotos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg"],
  },
  {
    slug: "cinema-dia-das-criancas",
    titulo: "Cinema - Dia das Crianças",
    eixo: "social",
    rotulo: "Desenvolvimento Social | Cultura e Lazer",
    status: "realizado",
    periodoCurto: "Out. 2026",
    local: "Mato Grosso",
    resumo:
      "Ação de integração social e acesso à cultura que proporcionou a 140 participantes uma experiência gratuita de cinema, com ingresso, pipoca e refrigerante.",
    tagsCartao: ["Cultura", "Infância", "Lazer", "Inclusão Social"],
    intro:
      "Uma experiência de cultura, lazer e integração social que proporcionou momentos especiais de convivência e entretenimento em comemoração ao Dia das Crianças.",
    tags: ["Cultura", "Cinema", "Infância", "Lazer", "Inclusão Social", "Cidadania"],
    info: [
      ["Público-alvo", "Crianças e participantes das iniciativas sociais e esportivas"],
      ["Data", "10 de outubro de 2026"],
      ["Eixo", "Desenvolvimento Social, Cidadania e Direitos Humanos"],
      ["Acesso", "Gratuito"],
    ],
    sobre: [
      "Em comemoração ao Dia das Crianças, o Instituto João de Barro desenvolveu uma iniciativa voltada à democratização do acesso à cultura e ao lazer, proporcionando a 140 participantes uma experiência gratuita de cinema.",
      "A ação contemplou ingresso, pipoca e refrigerante, promovendo momentos de entretenimento, convivência e integração entre os participantes.",
      "A iniciativa reforça o compromisso do Instituto com o desenvolvimento integral da infância, reconhecendo o acesso à cultura, à diversão e ao lazer como elementos importantes para a formação e o bem-estar das crianças.",
    ],
    numerosTitulo: "A ação em números",
    destaques: [
      { n: "140", l: "Participantes atendidos" },
      { n: "140", l: "Ingressos disponibilizados" },
      { n: "140", l: "Combos de pipoca e refrigerante" },
      { n: "100%", l: "Acesso gratuito" },
    ],
    numeros: [],
    secoes: [],
    impacto: {
      titulo: "Impacto social",
      paragrafos: [
        "A atividade ampliou as oportunidades de acesso ao cinema e às experiências culturais, promovendo a socialização e o fortalecimento dos vínculos entre os participantes.",
        "Por meio de uma ação de lazer, o Instituto João de Barro valorizou a infância, a convivência comunitária e o direito à participação em atividades culturais e recreativas.",
      ],
    },
    frentes: ["Acesso à cultura", "Direito ao lazer", "Valorização da infância", "Inclusão social", "Convivência comunitária"],
    realizacao: [["Realização", "Instituto João de Barro - IJB"]],
    transparencia: [],
    galeriaTexto: "Confira os registros dessa experiência de cultura, alegria e integração.",
    capa: "projetos/cinema-dia-das-criancas/capa.jpg",
    fotos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg"],
  },
  {
    slug: "asas-da-conexao",
    titulo: "Asas da Conexão - Impacto Feminino",
    eixo: "mulheres",
    rotulo: "Empreendedorismo Feminino | Autonomia e Geração de Renda",
    status: "realizado",
    periodoCurto: "Ago. 2026",
    local: "Cuiabá - MT",
    resumo:
      "Iniciativa de empreendedorismo feminino que reuniu mais de 60 mulheres em uma programação voltada à autonomia econômica, à capacitação, à troca de experiências e ao fortalecimento de redes de apoio.",
    tagsCartao: ["Empreendedorismo", "Mulheres", "Autonomia", "Geração de Renda"],
    intro:
      "Uma iniciativa dedicada ao fortalecimento do protagonismo feminino, da autonomia econômica e das redes de conexão entre mulheres, promovendo conhecimento, empreendedorismo e oportunidades de desenvolvimento.",
    tags: ["Mulheres", "Empreendedorismo", "Autonomia Financeira", "Capacitação", "Cidadania", "Geração de Renda"],
    info: [
      ["Local", "Cuiabá - Mato Grosso"],
      ["Público-alvo", "Mulheres empreendedoras e mulheres interessadas em desenvolver sua autonomia pessoal, profissional e financeira"],
      ["Data", "01 de agosto de 2026"],
      ["Eixo", "Empreendedorismo Feminino, Autonomia e Geração de Renda"],
    ],
    sobre: [
      "O Asas da Conexão - Impacto Feminino foi desenvolvido em parceria com o Instituto Rede Mulher Empreendedora - IRME, com o objetivo de fortalecer o protagonismo feminino e ampliar o acesso ao conhecimento, à capacitação e às oportunidades de desenvolvimento econômico e social.",
      "A iniciativa reuniu mais de 60 mulheres em uma programação de aprendizado, diálogo, troca de experiências e construção de conexões profissionais.",
      "O encontro abordou temas relacionados ao empreendedorismo, à autonomia financeira, à saúde da mulher e ao enfrentamento à violência, criando um ambiente de acolhimento, informação e fortalecimento coletivo.",
      "A programação também incentivou a divulgação dos negócios das participantes, a troca de contatos profissionais e a formação de redes de apoio e colaboração entre mulheres.",
    ],
    destaques: [
      { n: "60+", l: "Mulheres diretamente atendidas" },
      { n: "03", l: "Falas temáticas" },
      { n: "04", l: "Pessoas na condução" },
      { n: "01", l: "Encontro de formação e conexão" },
    ],
    numeros: ["01 dinâmica de integração."],
    secoes: [
      {
        tipo: "definicoes",
        titulo: "Temáticas abordadas",
        itens: [
          { termo: "Empreendedorismo feminino", texto: "Desenvolvimento de competências empreendedoras, fortalecimento de negócios e identificação de oportunidades." },
          { termo: "Autonomia econômica e financeira", texto: "Incentivo à independência financeira, à organização profissional e à geração de renda." },
          { termo: "Direitos e enfrentamento à violência", texto: "Conscientização sobre os direitos das mulheres e a importância das redes de proteção e apoio." },
          { termo: "Saúde e bem-estar", texto: "Valorização do autocuidado, da saúde integral e da qualidade de vida das mulheres." },
          { termo: "Conexões e redes de apoio", texto: "Integração entre mulheres, troca de experiências, divulgação de negócios e fortalecimento de relações profissionais." },
        ],
      },
    ],
    impacto: {
      titulo: "Impacto social e econômico",
      paragrafos: [
        "A iniciativa contribuiu para ampliar o acesso das mulheres à informação, ao conhecimento e às conexões profissionais, fortalecendo oportunidades de desenvolvimento pessoal e econômico.",
        "O projeto reconhece o empreendedorismo feminino como uma ferramenta de autonomia, inclusão produtiva e transformação social, incentivando a participação das mulheres na economia e na sociedade.",
      ],
    },
    frentes: [
      "Empreendedorismo feminino", "Inclusão produtiva", "Autonomia financeira", "Geração de renda",
      "Liderança feminina", "Direitos das mulheres", "Desenvolvimento profissional", "Fortalecimento de redes de apoio",
    ],
    realizacao: [
      ["Realização", "Instituto João de Barro - IJB"],
      ["Parceria", "Instituto Rede Mulher Empreendedora - IRME"],
    ],
    transparencia: [["Vínculo", "Iniciativa vinculada ao Termo de Fomento Federal nº 985277/2025, firmado entre o IRME e o MEMP"]],
    documento: "termo-parceria-irme-impacto-feminino.pdf",
    galeriaTexto: "Conheça as mulheres, experiências e conexões que fizeram parte dessa iniciativa.",
    capa: "projetos/asas-da-conexao/capa.jpg",
    fotos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg"],
  },
  {
    slug: "torneio-xas-criancas",
    titulo: "Torneio Xás Crianças Sub-13",
    eixo: "esporte",
    rotulo: "Esporte | Desenvolvimento Social",
    status: "realizado",
    periodoCurto: "Jun. 2026",
    local: "Cuiabá - MT",
    resumo:
      "Iniciativa de esporte educacional que reuniu 12 equipes comunitárias, aproximadamente 240 beneficiários diretos e uma programação de jogos e atividades de integração esportiva.",
    tagsCartao: ["Futebol", "Infância", "Cidadania", "Esporte Educacional"],
    intro:
      "Uma iniciativa de incentivo ao futebol de base, à valorização das equipes comunitárias e ao desenvolvimento de crianças e adolescentes por meio do esporte.",
    tags: ["Futebol", "Infância", "Esporte Educacional", "Inclusão Social", "Cidadania", "Lazer"],
    info: [
      ["Local", "Bairro Araés - Cuiabá, Mato Grosso"],
      ["Público-alvo", "Atletas da categoria Sub-13, equipes esportivas comunitárias e suas comissões técnicas"],
      ["Período", "Junho de 2026"],
      ["Eixo", "Esporte, Lazer, Saúde e Bem-Estar"],
    ],
    sobre: [
      "O Torneio Xás Crianças Sub-13 foi desenvolvido pelo Instituto João de Barro com o objetivo de promover o acesso ao esporte, fortalecer o futebol de base e incentivar a participação de crianças e adolescentes em atividades esportivas organizadas.",
      "Realizado em Cuiabá, o projeto reuniu 12 equipes comunitárias, proporcionando oportunidades de integração, desenvolvimento técnico, convivência e valorização dos jovens atletas.",
      "A programação foi distribuída em seis datas, contemplando 16 partidas oficiais e um festival de integração.",
      "O projeto também contemplou a distribuição de kits esportivos, contribuindo para a estruturação das equipes participantes e proporcionando melhores condições para a prática esportiva.",
    ],
    destaques: [
      { n: "12", l: "Equipes comunitárias" },
      { n: "≈ 240", l: "Beneficiários diretos" },
      { n: "240", l: "Kits esportivos" },
      { n: "16", l: "Partidas oficiais" },
    ],
    numeros: ["06 datas de programação.", "01 festival de integração.", "Alcance total estimado de 1.240 pessoas."],
    secoes: [],
    impacto: {
      titulo: "Impacto esportivo e social",
      paragrafos: [
        "O Torneio Xás Crianças contribuiu para a valorização do esporte comunitário, oferecendo oportunidades de participação e desenvolvimento aos jovens atletas.",
        "A iniciativa incentivou a convivência, o trabalho em equipe, o respeito às regras e o fortalecimento dos vínculos entre crianças, famílias e comunidades.",
        "O projeto também valorizou o trabalho desenvolvido pelas equipes de futebol de base, reconhecendo sua importância para a formação esportiva e cidadã.",
      ],
    },
    frentes: [
      "Futebol de base", "Iniciação esportiva", "Valorização das equipes comunitárias", "Formação cidadã",
      "Integração social", "Incentivo ao esporte", "Fortalecimento dos vínculos comunitários",
    ],
    realizacao: [["Realização", "Instituto João de Barro - IJB"]],
    transparencia: [["Termo de Fomento", "1172/2026"]],
    documento: "do-mt-2026-06-03-xas-criancas.pdf",
    galeriaTexto:
      "Confira as equipes participantes, registros das partidas, entrega de materiais esportivos e momentos de integração do Torneio Xás Crianças.",
    capa: "projetos/torneio-xas-criancas/capa.jpg",
    fotos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg"],
  },
  {
    slug: "copa-master",
    titulo: "XI Copa Mato-grossense de Futebol Master",
    eixo: "esporte",
    rotulo: "Esporte | Lazer e Qualidade de Vida",
    status: "realizado",
    periodoCurto: "Ago. e set. 2025",
    local: "Rondonópolis - MT",
    resumo:
      "Competição esportiva que reuniu 96 atletas, quatro equipes e sete partidas, valorizando a prática esportiva, a integração social e a qualidade de vida.",
    tagsCartao: ["Futebol", "Esporte", "Lazer", "Bem-Estar"],
    intro:
      "Uma iniciativa de valorização do futebol Master, incentivando a continuidade da prática esportiva, a integração entre atletas e a promoção da saúde e da qualidade de vida.",
    tags: ["Futebol", "Esporte", "Lazer", "Saúde", "Bem-Estar", "Integração Social"],
    info: [
      ["Local", "Rondonópolis - Mato Grosso"],
      ["Público-alvo", "Atletas da categoria Master, equipes esportivas, familiares e comunidade"],
      ["Período", "16 de agosto a 06 de setembro de 2025"],
      ["Eixo", "Esporte, Lazer, Saúde e Bem-Estar"],
    ],
    sobre: [
      "A XI Copa Mato-grossense de Futebol Master foi desenvolvida com o objetivo de incentivar a prática esportiva entre atletas da categoria Master, promovendo a integração social, a convivência comunitária e a valorização da trajetória esportiva dos participantes.",
      "A competição reuniu quatro equipes e 96 atletas, com uma programação de sete partidas distribuídas em quatro datas.",
      "A iniciativa reconhece a importância da continuidade das atividades esportivas ao longo da vida, incentivando hábitos saudáveis, a manutenção dos vínculos sociais e a participação em atividades coletivas.",
      "A programação gratuita também proporcionou oportunidades de lazer e entretenimento para familiares, torcedores e comunidade.",
    ],
    destaques: [
      { n: "96", l: "Atletas diretamente atendidos" },
      { n: "04", l: "Equipes participantes" },
      { n: "07", l: "Partidas realizadas" },
      { n: "04", l: "Datas de programação" },
    ],
    numeros: ["01 competição de futebol Master.", "Programação gratuita."],
    secoes: [],
    impacto: {
      titulo: "Impacto esportivo e social",
      paragrafos: [
        "A Copa Master contribuiu para o fortalecimento do futebol, a valorização dos atletas e o incentivo à prática esportiva como instrumento de promoção da saúde e da qualidade de vida.",
        "A competição proporcionou um ambiente de convivência, integração e participação comunitária, reforçando a importância do esporte em diferentes etapas da vida.",
      ],
    },
    frentes: ["Futebol Master", "Esporte de participação", "Promoção da saúde", "Qualidade de vida", "Lazer", "Integração social", "Convivência comunitária"],
    realizacao: [
      ["Realização", "Instituto João de Barro - IJB"],
      ["Parceria", "Governo de Mato Grosso, por meio da Secretaria de Estado de Cultura, Esporte e Lazer - SECEL/MT"],
    ],
    transparencia: [
      ["Termo de Fomento", "1983/2025"],
      ["Valor global", "R$ 150.000,00"],
    ],
    documento: "do-mt-2025-08-19-copa-master.pdf",
    galeriaTexto:
      "Confira os registros dos jogos, equipes participantes e momentos de integração da XI Copa Mato-grossense de Futebol Master.",
    capa: "projetos/copa-master/capa.jpg",
    fotos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg"],
  },
];

export const projetoPorSlug = (slug: string) => projetos.find((p) => p.slug === slug);
export const statusRotulo: Record<Status, string> = { execucao: "Em execução", realizado: "Realizado" };

// Junta o conteúdo original de um projeto com as edições do painel e deixa os caminhos de imagem absolutos.
export function aplicarEdicao(p: Projeto, e?: Partial<Projeto>): Projeto {
  const m: Projeto = { ...p, ...e, slug: p.slug, eixo: p.eixo };
  const capa = m.capa ? (m.capa.startsWith("/") ? m.capa : `/img/${m.capa}`) : undefined;
  const fotos = m.fotos.map((f) => (f.startsWith("/") ? f : `/img/projetos/${p.slug}/${f}`));
  return { ...m, capa: capa || undefined, fotos };
}

// Edições feitas no painel (D1), misturadas ao conteúdo acima na hora de gerar o site. Se o painel não responder, vale o conteúdo do código.
// Caminhos de imagem saem sempre absolutos (/img/... ou /midia/...).
export async function carregarProjetos(): Promise<Projeto[]> {
  let edicoes: Record<string, Partial<Projeto> & { ativo?: boolean; removido?: boolean }> = {};
  try {
    const r = await fetch("https://institutojoaodebarro.org.br/api/projetos", { signal: AbortSignal.timeout(8000), cache: "no-store" });
    const dados: unknown = r.ok && (r.headers.get("content-type") ?? "").includes("json") ? await r.json() : null;
    if (dados && typeof dados === "object" && !Array.isArray(dados)) edicoes = dados as Record<string, Partial<Projeto>>;
  } catch {}
  return projetos.filter((p) => edicoes[p.slug]?.ativo !== false && !edicoes[p.slug]?.removido).map((p) => aplicarEdicao(p, edicoes[p.slug]));
}

export const projetoDaLista = (lista: Projeto[], slug: string) => lista.find((p) => p.slug === slug);
