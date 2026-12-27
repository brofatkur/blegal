import { Building, MapPin } from "lucide-react";
import { prices } from "@/config/prices";
import { site } from "@/config/site";

export function BofficePromo({ lang = "id" }: { lang?: "id" | "en" }) {
  const isEn = lang === "en";

  return (
    <section className="section-pad bg-brand-brown-deep text-white">
      <div className="container-page">
        <div className="card-3d-dark grid items-center gap-8 p-6 md:grid-cols-2 md:p-10">
          <div className="space-y-5 text-center md:text-left">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-gold/25 bg-brand-gold/15 px-3 py-1 text-xs font-medium text-brand-gold">
              <Building className="h-3 w-3" />
              {isEn ? "Official Partner" : "Partner Resmi"}
            </p>
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              {isEn ? "Need a Prestigious Business Address in Bali?" : "Butuh Alamat Bisnis Prestisius di Bali?"}
            </h2>
            <p className="text-brand-cream/80">
              {isEn
                ? "Complete your business legality with a Virtual Office & Private Office in a strategic location. Complete facilities, affordable prices."
                : "Lengkapi legalitas bisnis Anda dengan Virtual Office & Private Office di lokasi strategis. Fasilitas lengkap, harga terjangkau."}
            </p>
            <ul className="inline-block space-y-2 text-left text-sm text-brand-cream/80">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand-gold" />
                {isEn ? "Strategic Location in Kuta & Denpasar" : "Lokasi Strategis di Kuta & Denpasar"}
              </li>
              <li className="flex items-center gap-2">
                <Building className="h-4 w-4 text-brand-gold" />
                {isEn ? "Meeting Room & Receptionist Facilities" : "Fasilitas Meeting Room & Resepsionis"}
              </li>
              <li className="rounded-xl border border-brand-gold/30 bg-brand-gold/15 px-3 py-2 font-medium text-brand-gold">
                {isEn ? "50% discount exclusively for B-Legal clients!" : "Diskon 50% khusus untuk klien B-Legal!"}
              </li>
            </ul>
            <div>
              <a
                href={site.related.boffice}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                {isEn ? "View Office Packages" : "Lihat Paket Office"}
              </a>
            </div>
          </div>
          <a
            href={site.related.boffice}
            target="_blank"
            rel="noopener noreferrer"
            className="relative block overflow-hidden rounded-2xl border border-white/10"
          >
            <img
              src="/images/boffice-office.webp"
              alt={isEn ? "BOffice virtual office in Bali" : "Virtual office BOffice di Bali"}
              width={960}
              height={549}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <p className="font-serif text-xl font-bold text-brand-gold">Boffice Bali</p>
              <p className="text-sm text-white">
                {isEn ? prices.virtualOffice.startingLabelEn : `Virtual Office ${prices.virtualOffice.startingLabel}`}
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
