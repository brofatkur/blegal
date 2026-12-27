import { Seo } from "@/components/seo/Seo";
import { Hero } from "@/components/sections/Hero";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { PricingTable } from "@/components/sections/PricingTable";
import { Workflow } from "@/components/sections/Workflow";
import { Testimonials } from "@/components/sections/Testimonials";
import { BofficePromo } from "@/components/sections/BofficePromo";
import { FAQ } from "@/components/sections/FAQ";
import { homepagePackages } from "@/config/prices";
import { site } from "@/config/site";

function HomeJsonLd() {
  const offers = homepagePackages().map((item) => ({
    "@type": "Offer",
    name: item.name,
    price: item.amount,
    priceCurrency: "IDR",
    availability: "https://schema.org/InStock",
    url: `${site.url}/#pricing`,
  }));

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LegalService", "LocalBusiness"],
        "@id": `${site.url}/#business`,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        image: `${site.url}/images/og-cover.jpg`,
        telephone: `+${site.phoneE164}`,
        email: site.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.locality,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        areaServed: "Bali",
        priceRange: "Rp",
        makesOffer: offers,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function HomePage({ lang = "id" }: { lang?: "id" | "en" }) {
  const isEn = lang === "en";

  return (
    <>
      <Seo
        lang={lang}
        path={isEn ? "/en" : "/"}
        title={
          isEn
            ? "PT, CV & Business License Services in Bali | B-Legal"
            : "Jasa Pendirian PT, CV & Izin Usaha di Bali | B-Legal"
        }
        description={
          isEn
            ? "B-Legal provides PT, CV, Foundation setup and business licensing (NIB, OSS) in Bali. Fast, transparent, and trusted. Free consultation."
            : "B-Legal melayani jasa pendirian PT, CV, Yayasan, dan pengurusan izin usaha (NIB, OSS) di Bali. Proses cepat, transparan, dan terpercaya. Konsultasi gratis!"
        }
      />
      {!isEn && <HomeJsonLd />}
      <Hero lang={lang} />
      <ServiceGrid lang={lang} />
      <PricingTable lang={lang} />
      <Workflow lang={lang} />
      <Testimonials lang={lang} />
      <BofficePromo lang={lang} />
      <FAQ lang={lang} />
    </>
  );
}
