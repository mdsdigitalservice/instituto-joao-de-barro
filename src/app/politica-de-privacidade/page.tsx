import type { Metadata } from "next";
import { CabecaPagina } from "@/components/CabecaPagina";
import { site, whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como o Instituto João de Barro trata dados pessoais, de acordo com a Lei Geral de Proteção de Dados (LGPD).",
};

export default function PoliticaDePrivacidade() {
  return (
    <>
      <CabecaPagina
        eyebrow="LGPD"
        titulo={<>Política de <em>Privacidade</em></>}
        texto="Como tratamos dados pessoais, de acordo com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018)."
      />
      <section className="sec">
        <div className="wrap">
          <div className="prosa politica">
          <p>Última atualização: 8 de dezembro de 2026.</p>

          <h2>1. Quem é o responsável pelos dados</h2>
          <p>
            {site.razaoSocial}, associação privada sem fins lucrativos, inscrita no CNPJ nº {site.cnpj}, com sede na {site.endereco}, {site.enderecoCidade}. O Instituto é o controlador dos dados pessoais tratados por meio deste site.
          </p>

          <h2>2. Quais dados são tratados</h2>
          <ul>
            <li><strong>Dados de navegação:</strong> endereço IP, data e hora do acesso, página solicitada e tipo de navegador, registrados pelo serviço de hospedagem para entregar o site e protegê-lo contra abusos.</li>
            <li><strong>Dados que você envia:</strong> nome, telefone e o conteúdo da mensagem, quando você entra em contato por WhatsApp, telefone ou redes sociais.</li>
            <li><strong>Imagens:</strong> fotografias de participantes de projetos e eventos, publicadas para divulgar e prestar contas das ações.</li>
          </ul>
          <p>O site não tem cadastro, formulário de coleta de dados, loja ou área de login.</p>

          <h2>3. Para que usamos e com qual base legal</h2>
          <ul>
            <li>Manter o site no ar e seguro: legítimo interesse (art. 7º, IX).</li>
            <li>Responder a mensagens e tratar propostas de parceria, patrocínio ou voluntariado: consentimento ou procedimentos preliminares a um contrato, a pedido de quem escreve (art. 7º, I e V).</li>
            <li>Prestar contas de parcerias e cumprir deveres de transparência: cumprimento de obrigação legal ou regulatória (art. 7º, II).</li>
            <li>Divulgar imagens de pessoas: consentimento (art. 7º, I).</li>
          </ul>

          <h2>4. Crianças e adolescentes</h2>
          <p>
            O tratamento de dados de crianças e adolescentes, inclusive imagens, é feito no melhor interesse deles (art. 14), com o consentimento de um dos pais ou do responsável legal no caso de crianças. O responsável pode pedir a retirada de uma imagem a qualquer momento pelos canais do item 8.
          </p>

          <h2>5. Cookies e armazenamento no navegador</h2>
          <p>
            O site não usa cookies de publicidade, de análise de audiência ou de rastreamento. Ao tocar em “Aceitar” no aviso, guardamos essa escolha no armazenamento do próprio navegador, para que o aviso não apareça de novo. O serviço de hospedagem pode usar recursos técnicos estritamente necessários à segurança. Você pode apagar esses dados nas configurações do navegador.
          </p>

          <h2>6. Com quem os dados são compartilhados</h2>
          <p>
            Não vendemos dados pessoais. Eles podem ser tratados por fornecedores necessários à operação, como a Cloudflare (hospedagem e segurança do site), e a Meta, quando você usa WhatsApp, Instagram ou Facebook. Alguns deles processam dados fora do Brasil, observadas as regras de transferência internacional da LGPD. Também podemos fornecer informações a órgãos públicos quando a lei ou a prestação de contas exigir. Os links para sites de terceiros seguem as políticas deles.
          </p>

          <h2>7. Por quanto tempo guardamos e como protegemos</h2>
          <p>
            Os dados são mantidos pelo tempo necessário para as finalidades acima e para cumprir prazos legais e de prestação de contas; depois, são eliminados ou anonimizados. O site usa conexão criptografada (HTTPS) e o acesso às informações é restrito a quem precisa delas.
          </p>

          <h2>8. Seus direitos e como pedir</h2>
          <p>Conforme o art. 18 da LGPD, você pode solicitar:</p>
          <ul>
            <li>confirmação de que tratamos seus dados e acesso a eles;</li>
            <li>correção de dados incompletos, inexatos ou desatualizados;</li>
            <li>anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desacordo com a lei;</li>
            <li>portabilidade e informação sobre com quem os dados foram compartilhados;</li>
            <li>eliminação dos dados tratados com consentimento e revogação desse consentimento;</li>
            <li>informação sobre a possibilidade de não consentir e oposição a um tratamento irregular.</li>
          </ul>
          <p>
            Envie o pedido pelo WhatsApp <a href={whatsappLink("Olá! Tenho um pedido sobre meus dados pessoais (LGPD).")} target="_blank" rel="noopener">{site.telefone}</a>
            {site.email && <>, pelo e-mail <a href={`mailto:${site.email}`}>{site.email}</a></>} ou por correspondência para o endereço do item 1. Podemos pedir informações para confirmar sua identidade. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD), em <a href="https://www.gov.br/anpd" target="_blank" rel="noopener">gov.br/anpd</a>.
          </p>

          <h2>9. Alterações</h2>
          <p>Esta política pode ser atualizada. A versão em vigor é sempre a publicada nesta página.</p>
          </div>
        </div>
      </section>
    </>
  );
}
