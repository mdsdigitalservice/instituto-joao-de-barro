CREATE TABLE noticias (
  id TEXT PRIMARY KEY NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  data TEXT NOT NULL,
  titulo TEXT NOT NULL,
  resumo TEXT NOT NULL,
  paragrafos TEXT NOT NULL CHECK (json_valid(paragrafos)),
  capa_arquivo TEXT NOT NULL,
  capa_legenda TEXT NOT NULL,
  fotos TEXT NOT NULL CHECK (json_valid(fotos)),
  publicada INTEGER NOT NULL CHECK (publicada IN (0, 1)),
  criada_em TEXT NOT NULL,
  atualizada_em TEXT NOT NULL
) STRICT;

CREATE INDEX noticias_ordem ON noticias (data DESC, criada_em DESC, id DESC);
CREATE INDEX noticias_publicadas_ordem ON noticias (data DESC, criada_em DESC, id DESC) WHERE publicada = 1;

-- Mantém cada solicitação por 24 h para aplicar os limites mesmo após o uso do link.
CREATE TABLE links_magicos (
  token_hash TEXT PRIMARY KEY NOT NULL,
  solicitado_em INTEGER NOT NULL,
  expira_em INTEGER NOT NULL,
  usado INTEGER NOT NULL DEFAULT 0 CHECK (usado IN (0, 1))
) STRICT;

CREATE INDEX links_magicos_solicitado_em ON links_magicos (solicitado_em);
