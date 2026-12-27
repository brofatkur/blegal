import { FileCheck, MessageSquare, ShieldCheck } from "lucide-react";

export function Workflow({ lang = "id" }: { lang?: "id" | "en" }) {
  const steps =
    lang === "en"
      ? [
          {
            icon: MessageSquare,
            title: "1. Free Consultation",
            description:
              "Discuss your business needs with our expert team. We will recommend the most suitable business entity.",
          },
          {
            icon: FileCheck,
            title: "2. Send Digital Data",
            description:
              "Simply send a photo of your ID card, tax ID, and other supporting data via WhatsApp or Email. No need to visit the office.",
          },
          {
            icon: ShieldCheck,
            title: "3. Documents Ready",
            description:
              "We process your legality to completion. Physical documents will be sent securely to your address.",
          },
        ]
      : [
          {
            icon: MessageSquare,
            title: "1. Konsultasi Gratis",
            description:
              "Diskusikan kebutuhan bisnis Anda dengan tim ahli kami. Kami akan merekomendasikan badan usaha yang paling tepat.",
          },
          {
            icon: FileCheck,
            title: "2. Kirim Data Digital",
            description:
              "Cukup kirimkan foto KTP, NPWP, dan data pendukung lainnya via WhatsApp atau Email. Tanpa perlu datang ke kantor.",
          },
          {
            icon: ShieldCheck,
            title: "3. Dokumen Jadi",
            description:
              "Kami proses legalitas Anda hingga tuntas. Dokumen fisik akan dikirimkan ke alamat Anda dengan aman.",
          },
        ];

  return (
    <section className="section-pad bg-brand-brown-deep text-white">
      <div className="container-page">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-brand-gold md:text-4xl">
            {lang === "en" ? "3 Step Process" : "3 Langkah Proses"}
          </h2>
          <p className="text-brand-cream/75">
            {lang === "en"
              ? "We guide you through every step of the business entity setup process according to regulations."
              : "Kami mendampingi Anda di setiap tahap proses pendirian badan usaha sesuai ketentuan yang berlaku."}
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article key={step.title} className="card-3d-dark p-6 text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-brand-gold/40 bg-brand-gold/10">
                  <Icon className="h-8 w-8 text-brand-gold" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-white">{step.title}</h3>
                <p className="leading-relaxed text-brand-cream/75">{step.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
