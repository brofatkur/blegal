import { Globe, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { SHOW_ARTICLES } from "@/config/features";
import { site } from "@/config/site";

type NavItem = {
  name: string;
  href: string;
  external?: boolean;
};

function isActivePath(pathname: string, href: string) {
  const path = href.split("#")[0] || "/";
  if (path === "/" || path === "/en") return false;
  return pathname === path;
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isEn = location.pathname === "/en" || location.pathname.startsWith("/en/");

  const navItems: NavItem[] = isEn
    ? [
        { name: "Services", href: "/en#services" },
        { name: "Pricing", href: "/en#pricing" },
        { name: "FAQ", href: "/en#faq" },
        { name: "Check RDTR", href: "/cek-kbli-terbaru" },
        { name: "Check KBLI", href: "/cek-kbli" },
        { name: "Check Company Name", href: "/cek-nama-pt" },
        { name: "PMA", href: "/pma" },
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
        { name: "PMA", href: "/pma" },
      ];

  const toggleLanguage = () => {
    navigate(isEn ? "/" : "/en");
    setIsOpen(false);
  };

  const linkClass = (href: string, mobile = false) => {
    const active = isActivePath(location.pathname, href);
    return [
      "nav-link",
      mobile ? "nav-link-mobile" : "",
      active ? "is-active" : "",
    ]
      .filter(Boolean)
      .join(" ");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#e6dfd4] bg-white shadow-[0_8px_20px_rgba(62,39,35,0.06)]">
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-brand-gold focus:px-3 focus:py-2 focus:text-brand-brown"
      >
        {isEn ? "Skip to content" : "Lewati ke konten"}
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-3 md:h-[4.5rem]">
        <Link to={isEn ? "/en" : "/"} className="flex min-h-11 items-center" aria-label={site.name}>
          <img
            src="/images/logo.webp"
            alt="B-Legal"
            width={160}
            height={51}
            className="h-10 w-auto object-contain md:h-11"
          />
        </Link>

        <nav className="hidden items-center gap-4 xl:flex" aria-label={isEn ? "Main" : "Utama"}>
          {navItems.map((item) =>
            item.external ? (
              <a
                key={item.name}
                href={item.href}
                className={linkClass(item.href)}
                aria-current={isActivePath(location.pathname, item.href) ? "page" : undefined}
              >
                {item.name}
              </a>
            ) : (
              <Link
                key={item.name}
                to={item.href}
                className={linkClass(item.href)}
                aria-current={isActivePath(location.pathname, item.href) ? "page" : undefined}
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
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-2 text-sm font-medium text-brand-brown hover:text-brand-brown-deep"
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
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-brand-brown xl:hidden"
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
        <div id="mobile-nav" className="border-t border-[#e6dfd4] bg-white px-4 py-4 xl:hidden">
          <nav className="flex flex-col gap-1" aria-label={isEn ? "Mobile" : "Menu seluler"}>
            {navItems.map((item) =>
              item.external ? (
                <a
                  key={item.name}
                  href={item.href}
                  className={linkClass(item.href, true)}
                  aria-current={isActivePath(location.pathname, item.href) ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className={linkClass(item.href, true)}
                  aria-current={isActivePath(location.pathname, item.href) ? "page" : undefined}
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
