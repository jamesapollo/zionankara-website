import { whatsappOrderHref, type WhatsAppOrder } from "@/lib/contact";
import { WhatsAppIcon } from "./whatsapp-icon";

/** "Order on WhatsApp" from the product design: opens a chat with the order pre-filled. Hidden without a number. */
export function WhatsAppOrderButton({ whatsapp, order }: { whatsapp: string | null; order: WhatsAppOrder }) {
  const href = whatsappOrderHref(whatsapp, order);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-14 items-center justify-center gap-3 border border-[#25D366] text-[13px] font-normal uppercase tracking-[0.2em] text-[#128C7E] transition-colors duration-200 hover:bg-[#25D366] hover:text-white"
    >
      <WhatsAppIcon className="fill-[#25D366] transition-colors duration-200 group-hover:fill-white" />
      Order on WhatsApp
    </a>
  );
}
