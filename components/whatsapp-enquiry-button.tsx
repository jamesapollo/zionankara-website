import { Suspense } from "react";
import { whatsappEnquiryHref } from "@/lib/contact";
import { getContactOrNull } from "@/lib/erp/header-data";
import { WhatsAppIcon } from "./whatsapp-icon";

async function LoadedButton() {
  const href = whatsappEnquiryHref((await getContactOrNull())?.whatsapp);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      title="Enquire on WhatsApp"
      className="fixed right-4 bottom-4 z-10 flex size-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_6px_20px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E] sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon size={28} className="fill-white" />
    </a>
  );
}

/** Floating "Enquire on WhatsApp" chat button; hidden when the store has no WhatsApp number. */
export function WhatsAppEnquiryButton() {
  return (
    <Suspense fallback={null}>
      <LoadedButton />
    </Suspense>
  );
}
