import type { NextConfig } from "next";

// Site completo publicado como arquivos estáticos em institutojoaodebarro.org.br/site
// (o build vai para em-breve/site, servido pela Cloudflare junto com a página principal).
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/site",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
