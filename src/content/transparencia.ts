// Transparência: documentos oficiais e parcerias (arquivos servidos na raiz do domínio, em /documentos).
// Fonte das parcerias: extratos publicados nos Diários Oficiais e instrumentos assinados.

export type Documento = { titulo: string; categoria: string; data: string; arquivo: string; paginas: number; descricao: string };

export type Parceria = {
  area: string; titulo: string; orgao: string; valor: string | null; inicio: string; fim: string | null;
  status?: string | null; vigencia?: string | null; resumo: string; instrumento: string; referencia?: string | null;
  partesRotulo: string; partes: string; objeto: string; dados: [string, string][]; nota?: string | null;
  arquivo: string; documento: string; baixar: string;
};

export const DOCS = "/documentos";

export type DocumentoSite = { id: string; titulo: string; categoria: string; data: string; descricao: string; paginas: number; pdf: string; capa: string };

const brData = (d: string) => d.split("-").reverse().join("/");

// Documentos do painel (D1). Se a API não responder na hora de gerar o site, vale a lista do código.
export async function carregarDocumentos(): Promise<DocumentoSite[]> {
  try {
    const r = await fetch("https://institutojoaodebarro.org.br/api/documentos", { signal: AbortSignal.timeout(8000), cache: "no-store" });
    const dados: unknown = r.ok && (r.headers.get("content-type") ?? "").includes("json") ? await r.json() : null;
    if (Array.isArray(dados)) return dados.map((d) => ({ ...d, data: brData(d.data) }));
  } catch {}
  return documentos.map((d) => ({ id: d.arquivo, titulo: d.titulo, categoria: d.categoria, data: d.data, descricao: d.descricao, paginas: d.paginas, pdf: `${DOCS}/${d.arquivo}.pdf`, capa: `${DOCS}/capas/${d.arquivo}.jpg` }));
}

export const documentos: Documento[] = [
  {
    "titulo": "Comprovante de Inscrição no CNPJ",
    "categoria": "Cadastro",
    "data": "23/01/2026",
    "arquivo": "cartao-cnpj",
    "paginas": 1,
    "descricao": "Cartão CNPJ emitido pela Receita Federal. Associação privada sem fins lucrativos, aberta em 10/04/2013."
  },
  {
    "titulo": "Estatuto Social Consolidado",
    "categoria": "Constituição",
    "data": "21/10/2024",
    "arquivo": "estatuto-social-consolidado",
    "paginas": 9,
    "descricao": "Segunda Alteração Estatutária consolidada: denominação, sede, finalidades, órgãos de administração e regras de funcionamento do Instituto."
  },
  {
    "titulo": "Ata da Assembleia Geral Extraordinária",
    "categoria": "Constituição",
    "data": "21/10/2024",
    "arquivo": "ata-age-2024-alteracao-denominacao",
    "paginas": 31,
    "descricao": "Assembleia que alterou a denominação de Instituto Brasil Benefícios para Instituto João de Barro - IJB, com novos objetivos e endereço, registrada em cartório."
  },
  {
    "titulo": "Ata de Recomposição da Diretoria",
    "categoria": "Diretoria",
    "data": "30/12/2025",
    "arquivo": "ata-recomposicao-diretoria-2026",
    "paginas": 5,
    "descricao": "Eleição da Diretoria Executiva para o mandato até 31/05/2027. Registrada no 1º Serviço Notarial e Registral de Cuiabá em 04/03/2026."
  },
  {
    "titulo": "Termo de Posse da Diretoria",
    "categoria": "Diretoria",
    "data": "04/03/2026",
    "arquivo": "termo-de-posse-diretoria-2026",
    "paginas": 2,
    "descricao": "Posse da Presidente e da Diretoria eleitas, registrada no 1º Serviço Notarial e Registral de Cuiabá."
  }
];

