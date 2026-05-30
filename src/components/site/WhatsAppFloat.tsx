import { MessageCircle } from "lucide-react";
import { contactLinks } from "@/data/contactLinks";

// Botão flutuante de WhatsApp — sempre acessível em todas as seções
export function WhatsAppFloat() {
  return (
    <a
      href={contactLinks.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com Wolfz no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-white px-5 py-3.5 font-semibold text-[#05070b] shadow-glow transition-transform duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">Chamar no WhatsApp</span>
    </a>
  );
}
