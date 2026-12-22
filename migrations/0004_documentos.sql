-- Documentos oficiais da página Transparência, editados pelo painel.
CREATE TABLE documentos (
  id TEXT PRIMARY KEY NOT NULL,
  titulo TEXT NOT NULL,
  categoria TEXT NOT NULL,
  data TEXT NOT NULL,
  descricao TEXT NOT NULL,
  paginas INTEGER NOT NULL,
  pdf TEXT NOT NULL,
  capa TEXT NOT NULL DEFAULT '',
  ativo INTEGER NOT NULL DEFAULT 1,
  ordem INTEGER NOT NULL DEFAULT 0,
  atualizado_em TEXT NOT NULL
) STRICT;
INSERT INTO documentos (id, titulo, categoria, data, descricao, paginas, pdf, capa, ativo, ordem, atualizado_em) VALUES
('seed-cartao-cnpj', 'Comprovante de Inscrição no CNPJ', 'Cadastro', '2026-01-23', 'Cartão CNPJ emitido pela Receita Federal. Associação privada sem fins lucrativos, aberta em 10/04/2013.', 1, '/documentos/cartao-cnpj.pdf', '/documentos/capas/cartao-cnpj.jpg', 1, 1, '2026-12-22T00:00:00.000Z'),
('seed-estatuto-social-consolidado', 'Estatuto Social Consolidado', 'Constituição', '2024-10-21', 'Segunda Alteração Estatutária consolidada: denominação, sede, finalidades, órgãos de administração e regras de funcionamento do Instituto.', 9, '/documentos/estatuto-social-consolidado.pdf', '/documentos/capas/estatuto-social-consolidado.jpg', 1, 2, '2026-12-22T00:00:00.000Z'),
('seed-ata-age-2024-alteracao-denominacao', 'Ata da Assembleia Geral Extraordinária', 'Constituição', '2024-10-21', 'Assembleia que alterou a denominação de Instituto Brasil Benefícios para Instituto João de Barro - IJB, com novos objetivos e endereço, registrada em cartório.', 31, '/documentos/ata-age-2024-alteracao-denominacao.pdf', '/documentos/capas/ata-age-2024-alteracao-denominacao.jpg', 1, 3, '2026-12-22T00:00:00.000Z'),
('seed-ata-recomposicao-diretoria-2026', 'Ata de Recomposição da Diretoria', 'Diretoria', '2025-12-30', 'Eleição da Diretoria Executiva para o mandato até 31/05/2027. Registrada no 1º Serviço Notarial e Registral de Cuiabá em 04/03/2026.', 5, '/documentos/ata-recomposicao-diretoria-2026.pdf', '/documentos/capas/ata-recomposicao-diretoria-2026.jpg', 1, 4, '2026-12-22T00:00:00.000Z'),
('seed-termo-de-posse-diretoria-2026', 'Termo de Posse da Diretoria', 'Diretoria', '2026-03-04', 'Posse da Presidente e da Diretoria eleitas, registrada no 1º Serviço Notarial e Registral de Cuiabá.', 2, '/documentos/termo-de-posse-diretoria-2026.pdf', '/documentos/capas/termo-de-posse-diretoria-2026.jpg', 1, 5, '2026-12-22T00:00:00.000Z');
