import { Building2, CheckCircle2, FileText, Scale, Users } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { site } from "@/config/site";

export function ServiceGrid({ lang = "id" }: { lang?: "id" | "en" }) {
  const t = {
    title: lang === "en" ? "Comprehensive Legal Services" : "Layanan Legalitas Terlengkap",
    desc:
      lang === "en"
        ? "We provide end-to-legal business solutions. Focus on growing your business, let us handle the paperwork."
        : "Kami menyediakan solusi legalitas bisnis dari hulu ke hilir. Fokus kembangkan bisnis Anda, biarkan kami yang urus dokumennya.",
  };

  const services =
    lang === "en"
      ? [
          {
            title: "PT Establishment",
            description: "Legal entity with limited liability, personal asset protection, and high credibility.",
            icon: Building2,
            features: ["Ministry Approval (SK)", "Notary Deed", "NIB & Tax ID (NPWP)"],
          },
          {
            title: "CV Establishment",
            description: "Business entity solution for medium capital with efficient processing according to regulations.",
            icon: Users,
            features: ["Deed of Establishment", "Registered SK", "NIB & Tax ID (NPWP)"],
          },
          {
            title: "Foundation (Yayasan)",
            description: "Legal entity for social, religious, and humanitarian activities.",
            icon: Scale,
            features: ["Notary Deed", "Ministry Approval", "Operational License"],
          },
          {
            title: "Licenses (NIB & OSS)",
            description: "Process your Business Identification Number (NIB) and operational licenses via OSS RBA.",
            icon: FileText,
            features: ["NIB RBA", "Standard Certificate", "Location Permit"],
          },
        ]
      : [
          {
            title: "Pendirian PT",
            description: "Badan usaha berbadan hukum, perlindungan aset pribadi, dan kredibilitas tinggi.",
            icon: Building2,
            features: ["SK Kemenkumham", "Akta Notaris", "NIB & NPWP"],
          },
          {
            title: "Pendirian CV",
            description: "Solusi badan usaha untuk modal menengah dengan proses yang sesuai dengan regulasi dan ketentuan.",
            icon: Users,
            features: ["Akta Pendirian", "SK Terdaftar", "NIB & NPWP"],
          },
          {
            title: "Yayasan",
            description: "Badan hukum untuk kegiatan sosial, keagamaan, dan kemanusiaan.",
            icon: Scale,
            features: ["Akta Notaris", "SK Kemenkumham", "Izin Operasional"],
          },
          {
            title: "Perizinan (NIB & OSS)",
            description: "Urus Nomor Induk Berusaha (NIB) dan izin operasional via sistem OSS RBA.",
            icon: FileText,
            features: ["NIB RBA", "Sertifikat Standar", "Izin Lokasi"],
          },
        ];

  return (
    <section id="services" className="section-pad bg-brand-cream">
      <div className="container-page">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">{t.title}</h2>
          <p className="text-brand-muted">{t.desc}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="card-3d flex flex-col p-6">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gold/15">
                  <Icon className="h-6 w-6 text-brand-brown" />
                </div>
                <h3 className="mb-3 text-xl font-semibold">{service.title}</h3>
                <p className="mb-5 text-sm leading-relaxed text-brand-muted">{service.description}</p>
                <ul className="mb-6 space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-brand-muted">
                      <CheckCircle2 className="mr-2 h-4 w-4 text-brand-gold-deep" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <WhatsAppButton
                    fullWidth
                    message={
                      lang === "en"
                        ? `Hello B-Legal, I would like to consult about ${service.title}.`
                        : `Halo B-Legal, saya ingin konsultasi ${service.title}.`
                    }
                  />
                </div>
              </article>
            );
          })}
        </div>
        <p className="sr-only">{site.name}</p>
      </div>
    </section>
  );
}
