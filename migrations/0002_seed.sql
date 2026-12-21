INSERT INTO noticias (
  id, slug, data, titulo, resumo, paragrafos, capa_arquivo, capa_legenda, fotos,
  publicada, criada_em, atualizada_em
) VALUES (
  'mato-grosso-por-todas',
  'mato-grosso-por-todas',
  '2026-11-09',
  'Instituto João de Barro participa da mobilização pelo fim da violência contra a mulher em Mato Grosso',
  'Marciele Oliveira, presidente do Instituto, representou a entidade na reunião de alinhamento da campanha Mato Grosso por Todas, em Cuiabá.',
  json_array(
    'A presidente do Instituto João de Barro (IJB), Marciele de Oliveira, participou, em 9 de novembro, da reunião de preparação da campanha 21 Dias de Ativismo pelo Fim da Violência contra a Mulher, no Palácio Paiaguás, em Cuiabá. No encontro, representantes do poder público, de conselhos e de organizações da sociedade civil discutiram a participação das instituições nas ações previstas para o estado.',
    'Com o tema Mato Grosso por Todas, a campanha busca ajudar as mulheres a reconhecer situações de violência, conhecer os canais de denúncia e saber onde buscar atendimento. A programação estadual, de 20 de novembro a 10 de dezembro, previu 144 ações em 33 municípios, incluindo rodas de conversa, palestras, atividades culturais e capacitações.',
    'Em nome do Instituto, Marciele agradeceu a Gisela Simona, ao Governo de Mato Grosso e às instituições, conselhos e organizações parceiras pelo convite para integrar a mobilização. O IJB se soma à campanha na defesa do direito de toda mulher a viver sem violência.'
  ),
  '/img/noticias/mato-grosso-por-todas/01.jpg',
  'Marciele Oliveira, presidente do Instituto João de Barro, com participantes da reunião de alinhamento da campanha Mato Grosso por Todas, no Palácio Paiaguás, em Cuiabá.',
  json_array('/img/noticias/mato-grosso-por-todas/02.jpg', '/img/noticias/mato-grosso-por-todas/03.jpg'),
  1, '2026-11-09T00:00:00.000Z', '2026-11-09T00:00:00.000Z'
) ON CONFLICT (slug) DO NOTHING;
