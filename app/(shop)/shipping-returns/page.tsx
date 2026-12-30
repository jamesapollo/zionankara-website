import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";

export const metadata: Metadata = {
  title: { absolute: "Shipping & Returns | Zionankara" },
  description:
    "Shipping times and our returns policy for Zionankara: tracked worldwide delivery, free returns within 14 days on unworn ready-to-wear pieces, and made-to-measure pieces as final sale.",
};

const eyebrow = "text-label font-normal uppercase tracking-[0.28em] text-accent";
const h2 = "font-display text-h2 font-normal text-balance";
const wrap = "mx-auto max-w-site px-(--za-gutter)";

const shippingZones = [
  ["Nairobi", "1–2 working days"],
  ["Rest of Kenya", "2–4 working days"],
  ["International", "5–10 working days, tracked"],
] as const;

const returnSteps = [
  ["01", "Get in touch", "Write to us through the contact page with your order reference and the piece(s) you would like to return."],
  ["02", "We confirm", "We will reply with return instructions and the address for your parcel."],
  ["03", "Send it back", "Pack the piece securely. It should be unworn, unwashed and in its original condition with tags attached."],
  ["04", "Refund or exchange", "Once your parcel arrives and is checked, we will process your refund or send your exchange."],
] as const;

export default function ShippingReturnsPage() {
  return (
    <>
      <section className={`${wrap} flex flex-col items-center gap-7 pt-[clamp(72px,9vw,140px)] pb-[clamp(48px,6vw,80px)] text-center`}>
        <span className={`flex items-center gap-3.5 ${eyebrow}`}>
          <span className="h-px w-10 bg-accent" />
          Shipping &amp; returns
          <span className="h-px w-10 bg-accent" />
        </span>
        <h1 className="max-w-[980px] font-display text-[clamp(48px,6.4vw,104px)] leading-[0.98] font-normal tracking-[-0.01em] text-balance">
          Made with care, <em className="text-accent">worn with ease</em>.
        </h1>
        <p className="max-w-[560px] text-[clamp(16px,1.3vw,18px)] leading-[1.8] text-copy">
          Everything you need to know about delivery, returns and exchanges at Zionankara — from our atelier in Nairobi
          to your door, wherever you are.
        </p>
      </section>

      <section className="bg-tint">
        <div className={`${wrap} grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-[clamp(48px,7vw,120px)] py-[clamp(64px,8vw,120px)]`}>
          <div className="flex flex-col gap-6">
            <span className={eyebrow}>Delivery</span>
            <h2 className={`${h2} leading-[1.04]`}>
              Shipping <em>worldwide</em>.
            </h2>
            <p className="max-w-[520px] text-body-lg leading-[1.8] text-copy">
              Orders are wrapped with care and dispatched from our Nairobi atelier within 1–2 working days. You will
              receive tracking details as soon as your parcel is on its way.
            </p>
            <dl className="mt-2 border-t border-line">
              {shippingZones.map(([zone, time]) => (
                <div key={zone} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line py-4">
                  <dt className="font-display text-[22px] font-medium">{zone}</dt>
                  <dd className="text-body text-copy">{time}</dd>
                </div>
              ))}
            </dl>
            <p className="max-w-[520px] text-body leading-[1.8] text-copy">
              International orders may be subject to local duties and taxes, which are set by your country and are not
              included at checkout.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <span className={eyebrow}>Returns</span>
            <h2 className={`${h2} leading-[1.04]`}>
              Free returns within <em>14 days</em>.
            </h2>
            <p className="max-w-[520px] text-body-lg leading-[1.8] text-copy">
              Ready-to-wear pieces may be returned within 14 days of delivery, free of charge, provided they are unworn
              and in their original condition.
            </p>
            <ul className="flex flex-col gap-3 border-t border-line pt-6 text-body leading-[1.7] text-copy">
              {[
                "Returned within 14 days of delivery.",
                "Unworn, unwashed and free of marks or alterations.",
                "Original tags, packaging and any included accessories present.",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="text-accent">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="max-w-[520px] text-body leading-[1.8] text-copy">
              For hygiene and fit reasons, made-to-measure pieces are final sale and cannot be returned or exchanged,
              unless they arrive faulty or differ from what was agreed.
            </p>
          </div>
        </div>
      </section>

      <section className={`${wrap} flex flex-col gap-14 py-[clamp(72px,9vw,140px)]`}>
        <div className="flex flex-col items-center gap-3.5 text-center">
          <span className={eyebrow}>If something isn&rsquo;t right</span>
          <h2 className={`${h2} leading-none`}>
            How to <em>return</em>
          </h2>
        </div>
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-[clamp(32px,4vw,56px)]">
          {returnSteps.map(([n, title, body]) => (
            <li key={n} className="flex flex-col gap-4 border-t border-ink pt-7">
              <span className="font-display text-xl italic text-accent">{n}</span>
              <h3 className="font-display text-[30px] leading-[1.1] font-medium">{title}</h3>
              <p className="leading-[1.8] text-copy">{body}</p>
            </li>
          ))}
        </ol>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-[clamp(32px,5vw,88px)] border-t border-line pt-10">
          <div className="flex flex-col gap-4">
            <h3 className="font-display text-[28px] leading-[1.1] font-medium">Refunds</h3>
            <p className="max-w-[520px] leading-[1.8] text-copy">
              Once your return is received and checked, refunds are issued to your original payment method within 5–10
              working days. Your bank may take a little longer to show the refund on your statement.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="font-display text-[28px] leading-[1.1] font-medium">Exchanges &amp; faulty items</h3>
            <p className="max-w-[520px] leading-[1.8] text-copy">
              Prefer a different size or print? Tell us when you write and we will arrange an exchange, subject to
              availability. If a piece arrives damaged or incorrect, contact us within 48 hours with your order
              reference and a photograph, and we will make it right.
            </p>
          </div>
        </div>
      </section>

      <section className={`${wrap} flex flex-col items-center gap-7 pb-[clamp(72px,9vw,140px)] text-center`}>
        <h2 className="max-w-[760px] font-display text-[clamp(40px,4.6vw,68px)] leading-[1.02] font-normal text-balance">
          Still have a <em className="text-accent">question</em>?
        </h2>
        <p className="max-w-[520px] text-body-lg leading-[1.8] text-copy">
          Our atelier is happy to help with sizing, delivery or a return — just send us a note.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <ButtonLink href="/contact">Contact the atelier</ButtonLink>
          <ButtonLink href="/collections" variant="secondary">
            Shop the collection
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
