/**
 * SATU SUMBER HARGA LAYANAN B-LEGAL
 * =================================
 * Ubah harga HANYA di file ini. Semua kartu paket, "Layanan Lainnya",
 * halaman PMA, tautan WhatsApp, dan data terstruktur SEO membaca dari sini.
 *
 * Cara update:
 * 1. Ganti `amount` (angka rupiah tanpa titik) dan/atau `originalAmount`.
 * 2. Biarkan `originalAmount` kosong jika tidak ada harga coret.
 * 3. Simpan file, lalu deploy ulang.
 *
 * Harga di bawah mengikuti permintaan pemilik per 27 Desember 2026.
 * Pendirian CV: Rp6.500.000 (coret Rp8.500.000).
 * Pendirian PT: Rp8.500.000 (coret Rp10.000.000).
 */

export type PriceItem = {
  id: string;
  name: string;
  nameEn: string;
  /** Harga jual saat ini, dalam rupiah utuh. Contoh: 8500000 = Rp8.500.000 */
  amount: number;
  /** Harga sebelum diskon. Kosongkan jika tidak ada harga coret. */
  originalAmount?: number;
  /** Label singkat di kartu, misalnya "Paling Laris". */
  badge?: string;
  badgeEn?: string;
  description?: string;
  descriptionEn?: string;
  features?: string[];
  featuresEn?: string[];
  /** Paket unggulan di tabel harga beranda. */
  featured?: boolean;
  /** Tampil sebagai kartu besar di beranda. */
  showOnHomepage?: boolean;
  /** Tampil di deretan "Layanan Lainnya". */
  showInOtherServices?: boolean;
  whatsappMessage: string;
  whatsappMessageEn: string;
};

