import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/800.css";
import "./globals.css";
import { Cabecalho } from "@/components/Cabecalho";
import { Rodape, RodapeBase } from "@/components/Rodape";
import { BotaoWhatsapp } from "@/components/BotaoWhatsapp";
import { LeitorPdf } from "@/components/LeitorPdf";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://institutojoaodebarro.org.br"),
  title: { default: `${site.nome} | ${site.slogan}`, template: `%s | ${site.nome}` },
  description: site.descricao,
  // Versão em construção (/site): fora do Google até o lançamento.
  robots: { index: false, follow: false },
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
  openGraph: {
    title: site.nome,
    description: site.descricao,
    images: [{ url: "/img/og-ijb.jpg", width: 1200, height: 1200 }],
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#1d1c17", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="pular" href="#conteudo">Pular para o conteúdo</a>
        <Cabecalho />
        <div className="trilho-zap">
          <main id="conteudo">{children}</main>
          <Rodape />
          <BotaoWhatsapp />
        </div>
        <RodapeBase />
        <LeitorPdf />
      </body>
    </html>
  );
}
