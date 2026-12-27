import { Briefcase, DollarSign, Home, MessageCircle } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { whatsappUrl } from "@/config/site";

export function BottomNav() {
  const location = useLocation();
  const isEn = location.pathname === "/en";
  const home = isEn ? "/en" : "/";

  const navItems = [
    { name: isEn ? "Home" : "Beranda", href: `${home}#home`, icon: Home },
    { name: isEn ? "Services" : "Layanan", href: `${home}#services`, icon: Briefcase },
    { name: isEn ? "Price" : "Harga", href: `${home}#pricing`, icon: DollarSign },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-brand-gold/20 bg-[#fffaf0]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      aria-label={isEn ? "Quick navigation" : "Navigasi cepat"}
    >
      <div className="flex h-16 items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              to={item.href}
              className="flex h-full w-full flex-col items-center justify-center text-brand-muted"
            >
              <Icon className="mb-1 h-5 w-5" />
              <span className="text-[11px] font-medium">{item.name}</span>
            </Link>
          );
        })}
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-full w-full flex-col items-center justify-center text-brand-muted"
        >
          <MessageCircle className="mb-1 h-5 w-5" />
          <span className="text-[11px] font-medium">Chat</span>
        </a>
      </div>
    </nav>
  );
}