export const prices = {
  currency: "IDR",
  locale: "id-ID",

  /**
   * Banner promo di bagian harga.
   * Set `enabled: false` untuk menyembunyikan tanpa menghapus teks.
   */
  promo: {
    enabled: true,
    label: "PROMO 10%",
    labelEn: "PROMO 10%",
    text: "Harga spesial! Silahkan klaim dan nego langsung di WhatsApp.",
    textEn: "Special price! Claim and negotiate directly on WhatsApp.",
  },

  packages: [
    {
      id: "cv",
      name: "Pendirian CV",
      nameEn: "CV Establishment",
      amount: 6_500_000,
      originalAmount: 8_500_000,
      description: "Cocok untuk UMKM & Kontraktor",
      descriptionEn: "Ideal for SMEs & Contractors",
      features: [
        "Pengecekan & Pemesanan Nama",
        "Akta Pendirian Notaris",
        "SK Kemenkumham",
        "NPWP Badan",
        "NIB (Nomor Induk Berusaha)",
        "Draft Surat Izin Usaha",
      ],
      featuresEn: [
        "Name Checking & Reservation",
        "Notary Deed of Establishment",
        "Ministry Approval (SK)",
        "Corporate Tax ID (NPWP)",
        "Business ID (NIB)",
        "Draft Business License",
      ],
      showOnHomepage: true,
      whatsappMessage:
        "Halo B-Legal, saya ingin konsultasi paket Pendirian CV (Rp6.500.000).",
      whatsappMessageEn:
        "Hello B-Legal, I would like to consult about the CV Establishment package (Rp6,500,000).",
    },
    {
      id: "pt",
      name: "Pendirian PT",
      nameEn: "PT Establishment",
      amount: 8_500_000,
      originalAmount: 10_000_000,
      badge: "Paling Laris",
      badgeEn: "Most Popular",
      description: "Bebas Modal Berapa Saja",
      descriptionEn: "No Capital Restrictions",
      features: [
        "Pengecekan Nama PT",
        "Akta Pendirian Notaris",
        "SK Pengesahan Kemenkumham",
        "NPWP Badan & SKT",
        "NIB Perorangan/Badan",
        "BNRI (Berita Negara)",
        "Bonus diskon 50% untuk Virtual Office",
      ],
      featuresEn: [
        "PT Name Checking",
        "Notary Deed of Establishment",
        "Ministry Ratification (SK)",
        "Corporate Tax ID & SKT",
        "Individual/Corporate NIB",
        "State Gazette (BNRI)",
        "Bonus 50% discount for Virtual Office",
      ],
      featured: true,
      showOnHomepage: true,
      whatsappMessage:
        "Halo B-Legal, saya ingin konsultasi paket Pendirian PT (Rp8.500.000) termasuk bonus diskon 50% Virtual Office.",
      whatsappMessageEn:
        "Hello B-Legal, I would like to consult about the PT Establishment package (Rp8,500,000) including the 50% Virtual Office discount.",
    },
    {
      id: "pma",
      name: "Pendirian PT PMA",
      nameEn: "PT PMA Establishment",
      amount: 24_900_000,
      originalAmount: 29_000_000,
      badge: "Hemat 14%",
      badgeEn: "Save 14%",
      description: "Penanaman Modal Asing",
      descriptionEn: "Foreign Direct Investment",
      features: [
        "Izin Prinsip BKPM",
        "Akta Pendirian Bahasa Inggris & Indo",
        "SK Kemenkumham",
        "NPWP PMA",
        "NIB & Izin Usaha OSS",
        "Bonus Virtual Office",
      ],
      featuresEn: [
        "Investment Board (BKPM) Principle License",
        "Establishment Deed in English & Indo",
        "Ministry Approval (SK)",
        "PMA Tax ID (NPWP)",
        "NIB & OSS Business License",
        "Bonus Virtual Office",
      ],
      showOnHomepage: true,
      whatsappMessage:
        "Halo B-Legal, saya ingin konsultasi paket Pendirian PT PMA (Rp24.900.000).",
      whatsappMessageEn:
        "Hello B-Legal, I would like to consult about the PT PMA Establishment package (Rp24,900,000).",
    },
    {
      id: "pt-perorangan",
      name: "PT Perorangan",
      nameEn: "Individual PT",
      amount: 3_000_000,
      showInOtherServices: true,
      whatsappMessage:
        "Halo B-Legal, saya ingin konsultasi PT Perorangan (Rp3.000.000).",
      whatsappMessageEn:
        "Hello B-Legal, I would like to consult about Individual PT (Rp3,000,000).",
    },
    {
      id: "firma",
      name: "Firma",
      nameEn: "Firm",
      amount: 5_000_000,
      showInOtherServices: true,
      whatsappMessage: "Halo B-Legal, saya ingin konsultasi pendirian Firma (Rp5.000.000).",
      whatsappMessageEn:
        "Hello B-Legal, I would like to consult about Firm establishment (Rp5,000,000).",
    },
    {
      id: "yayasan",
      name: "Yayasan",
      nameEn: "Foundation",
      amount: 6_000_000,
      showInOtherServices: true,
      whatsappMessage:
        "Halo B-Legal, saya ingin konsultasi pendirian Yayasan (Rp6.000.000).",
      whatsappMessageEn:
        "Hello B-Legal, I would like to consult about Foundation establishment (Rp6,000,000).",
    },
    {
      id: "koperasi",
      name: "Koperasi",
      nameEn: "Cooperative",
      amount: 15_000_000,
      showInOtherServices: true,
      whatsappMessage:
        "Halo B-Legal, saya ingin konsultasi pendirian Koperasi (Rp15.000.000).",
      whatsappMessageEn:
        "Hello B-Legal, I would like to consult about Cooperative establishment (Rp15,000,000).",
    },
    {
      id: "nib-only",
      name: "NIB Only",
      nameEn: "NIB Only",
      amount: 3_000_000,
      showInOtherServices: true,
      whatsappMessage: "Halo B-Legal, saya ingin konsultasi layanan NIB Only (Rp3.000.000).",
      whatsappMessageEn:
        "Hello B-Legal, I would like to consult about the NIB Only service (Rp3,000,000).",
    },
    {
      id: "npwp-only",
      name: "NPWP Only",
      nameEn: "NPWP Only",
      amount: 1_000_000,
      showInOtherServices: true,
      whatsappMessage:
        "Halo B-Legal, saya ingin konsultasi layanan NPWP Only (Rp1.000.000).",
      whatsappMessageEn:
        "Hello B-Legal, I would like to consult about the NPWP Only service (Rp1,000,000).",
    },
  ] satisfies PriceItem[],

  /**
   * Virtual Office tidak dijual sebagai paket B-Legal.
   * Harga mulai mengikuti klaim yang sudah ada di situs saat ini.
   */
  virtualOffice: {
    id: "virtual-office",
    name: "Virtual Office via BOffice",
    nameEn: "Virtual Office via BOffice",
    startingAmount: 5_900_000,
    startingLabel: "mulai Rp 5,9jt/tahun",
    startingLabelEn: "starts from Rp 5.9M/year",
    url: "https://boffice.co.id/",
    whatsappMessage:
      "Halo B-Legal, saya ingin info Virtual Office via BOffice.",
    whatsappMessageEn:
      "Hello B-Legal, I would like information about Virtual Office via BOffice.",
  },
} as const;

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID").format(amount);
}

export function homepagePackages(): PriceItem[] {
  return prices.packages.filter((item) => item.showOnHomepage);
}

export function otherServicePrices(): PriceItem[] {
  return prices.packages.filter((item) => item.showInOtherServices);
}

export function getPackage(id: string): PriceItem | undefined {
  return prices.packages.find((item) => item.id === id);
}
