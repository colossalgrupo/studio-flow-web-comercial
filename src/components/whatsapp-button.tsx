import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale com a gente no WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-accent px-4 font-semibold text-accent-foreground shadow-lg shadow-foreground/20 transition-opacity hover:opacity-90 sm:right-6 sm:bottom-6 sm:px-5"
    >
      <MessageCircle className="h-6 w-6" aria-hidden />
      <span className="hidden text-sm sm:inline">Fale no WhatsApp</span>
    </a>
  );
}
