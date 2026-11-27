import { whatsappLink } from "@/content/site";
import { WhatsApp } from "./Icones";

export function BotaoWhatsapp() {
  return (
    <a className="zap" href={whatsappLink()} target="_blank" rel="noopener" aria-label="Falar com o Instituto no WhatsApp">
      <WhatsApp />
    </a>
  );
}
