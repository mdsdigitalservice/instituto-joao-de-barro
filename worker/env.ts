/// <reference types="@cloudflare/workers-types" />

export type Ambiente = Omit<Env, "EMAIL"> & {
  EMAIL?: Env["EMAIL"];
  SESSION_SECRET?: string;
  ORIGEM_LOCAL?: string;
  DEPLOY_HOOK_URL?: string; // Deploy Hook do Workers Builds: refaz o site quando uma notícia muda
};
