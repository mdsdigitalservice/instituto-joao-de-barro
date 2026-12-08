import type { NextConfig } from "next";

// Site publicado como arquivos estáticos em institutojoaodebarro.org.br
// (o build vai para a pasta em-breve, servida pela Cloudflare).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
