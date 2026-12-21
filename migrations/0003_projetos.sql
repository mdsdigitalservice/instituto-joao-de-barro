-- Edições feitas no painel sobre os projetos do site. Só guarda os campos alterados; o que não está aqui vem do código.
CREATE TABLE projetos_edicoes (
  slug TEXT PRIMARY KEY NOT NULL,
  dados TEXT NOT NULL CHECK (json_valid(dados)),
  atualizada_em TEXT NOT NULL
) STRICT;
