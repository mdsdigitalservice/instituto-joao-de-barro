/// <reference types="@cloudflare/workers-types" />

export type Ambiente = Omit<Env, "EMAIL"> & {
  EMAIL?: Env["EMAIL"];
  SESSION_SECRET?: string;
  ORIGEM_LOCAL?: string;
};
