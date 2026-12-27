export const site = {
  name: "B-Legal",
  legalName: "PT BOFFICE GLOBAL VENTURA",
  url: "https://www.blegal.co.id",
  domain: "blegal.co.id",
  email: "info@blegal.co.id",
  phoneDisplay: "0816-570-755",
  phoneE164: "62816570755",
  whatsappBase: "https://wa.me/62816570755",
  address: {
    street: "Jl. Dewi Sartika No. 2, Tuban, Kuta",
    locality: "Badung",
    region: "Bali",
    postalCode: "80361",
    country: "ID",
    full: "Jl. Dewi Sartika No. 2, Tuban, Kuta, Badung, Bali 80361",
  },
  mapsEmbed:
    "https://maps.google.com/maps?width=100%25&height=600&hl=id&q=Jalan%20Dewi%20Sartika%20Nomor%202,%20Kuta,%20Badung,%20Bali,%20Indonesia,%2080361+(B-Legal)&t=&z=15&ie=UTF8&iwloc=B&output=embed",
  related: {
    finance: "https://finance.blegal.co.id",
    boffice: "https://boffice.co.id",
  },
  defaultWhatsappMessage:
    "Halo B-Legal, saya ingin konsultasi legalitas bisnis.",
  defaultWhatsappMessageEn:
    "Hello B-Legal, I would like to consult about business legality.",
} as const;

export function whatsappUrl(message?: string): string {
  const text = message?.trim() || site.defaultWhatsappMessage;
  return `${site.whatsappBase}?text=${encodeURIComponent(text)}`;
}
