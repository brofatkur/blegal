import { Building, Check, Clock, FileText, Globe, MapPin, Shield } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { formatRupiah, getPackage } from "@/config/prices";

export function PmaPage() {
  const pma = getPackage("pma");

  return (
    <div className="bg-brand-cream">
      <Seo
        lang="en"
        path="/pma"
        title="Set Up PT PMA in Bali | Foreign Investment Company | B-Legal"
        description="Establish a PT PMA (Foreign Investment Company) in Bali with B-Legal. Transparent pricing, no hidden fees."
      />

      <section className="section-pad">
        <div className="container-page mx-auto max-w-3xl text-center">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-gold/25 bg-brand-gold/10 px-3 py-1 text-sm font-medium text-brand-brown">
            <Globe className="h-4 w-4" />
            Foreign Direct Investment (PT PMA)
          </p>
          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
            Start Your Business in Bali with <span className="italic">Full Ownership</span>
          </h1>
          <p className="mb-8 text-lg text-brand-muted">
            Establish a PT PMA (Foreign Investment Company) safely and legally. We handle the bureaucracy so you can
            focus on growing your business in Indonesia.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <WhatsAppButton message={pma?.whatsappMessageEn} />
            <p className="flex items-center gap-2 text-sm text-brand-muted">
              <Shield className="h-4 w-4 text-green-700" />
              100% Legal Compliance
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#fffdf8]" id="benefits">
        <div className="container-page">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Why Establish a PT PMA?</h2>
            <p className="text-brand-muted">The most secure and robust legal entity for foreigners doing business in Indonesia.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Globe,
                title: "Up to 100% Foreign Ownership",
                text: "Depending on your business classification (KBLI), you can own up to 100% of the company without needing a local nominee.",
              },
              {
                icon: FileText,
                title: "Sponsor Investor KITAS",
                text: "As a shareholder or director of a PT PMA, you are eligible for an Investor Residence Permit (KITAS) valid for up to 2 years.",
              },
              {
                icon: Building,
                title: "Acquire Properties Legally",
                text: "A PT PMA can legally hold property titles (Hak Guna Bangunan / Right to Build) under the company's name.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="card-3d p-6">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gold/15">
                    <Icon className="h-6 w-6 text-brand-brown" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold">{item.title}</h3>
                  <p className="text-brand-muted">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-brand-brown-deep text-white" id="requirements">
        <div className="container-page grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-bold text-brand-gold md:text-4xl">PT PMA Requirements</h2>
            <p className="mb-8 text-brand-cream/80">
              Before starting the incorporation process, make sure you meet the standard requirements set by the
              Indonesian Investment Board (BKPM).
            </p>
            <ol className="space-y-5">
              {[
                {
                  title: "Minimum Investment Plan",
                  text: "An investment plan of minimum IDR 10 Billion (approx. $650,000 USD) per business sector. *Paid-up capital requirement is IDR 10 Billion.",
                },
                {
                  title: "Minimum 2 Shareholders",
                  text: "Can be individuals or corporate entities. You will also need at least 1 Director and 1 Commissioner.",
                },
                {
                  title: "Registered Address",
                  text: "A commercial registered address in Indonesia. (We provide a Virtual Office solution if you don't have a physical office yet).",
                },
              ].map((item, index) => (
                <li key={item.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-gold/20 font-bold text-brand-gold">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="mb-1 text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-brand-cream/70">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="card-3d-dark p-6 md:p-8">
            <h3 className="mb-5 text-2xl font-bold text-white">Required Documents</h3>
            <ul className="space-y-3">
              {[
                "Color scan of valid Passports (min. 18 months validity)",
                "Statement letter of domicile",
                "If shareholder is a foreign company: Article of Association (in English/Indonesian)",
                "Proposed company name (min. 3 words)",
                "Details of business activities (KBLI)",
              ].map((doc) => (
                <li key={doc} className="flex items-start gap-3 text-brand-cream/80">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
                  {doc}
                </li>
              ))}
            </ul>
            <p className="mb-4 mt-8 text-sm text-brand-cream/70">Unsure about your documents or business classification?</p>
            <WhatsAppButton fullWidth message="Hello B-Legal, I have a question about PT PMA documents or KBLI." />
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#fffdf8]" id="pricing">
        <div className="container-page max-w-4xl">
          <div className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Transparent Pricing, No Hidden Fees</h2>
            <p className="text-brand-muted">Complete PT PMA incorporation package including all essential licenses.</p>
          </div>
          <div className="card-3d overflow-hidden md:grid md:grid-cols-5">
            <div className="p-6 md:col-span-3 md:p-10">
              <p className="mb-4 inline-block rounded-full bg-brand-gold/20 px-3 py-1 text-sm font-bold text-brand-brown">
                Save 14%
              </p>
              <h3 className="mb-2 text-3xl font-bold">PT PMA Package</h3>
              <p className="mb-6 text-brand-muted">Complete legal establishment for Foreign Investment.</p>
              {pma?.originalAmount && (
                <p className="text-lg text-brand-muted line-through">Rp {formatRupiah(pma.originalAmount)}</p>
              )}
              <p className="mb-8 font-serif text-4xl font-bold text-brand-brown md:text-5xl">
                Rp {pma ? formatRupiah(pma.amount) : ""}
              </p>
              <h4 className="mb-3 font-bold">What's included:</h4>
              <ul className="space-y-3">
                {[
                  "Company Name Checking & Reservation",
                  "Investment Board (BKPM) Approval",
                  "Notary Deed of Establishment (Akta Notaris)",
                  "Ministry of Law & Human Rights Approval (SK Kemenkumham)",
                  "Company Tax ID (NPWP Badan)",
                  "Business Identification Number (NIB)",
                  "Standard Business Licenses (OSS RBA)",
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-brand-muted">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold-deep" />
                    {feature}
                  </li>
                ))}
                <li className="flex items-start gap-3 rounded-xl border border-brand-gold/25 bg-brand-gold/10 p-3 font-semibold text-brand-brown">
                  <Check className="mt-0.5 h-5 w-5 shrink-0" />
                  BONUS: 1 Year Virtual Office in Bali
                </li>
              </ul>
            </div>
            <div className="bg-brand-brown-deep p-6 text-white md:col-span-2 md:p-10">
              <h4 className="mb-4 text-2xl font-bold text-brand-gold">Ready to Start?</h4>
              <p className="mb-8 text-brand-cream/75">The process typically takes 10-14 working days after all documents are signed.</p>
              <ul className="mb-8 space-y-5">
                <li className="flex gap-3">
                  <Clock className="h-6 w-6 text-brand-gold" />
                  <div>
                    <p className="font-bold">Standard Processing</p>
                    <p className="text-sm text-brand-cream/70">10-14 Working Days</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <MapPin className="h-6 w-6 text-brand-gold" />
                  <div>
                    <p className="font-bold">Remote Setup Available</p>
                    <p className="text-sm text-brand-cream/70">No need to be in Bali initially</p>
                  </div>
                </li>
              </ul>
              <WhatsAppButton fullWidth message={pma?.whatsappMessageEn} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