export const parcerias: Parceria[] = [
  {
    "area": "Esporte",
    "titulo": "XI Copa Matogrossense de Futebol Master - 2025",
    "orgao": "SECEL/MT - FUNDED",
    "valor": "R$ 150.000,00",
    "inicio": "2025-08-15",
    "fim": "2025-12-20",
    "status": null,
    "vigencia": null,
    "resumo": "Parceria destinada à organização e realização da XI Copa Matogrossense de Futebol Master - 2025, em Rondonópolis/MT, promovendo a prática esportiva na categoria master e a participação comunitária por meio do futebol.",
    "instrumento": "Extrato do Termo de Fomento nº 1983-2025/SECEL",
    "referencia": "Processo SECEL-PRO-2025/06796",
    "partesRotulo": "Partes",
    "partes": "Secretaria de Estado de Cultura, Esporte e Lazer de Mato Grosso - SECEL/MT, CNPJ nº 58.240.555/0001-90, por meio do Fundo de Desenvolvimento Desportivo do Estado de Mato Grosso - FUNDED, CNPJ nº 01.755.662/0001-34, e Instituto João de Barro - IJB, CNPJ nº 17.984.579/0001-77.",
    "objeto": "Organização e realização da XI Copa Matogrossense de Futebol Master - 2025.",
    "dados": [
      [
        "Número do termo",
        "1983-2025/SECEL"
      ],
      [
        "Processo",
        "SECEL-PRO-2025/06796"
      ],
      [
        "Órgão parceiro",
        "SECEL/MT - FUNDED"
      ],
      [
        "Valor total",
        "R$ 150.000,00"
      ],
      [
        "Vigência publicada",
        "15/08/2025 a 20/12/2025"
      ],
      [
        "Origem do recurso",
        "Emenda Parlamentar nº 48, do deputado estadual Nininho"
      ],
      [
        "Empenho",
        "23601.0001.25.000520-4, de 29/07/2025"
      ],
      [
        "Fiscal indicado",
        "Eberton Neres Barros - matrícula 321406"
      ],
      [
        "Publicação",
        "Diário Oficial do Estado de Mato Grosso, 19/08/2025, página 85"
      ]
    ],
    "nota": null,
    "arquivo": "do-mt-2025-08-19-copa-master.pdf",
    "documento": "Publicação no Diário Oficial",
    "baixar": "Baixar publicação no Diário Oficial"
  },
  {
    "area": "Esporte",
    "titulo": "Torneio Xás Crianças Sub-13 Masculino",
    "orgao": "SECEL/MT - FUNDED",
    "valor": "R$ 286.419,32",
    "inicio": "2026-06-01",
    "fim": "2026-06-30",
    "status": null,
    "vigencia": null,
    "resumo": "Parceria destinada à realização de competição de futebol de campo para o público infantojuvenil, com participação de 12 equipes no Campo do Bairro Araés, em Cuiabá/MT, ampliando as oportunidades de participação no esporte de base.",
    "instrumento": "Extrato do Termo de Fomento nº 1172-2026/FUNDED",
    "referencia": "Processo SECEL-PRO-2026/02833",
    "partesRotulo": "Partes",
    "partes": "Secretaria de Estado de Cultura, Esporte e Lazer de Mato Grosso - SECEL/MT, CNPJ nº 58.240.555/0001-90, por meio do FUNDED, CNPJ nº 01.755.662/0001-34, e Instituto João de Barro - IJB, CNPJ nº 17.984.579/0001-77.",
    "objeto": "Realização do Torneio Xás Crianças Sub-13 Masculino, competição esportiva de futebol de campo voltada ao público infantojuvenil, com participação de 12 equipes, no Campo do Bairro Araés, em Cuiabá/MT.",
    "dados": [
      [
        "Número do termo",
        "1172-2026/FUNDED"
      ],
      [
        "Processo",
        "SECEL-PRO-2026/02833"
      ],
      [
        "Órgão parceiro",
        "SECEL/MT - FUNDED"
      ],
      [
        "Valor total",
        "R$ 286.419,32"
      ],
      [
        "Vigência publicada",
        "01/06/2026 a 30/06/2026"
      ],
      [
        "Origem do recurso",
        "Emenda Parlamentar nº 163/2026, do deputado estadual Max Russi"
      ],
      [
        "Empenho",
        "23601.0001.26.000405-0, de 05/05/2026"
      ],
      [
        "Gestora indicada",
        "Gabriela Rodrigues de Souza - matrícula 348091"
      ],
      [
        "Comissão de Monitoramento e Avaliação",
        "Portaria nº 32/2026/SECEL-MT"
      ],
      [
        "Publicação",
        "Diário Oficial do Estado de Mato Grosso, 03/06/2026, página 57"
      ]
    ],
    "nota": null,
    "arquivo": "do-mt-2026-06-03-xas-criancas.pdf",
    "documento": "Publicação no Diário Oficial",
    "baixar": "Baixar publicação no Diário Oficial"
  },
  {
    "area": "Esporte",
    "titulo": "Karatê em Movimento",
    "orgao": "SECEL/MT - FUNDED",
    "valor": "R$ 200.000,00",
    "inicio": "2026-08-13",
    "fim": "2027-08-09",
    "status": null,
    "vigencia": null,
    "resumo": "Projeto que reúne formação esportiva gratuita e realização de competições de karatê. Prevê 150 vagas ativas por mês para crianças e adolescentes de 7 a 17 anos, em Rondonópolis, durante 12 meses, além de etapas esportivas em Sinop, Cuiabá e Rondonópolis.",
    "instrumento": "Extrato do Termo de Fomento nº 1865-2026/FUNDED",
    "referencia": "Processo SECEL-PRO-2026/05014",
    "partesRotulo": "Partes",
    "partes": "Secretaria de Estado de Cultura, Esporte e Lazer de Mato Grosso - SECEL/MT, CNPJ nº 58.240.555/0001-90, por meio do FUNDED, CNPJ nº 01.755.662/0001-34, e Instituto João de Barro - IJB, CNPJ nº 17.984.579/0001-77.",
    "objeto": "Organização e execução do projeto Karatê em Movimento, estruturado em três eixos: oferta gratuita de aulas para crianças e adolescentes, com 150 vagas ativas mensais em três núcleos durante 12 meses; execução da 3ª Etapa Regional do Campeonato Estadual de Karatê 2026, em Sinop, e da Etapa Final Estadual, em Cuiabá; e execução da Copa Delta de Karatê 2026, em Rondonópolis.",
    "dados": [
      [
        "Número do termo",
        "1865-2026/FUNDED"
      ],
      [
        "Processo",
        "SECEL-PRO-2026/05014"
      ],
      [
        "Órgão parceiro",
        "SECEL/MT - FUNDED"
      ],
      [
        "Valor total",
        "R$ 200.000,00"
      ],
      [
        "Vigência publicada",
        "13/08/2026 a 09/08/2027"
      ],
      [
        "Origem do recurso",
        "Emenda Parlamentar nº 106/2026, do deputado estadual Ondanir Bortolini - Nininho"
      ],
      [
        "Empenho",
        "23601.0001.26.000721-1, de 08/07/2026"
      ],
      [
        "Gestor indicado",
        "Jediel Elienai Paes Farias - matrícula 362323"
      ],
      [
        "Comissão de Monitoramento e Avaliação",
        "Portaria nº 32/2026/SECEL-MT"
      ],
      [
        "Publicação",
        "Diário Oficial do Estado de Mato Grosso nº 29.295, 14/08/2026, página 40"
      ]
    ],
    "nota": null,
    "arquivo": "do-mt-2026-08-14-pag-40.pdf",
    "documento": "Publicação no Diário Oficial",
    "baixar": "Baixar publicação no Diário Oficial"
  },
  {
    "area": "Cultura",
    "titulo": "Festival de Cultura Gospel - Etapa Canta Rondonópolis",
    "orgao": "SECEL/MT",
    "valor": "R$ 300.000,00",
    "inicio": "2026-08-13",
    "fim": null,
    "status": "Prorrogação a publicar",
    "vigencia": null,
    "resumo": "Ação cultural gratuita voltada à valorização e circulação da música gospel em Rondonópolis/MT. O projeto contempla inscrições artísticas, duas etapas classificatórias, uma grande final e uma mostra cultural, com oportunidades de apresentação para artistas amadores nas modalidades solo e dupla.",
    "instrumento": "Extrato do Termo de Fomento nº 1156-2026/SECEL",
    "referencia": "Processo SECEL-PRO-2026/02822",
    "partesRotulo": "Partes",
    "partes": "Secretaria de Estado de Cultura, Esporte e Lazer de Mato Grosso - SECEL/MT, CNPJ nº 58.240.555/0001-90, e Instituto João de Barro - IJB, CNPJ nº 17.984.579/0001-77.",
    "objeto": "Execução direta do Festival de Cultura Gospel - Etapa Canta Rondonópolis, com disponibilização de até 120 inscrições gratuitas, habilitação de até 60 participações artísticas e atendimento direto estimado de 60 a 120 artistas amadores. A programação prevê duas classificatórias, seleção de 20 participações finalistas, uma grande final, entrega de 20 troféus, cinco premiações culturais no total de R$ 15.000,00 e uma Mostra Cultural dos Destaques. O extrato estabelece estimativas de até 6.000 presenças acumuladas nas quatro ações presenciais e alcance digital de até 20.000 pessoas.",
    "dados": [
      [
        "Número do termo",
        "1156-2026/SECEL"
      ],
      [
        "Processo",
        "SECEL-PRO-2026/02822"
      ],
      [
        "Órgão parceiro",
        "SECEL/MT"
      ],
      [
        "Valor total",
        "R$ 300.000,00"
      ],
      [
        "Vigência original publicada",
        "13/08/2026 a 30/09/2026"
      ],
      [
        "Origem do recurso",
        "Emenda Parlamentar nº 058/2026, do deputado estadual Sebastião Rezende"
      ],
      [
        "Empenho",
        "23101.0001.26.000381-6, de 05/05/2026"
      ],
      [
        "Gestora indicada",
        "Marielen dos Santos de Assis - matrícula 350487"
      ],
      [
        "Comissão de Monitoramento e Avaliação",
        "Portaria nº 26/2026/SECEL-MT"
      ],
      [
        "Publicação",
        "Diário Oficial do Estado de Mato Grosso nº 29.295, 14/08/2026, página 40"
      ]
    ],
    "nota": "A vigência foi prorrogada. A publicação da prorrogação será incluída aqui assim que disponível.",
    "arquivo": "do-mt-2026-08-14-pag-40.pdf",
    "documento": "Publicação no Diário Oficial",
    "baixar": "Baixar publicação no Diário Oficial"
  },
  {
    "area": "Esporte",
    "titulo": "1ª Copa Craques do Amanhã de Futebol de Base",
    "orgao": "Prefeitura de Rondonópolis",
    "valor": null,
    "inicio": "2026-09-01",
    "fim": null,
    "status": "Extrato do termo a publicar",
    "vigencia": null,
    "resumo": "Projeto destinado à ampliação do acesso gratuito de crianças ao futebol de base, contemplando as categorias Sub-07 a Sub-12. A publicação prevê até 1.200 beneficiários diretos, 48 participações de equipes e 96 partidas oficiais, incentivando a iniciação esportiva e a integração entre atletas, famílias e comunidade.",
    "instrumento": "Justificativa de inexigibilidade de chamamento público",
    "referencia": "DIORONDON-e nº 6.268, edição suplementar",
    "partesRotulo": "Entidades envolvidas",
    "partes": "Município de Rondonópolis, por intermédio da Secretaria Municipal de Educação, Cultura, Esporte e Lazer, e Instituto João de Barro - IJB, CNPJ nº 17.984.579/0001-77.",
    "objeto": "Execução do projeto 1ª Copa Craques do Amanhã de Futebol de Base, com acesso gratuito para equipes, atletas e público.",
    "dados": [
      [
        "Órgão parceiro",
        "Prefeitura de Rondonópolis - Secretaria Municipal de Educação, Cultura, Esporte e Lazer"
      ],
      [
        "Lei autorizativa",
        "Lei Municipal nº 15.002, de 27/08/2026"
      ],
      [
        "Publicação da lei",
        "DIORONDON-e nº 6.266, de 28/08/2026"
      ],
      [
        "Documento disponibilizado",
        "Justificativa de inexigibilidade de chamamento público"
      ],
      [
        "Publicação",
        "DIORONDON-e nº 6.268, edição suplementar de 01/09/2026, páginas 45 e 46"
      ]
    ],
    "nota": "Termo de Colaboração nº 507/2026 firmado com a Prefeitura de Rondonópolis. A publicação do extrato será incluída aqui assim que disponível.",
    "arquivo": "diorondon-2026-09-01-craques-do-amanha.pdf",
    "documento": "Publicação da justificativa no Diário Oficial",
    "baixar": "Baixar publicação da justificativa"
  },
  {
    "area": "Capacitação",
    "titulo": "Impacto Feminino - Programa de Aceleração de Organizações da Sociedade Civil",
    "orgao": "Instituto Rede Mulher Empreendedora - IRME",
    "valor": "R$ 8.310,33",
    "inicio": "2026-01-01",
    "fim": "2026-08-31",
    "status": null,
    "vigencia": "Até 31/08/2026",
    "resumo": "Parceria com o Instituto Rede Mulher Empreendedora - IRME para participação do Instituto João de Barro em uma jornada de capacitação, mentorias e execução de ação prática territorial. O programa promove o fortalecimento institucional de organizações lideradas por mulheres e o desenvolvimento de iniciativas de impacto comunitário.",
    "instrumento": "Termo de Parceria entre o IRME e o Instituto João de Barro",
    "referencia": null,
    "partesRotulo": "Partes",
    "partes": "Instituto Rede Mulher Empreendedora - IRME, CNPJ nº 29.305.842/0001-33, e Instituto João de Barro - IJB, CNPJ nº 17.984.579/0001-77.",
    "objeto": "Participação do Instituto João de Barro no projeto Impacto Feminino - Programa de Aceleração de Organizações da Sociedade Civil, compreendendo capacitações, mentorias técnicas e execução de ação prática em seu território.",
    "dados": [
      [
        "Instrumento do IJB",
        "Termo de Parceria com o IRME, sem numeração indicada no documento"
      ],
      [
        "Instrumento federal de referência",
        "Termo de Fomento nº 985277/2025, firmado entre o IRME e o Ministério do Empreendedorismo, da Microempresa e da Empresa de Pequeno Porte - MEMP"
      ],
      [
        "Seleção",
        "Edital de Chamamento Público nº 03/2026"
      ],
      [
        "Entidade parceira direta",
        "Instituto Rede Mulher Empreendedora - IRME"
      ],
      [
        "Repasse financeiro previsto",
        "R$ 8.310,33"
      ],
      [
        "Apoio material previsto",
        "Doação de um tablet"
      ],
      [
        "Prazo previsto no termo",
        "Até 31/08/2026"
      ],
      [
        "Documento disponibilizado",
        "Termo de Parceria"
      ]
    ],
    "nota": "O Termo de Fomento nº 985277/2025 é o instrumento federal do programa, celebrado entre o IRME e o MEMP. O Instituto João de Barro participa por meio do Termo de Parceria com o IRME.",
    "arquivo": "termo-parceria-irme-impacto-feminino.pdf",
    "documento": "Termo de Parceria",
    "baixar": "Baixar Termo de Parceria"
  }
];

export type ParceriaSite = Omit<Parceria, "arquivo" | "vigencia"> & { id: string; vigencia: string; pdf: string; capa: string };

// Parcerias do painel (D1). Se a API não responder na hora de gerar o site, vale a lista do código.
export async function carregarParcerias(): Promise<ParceriaSite[]> {
  try {
    const r = await fetch("https://institutojoaodebarro.org.br/api/parcerias", { signal: AbortSignal.timeout(8000), cache: "no-store" });
    const dados: unknown = r.ok && (r.headers.get("content-type") ?? "").includes("json") ? await r.json() : null;
    if (Array.isArray(dados)) return dados as ParceriaSite[];
  } catch {}
  return parcerias.map(({ arquivo, vigencia, ...x }) => ({
    ...x,
    id: arquivo,
    vigencia: vigencia ?? (x.fim ? `${brData(x.inicio)} a ${brData(x.fim)}` : x.titulo.includes("Canta") ? "Vigência original até 30/09/2026" : "Justificativa publicada em 01/09/2026"),
    pdf: `${DOCS}/parcerias/${arquivo}`,
    capa: `${DOCS}/parcerias/capas/${arquivo.replace(".pdf", ".jpg")}`,
  }));
}
