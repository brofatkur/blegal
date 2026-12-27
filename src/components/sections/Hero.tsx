import { Link } from "react-router-dom";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { site } from "@/config/site";

export function Hero({ lang = "id" }: { lang?: "id" | "en" }) {
  const t = {
    badge: lang === "en" ? "Trusted Legal Partner #1 in Bali" : "Partner Legalitas Terpercaya #1 di Bali",
    titleLine1: lang === "en" ? "Business Legality" : "Legalitas Bisnis",
    titleLine2: lang === "en" ? "Professional" : "Profesional",
    titleLine3: lang === "en" ? "Focus on Business!" : "Fokus Bisnis!",
    desc:
      lang === "en"
        ? "Set up your PT, CV, Foundation, and business licenses safely and professionally with B-Legal. We handle the paperwork, you focus on growing your business."
        : "Urus pendirian PT, CV, Yayasan, dan perizinan bisnis Anda dengan aman dan profesional bersama B-Legal. Kami urus dokumennya, Anda fokus kembangkan bisnisnya.",
    btnServices: lang === "en" ? "View Services" : "Lihat Layanan",
    proofNum: lang === "en" ? "1,000+ Entrepreneurs" : "1,000+ Pengusaha",
    proofText: lang === "en" ? "Have trusted us with their legality" : "Telah mempercayakan legalitasnya",
    successText: lang === "en" ? "Successful Businesses" : "Bisnis Sukses",
    certifiedText: lang === "en" ? "Certified Consultant" : "Konsultan Tersertifikasi",
    expYear: lang === "en" ? "+10 Years" : "+10 Tahun",
    expText: lang === "en" ? "EXPERIENCE" : "PENGALAMAN",
  };

  return (
    <section id="home" className="relative overflow-hidden bg-brand-brown-deep py-14 text-white lg:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-brand-gold/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl" />
      </div>

      <div className="container-page relative z-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-gold/30 bg-brand-gold/15 px-4 py-2 text-sm font-medium text-brand-gold">
            <span className="h-2 w-2 rounded-full bg-brand-gold" />
            {t.badge}
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            {t.titleLine1}
            <br />
            <span className="text-brand-gold">{t.titleLine2}</span>, <span className="text-brand-gold">{t.titleLine3}</span>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-brand-cream/85 sm:text-lg">{t.desc}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton message={lang === "en" ? site.defaultWhatsappMessageEn : site.defaultWhatsappMessage} />
            <Link to={lang === "en" ? "/en#services" : "/#services"} className="btn-ghost">
              {t.btnServices}
            </Link>
          </div>
          <p className="text-sm">
            <span className="font-bold text-white">{t.proofNum}</span>
            <span className="mt-1 block text-brand-cream/70">{t.proofText}</span>
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-x-8 bottom-0 top-8 rounded-t-full bg-brand-gold/15 blur-2xl" />
          <img
            src="/images/hero-konsultan.webp"
            alt={lang === "en" ? "B-Legal legal consultant" : "Konsultan legal B-Legal"}
            width={480}
            height={640}
            className="relative z-10 w-full rounded-[1.6rem] border border-white/10 object-cover shadow-[0_24px_50px_rgba(0,0,0,0.35)]"
            fetchPriority="high"
          />
          <div className="card-3d absolute left-0 top-1/4 z-20 hidden px-4 py-3 sm:block md:-left-8">
            <p className="font-serif text-2xl font-bold text-brand-brown">+1,000</p>
            <p className="text-xs font-medium text-brand-muted">{t.successText}</p>
          </div>
          <div className="card-3d absolute right-0 top-8 z-20 hidden px-4 py-2 sm:block md:-right-6">
            <p className="text-sm font-bold text-brand-brown">{t.certifiedText}</p>
          </div>
          <div className="card-3d absolute bottom-8 right-2 z-20 px-4 py-3 text-center">
            <p className="font-serif text-lg font-bold leading-none text-brand-brown">{t.expYear}</p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-brand-muted">{t.expText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
