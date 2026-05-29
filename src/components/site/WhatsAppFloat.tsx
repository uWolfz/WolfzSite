import { MessageCircle } from "lucide-react";
import { contactLinks } from "@/data/contactLinks";

// Botão flutuante de WhatsApp — presente em todas as seções
export function WhatsAppFloat() {
  return (
    <a
      href={contactLinks.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Entre em contato pelo WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-gradient-accent px-4 py-3 font-semibold text-primary-foreground shadow-glow transition-transform duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">Entre em contato</span>
    </a>
  );
}