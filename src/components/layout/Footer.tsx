import { Globe, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { SHOW_ARTICLES } from "@/config/features";
import { site, whatsappUrl } from "@/config/site";

export function Footer({ lang = "id" }: { lang?: "id" | "en" }) {
  const isEn = lang === "en";

  return (
    <footer className="bg-brand-brown-deep pb-40 pt-12 text-brand-cream md:pb-16">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <img
              src="/images/logo-on-dark.png"
              alt="B-Legal"
              width={180}
              height={57}
              className="mb-4 h-12 w-auto object-contain"
              loading="lazy"
            />
            <p className="mb-3 text-sm text-brand-cream/80">{site.legalName}</p>
            <p className="text-sm leading-relaxed text-brand-cream/75">
              {isEn
                ? "Trusted legal partner for business entity establishment and licensing. Professional, fast, and secure."
                : "Partner legal terpercaya untuk pendirian badan usaha dan perizinan bisnis Anda. Profesional, cepat, dan aman."}
            </p>
          </div>

          <div>
            <h2 className="mb-4 font-serif text-lg font-semibold text-brand-gold">
              {isEn ? "Contact Us" : "Hubungi Kami"}
            </h2>
            <ul className="space-y-3 text-sm text-brand-cream/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
                <span>{site.address.full}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-brand-gold" />
                <a href={whatsappUrl()} className="min-h-11 inline-flex items-center hover:text-white">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="h-5 w-5 shrink-0 text-brand-gold" />
                <a href={site.url} className="min-h-11 inline-flex items-center hover:text-white">
                  {site.domain}
                </a>
              </li>
            </ul>
            <div className="mt-5 space-y-2 text-sm">
              <p className="font-medium text-brand-gold">{isEn ? "Related services" : "Layanan terkait"}</p>
              <a
                href={site.related.finance}
                className="block min-h-11 py-2 text-brand-cream/80 hover:text-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                {isEn ? "Financial reports & tax — finance.blegal.co.id" : "Laporan keuangan & pajak — finance.blegal.co.id"}
              </a>
              <a
                href={site.related.boffice}
                className="block min-h-11 py-2 text-brand-cream/80 hover:text-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                {isEn ? "Virtual office — boffice.co.id" : "Virtual office — boffice.co.id"}
              </a>
            </div>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <Link to="/cek-nama-pt" className="text-brand-gold hover:underline">
                {isEn ? "Check company name" : "Cek Nama PT"}
              </Link>
              <Link to="/cek-kbli" className="text-brand-gold hover:underline">
                Cek KBLI
              </Link>
              <Link to="/cek-kbli-terbaru" className="text-brand-gold hover:underline">
                Cek RDTR
              </Link>
              <Link to="/pma" className="text-brand-gold hover:underline">
                PT PMA
              </Link>
              {SHOW_ARTICLES && (
                <a href="/artikel/" className="text-brand-gold hover:underline">
                  {isEn ? "Articles" : "Artikel"}
                </a>
              )}
            </div>
          </div>

          <div className="min-h-[220px] overflow-hidden rounded-2xl border border-white/10 shadow-lg">
            <iframe
              title={isEn ? "B-Legal office location" : "Lokasi Kantor B-Legal"}
              src={site.mapsEmbed}
              className="h-full min-h-[220px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-8 text-center text-xs text-brand-cream/60">
          &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
