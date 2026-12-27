import { Check } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import {
  formatRupiah,
  homepagePackages,
  otherServicePrices,
  prices,
} from "@/config/prices";
import { site } from "@/config/site";

export function PricingTable({ lang = "id" }: { lang?: "id" | "en" }) {
  const isEn = lang === "en";
  const packages = homepagePackages();
  const others = otherServicePrices();

  return (
    <section id="pricing" className="section-pad bg-[#fffdf8]">
      <div className="container-page">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            {isEn ? "Best Legal Investment" : "Investasi Legalitas Terbaik"}
          </h2>
          <p className="mb-6 text-brand-muted">
            {isEn
              ? "Transparent pricing, no hidden fees. All packages include government fees and notary services."
              : "Harga transparan, tanpa biaya tersembunyi. Semua paket sudah termasuk biaya PNBP pemerintah dan jasa notaris."}
          </p>
          {prices.promo.enabled && (
            <p className="inline-block rounded-2xl border border-brand-gold/30 bg-brand-gold/10 px-5 py-3 text-sm font-semibold text-brand-brown">
              <span className="font-bold text-brand-brown">{isEn ? prices.promo.labelEn : prices.promo.label}</span>
              {" — "}
              {isEn ? prices.promo.textEn : prices.promo.text}
            </p>
          )}
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
          {packages.map((item) => {
            const features = isEn ? item.featuresEn : item.features;
            return (
              <article
                key={item.id}
                className={`card-3d relative flex flex-col p-6 md:p-8 ${item.featured ? "ring-2 ring-brand-gold lg:-translate-y-2" : ""}`}
              >
                {item.badge && (
                  <p className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gold px-4 py-1 text-xs font-bold uppercase tracking-wider text-brand-brown">
                    {isEn ? item.badgeEn : item.badge}
                  </p>
                )}
                <h3 className="mb-2 text-xl font-bold">{isEn ? item.nameEn : item.name}</h3>
                <p className="mb-4 text-sm text-brand-muted">{isEn ? item.descriptionEn : item.description}</p>
                {item.originalAmount && (
                  <p className="text-sm text-brand-muted line-through">Rp {formatRupiah(item.originalAmount)}</p>
                )}
                <p className="mb-6 font-serif text-3xl font-bold text-brand-brown">
                  <span className="mr-1 text-sm font-sans font-medium text-brand-muted">Rp</span>
                  {formatRupiah(item.amount)}
                </p>
                <ul className="mb-8 flex-1 space-y-3">
                  {features?.map((feature) => {
                    const isBonus = feature.toLowerCase().includes("bonus");
                    return (
                      <li
                        key={feature}
                        className={`flex items-start gap-3 text-sm ${isBonus ? "rounded-xl bg-brand-gold/15 p-2 font-semibold text-brand-brown" : "text-brand-muted"}`}
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold-deep" />
                        <span>{feature}</span>
                      </li>
                    );
                  })}
                </ul>
                <WhatsAppButton
                  fullWidth
                  message={isEn ? item.whatsappMessageEn : item.whatsappMessage}
                />
              </article>
            );
          })}
        </div>

        <div className="mt-12">
          <h3 className="mb-4 text-center text-sm font-medium text-brand-muted">
            {isEn ? "Other Services:" : "Layanan Lainnya:"}
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {others.map((item) => (
              <a
                key={item.id}
                href={`https://wa.me/${site.phoneE164}?text=${encodeURIComponent(isEn ? item.whatsappMessageEn : item.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="card-3d inline-flex min-h-11 items-center px-4 py-2 text-sm font-medium text-brand-brown"
              >
                {isEn ? item.nameEn : item.name}: Rp {formatRupiah(item.amount)}
              </a>
            ))}
            <a
              href={prices.virtualOffice.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card-3d inline-flex min-h-11 items-center px-4 py-2 text-sm font-medium text-brand-brown"
            >
              {isEn ? prices.virtualOffice.nameEn : prices.virtualOffice.name}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
