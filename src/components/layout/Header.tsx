import { Globe, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { SHOW_ARTICLES } from "@/config/features";
import { site } from "@/config/site";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isEn = location.pathname === "/en" || location.pathname.startsWith("/en/");

  const navItems = isEn
    ? [
        { name: "Services", href: "/en#services" },
        { name: "Pricing", href: "/en#pricing" },
        { name: "FAQ", href: "/en#faq" },
        { name: "Check RDTR", href: "/cek-kbli-terbaru" },
        { name: "Check KBLI", href: "/cek-kbli" },
        { name: "Check Company Name", href: "/cek-nama-pt" },
        { name: "PMA (Foreign Co.)", href: "/pma" },
        ...(SHOW_ARTICLES ? [{ name: "Articles", href: "/artikel/", external: true }] : []),
      ]
    : [
        { name: "Layanan", href: "/#services" },
        { name: "Harga", href: "/#pricing" },
        { name: "FAQ", href: "/#faq" },
        ...(SHOW_ARTICLES ? [{ name: "Artikel", href: "/artikel/", external: true }] : []),
        { name: "Cek RDTR", href: "/cek-kbli-terbaru" },
        { name: "Cek KBLI", href: "/cek-kbli" },
        { name: "Cek Nama PT", href: "/cek-nama-pt" },
        { name: "PMA (Asing)", href: "/pma" },
      ];

  const toggleLanguage = () => {
    navigate(isEn ? "/" : "/en");
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-brand-gold/20 bg-brand-brown-deep/95 text-white shadow-[0_10px_24px_rgba(20,10,8,0.18)] backdrop-blur">
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-brand-gold focus:px-3 focus:py-2 focus:text-brand-brown"
      >
        {isEn ? "Skip to content" : "Lewati ke konten"}
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-3 md:h-[4.5rem]">
        <Link to={isEn ? "/en" : "/"} className="flex min-h-11 items-center" aria-label={site.name}>
          <img
            src="/images/logo-on-dark.png"
            alt="B-Legal"
            width={160}
            height={51}
            className="h-10 w-auto object-contain md:h-11"
          />
        </Link>

        <nav className="hidden items-center gap-4 xl:flex" aria-label={isEn ? "Main" : "Utama"}>
          {navItems.map((item) =>
            "external" in item && item.external ? (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-brand-cream/80 transition-colors hover:text-brand-gold"
              >
                {item.name}
              </a>
            ) : (
              <Link
                key={item.name}
                to={item.href}
                className="text-sm font-medium text-brand-cream/80 transition-colors hover:text-brand-gold"
              >
                {item.name}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-2 text-sm font-medium text-brand-cream/85 hover:text-brand-gold"
            aria-label={isEn ? "Switch to Indonesian" : "Ganti ke bahasa Inggris"}
          >
            <Globe className="h-4 w-4" />
            <span>{isEn ? "EN" : "ID"}</span>
          </button>
          <div className="hidden sm:block">
            <WhatsAppButton
              message={isEn ? site.defaultWhatsappMessageEn : site.defaultWhatsappMessage}
            />
          </div>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-brand-cream xl:hidden"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            aria-label={isOpen ? (isEn ? "Close menu" : "Tutup menu") : isEn ? "Open menu" : "Buka menu"}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div id="mobile-nav" className="border-t border-white/10 bg-brand-brown-deep px-4 py-4 xl:hidden">
          <nav className="flex flex-col gap-1" aria-label={isEn ? "Mobile" : "Menu seluler"}>
            {navItems.map((item) =>
              "external" in item && item.external ? (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-brand-cream hover:bg-white/5"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-brand-cream hover:bg-white/5"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ),
            )}
            <div className="pt-3 sm:hidden">
              <WhatsAppButton
                fullWidth
                message={isEn ? site.defaultWhatsappMessageEn : site.defaultWhatsappMessage}
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
