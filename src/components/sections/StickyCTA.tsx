import { site, whatsappUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppButton";

export function StickyCTA() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold text-brand-brown shadow-[0_10px_24px_rgba(168,132,28,0.35)] md:bottom-8 md:right-8"
      aria-label={`WhatsApp ${site.phoneDisplay}`}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
