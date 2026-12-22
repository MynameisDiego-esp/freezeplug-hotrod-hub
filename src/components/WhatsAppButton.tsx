import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/config/site";

const WhatsAppButton = () => {
  const url = whatsappUrl();
  // Sin número configurado en src/config/site.ts no mostramos un botón roto.
  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-6 md:bottom-6 z-50 rounded-full w-16 h-16 shadow-2xl hover:scale-110 transition-transform bg-[#25D366] text-white flex items-center justify-center"
      aria-label="Escríbenos por WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
};

export default WhatsAppButton;
