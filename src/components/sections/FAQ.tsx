import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";

const faqsId = [
  {
    question: "Berapa lama proses pendirian PT?",
    answer:
      "Proses pendirian PT memakan waktu 14-20 hari kerja setelah penandatanganan minuta akta, bergantung pada kelengkapan dokumen yang disyaratkan.",
  },
  {
    question: "Apakah saya harus datang ke kantor notaris?",
    answer:
      "Tidak wajib. Kami menyediakan layanan tanda tangan sirkuler atau penghadapan via video call (sesuai kebijakan notaris rekanan) sebagai alternatif bagi Anda yang berada di luar kota.",
  },
  {
    question: "Apakah data saya aman?",
    answer:
      "Sangat aman. Kami menjamin kerahasiaan data klien dan hanya menggunakannya untuk keperluan pengurusan legalitas. Kami bekerja sama dengan Notaris resmi terdaftar.",
  },
  {
    question: "Apa bedanya PT Perorangan dan PT Biasa?",
    answer:
      "PT Perorangan hanya untuk UMK dengan 1 pendiri, tanggung jawab terbatas pada modal. PT Biasa minimal 2 pendiri, struktur lebih kompleks (Direksi & Komisaris), dan lebih kredibel untuk tender besar.",
  },
  {
    question: "Apakah harga sudah termasuk biaya notaris?",
    answer:
      "Ya, harga yang tertera sudah ALL-IN termasuk jasa notaris, PNBP Kemenkumham, dan biaya administrasi lainnya. Tidak ada biaya tersembunyi.",
  },
  {
    question: "Bagaimana dokumen dikirim?",
    answer:
      "Dokumen legalitas yang telah selesai dapat diambil langsung di kantor kami, atau kami kirimkan ke alamat Anda menggunakan jasa kurir terpercaya/ekspedisi yang aman dan berasuransi.",
  },
];

const faqsEn = [
  {
    question: "How long does the PT establishment process take?",
    answer:
      "The PT establishment process takes 14-20 working days after signing the deed minutes, depending on document completeness.",
  },
  {
    question: "Do I have to come to the notary's office?",
    answer:
      "Not necessarily. We provide circular signature services or video call appearances (according to partner notary policies) to make it easier for those outside the city.",
  },
  {
    question: "Is my data safe?",
    answer:
      "Very safe. We maintain the confidentiality of client data and only use it for legality processing. We work with officially registered Notaries.",
  },
  {
    question: "What is the difference between an Individual PT and a Regular PT?",
    answer:
      "An Individual PT is only for Micro and Small Enterprises with 1 founder, liability limited to capital. A Regular PT requires a minimum of 2 founders, a more complex structure (Directors & Commissioners), and is more credible for large tenders.",
  },
  {
    question: "Are notary fees included in the price?",
    answer:
      "Yes, the listed prices are ALL-IN including notary services, Ministry of Law and Human Rights non-tax state revenue (PNBP), and other administrative costs. There are no hidden fees.",
  },
  {
    question: "How are the documents sent?",
    answer:
      "Completed legality documents can be picked up directly at our office, or we can send them to your address using trusted/safe and insured courier services.",
  },
];

export function FAQ({ lang = "id" }: { lang?: "id" | "en" }) {
  const faqs = lang === "en" ? faqsEn : faqsId;

  return (
    <section id="faq" className="section-pad bg-[#fffdf8]">
      <div className="container-page max-w-3xl">
        <div className="mb-10 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            {lang === "en" ? "Frequently Asked Questions" : "Pertanyaan Umum"}
          </h2>
          <p className="text-brand-muted">
            {lang === "en"
              ? "Answers to questions frequently asked by prospective entrepreneurs."
              : "Jawaban untuk hal-hal yang sering ditanyakan calon pengusaha."}
          </p>
        </div>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
