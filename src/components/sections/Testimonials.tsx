import { Star, User } from "lucide-react";

export function Testimonials({ lang = "id" }: { lang?: "id" | "en" }) {
  const reviews =
    lang === "en"
      ? [
          {
            name: "Budi Santoso",
            role: "Tech Startup Founder",
            content: "Very professional service. My PT was completed within the estimated time. Highly recommended!",
          },
          {
            name: "Siti Aminah",
            role: "Online Boutique Owner",
            content:
              "Initially confused whether to establish a CV or PT, but after consulting I understood perfectly. Thank you B-Legal!",
          },
          {
            name: "Andi Wijaya",
            role: "Contractor",
            content: "Transparent pricing, no hidden costs. The documents are complete and well organized.",
          },
        ]
      : [
          {
            name: "Budi Santoso",
            role: "Founder Startup Teknologi",
            content: "Pelayanan sangat baik dan profesional. PT saya selesai sesuai estimasi waktu. Sangat recommended!",
          },
          {
            name: "Siti Aminah",
            role: "Pemilik Butik Online",
            content: "Awalnya bingung mau bikin CV atau PT, tapi setelah konsultasi jadi paham. Terima kasih B-Legal!",
          },
          {
            name: "Andi Wijaya",
            role: "Kontraktor",
            content: "Harga transparan, tidak ada biaya tambahan di tengah jalan. Dokumen lengkap dan rapi.",
          },
        ];

  return (
    <section className="section-pad bg-brand-cream">
      <div className="container-page">
        <div className="mb-10 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">{lang === "en" ? "What They Say" : "Apa Kata Mereka?"}</h2>
          <div className="mb-2 flex items-center justify-center gap-2">
            <div className="flex" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-5 w-5 fill-brand-gold text-brand-gold" />
              ))}
            </div>
            <span className="text-xl font-bold">4.9/5.0</span>
          </div>
          <p className="text-sm text-brand-muted">
            {lang === "en" ? "Based on Google Reviews" : "Berdasarkan ulasan pelanggan di Google Reviews"}
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <article key={review.name} className="card-3d p-6">
              <div className="mb-4 flex" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-4 w-4 fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <p className="mb-6 italic text-brand-muted">"{review.content}"</p>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-brown/10">
                  <User className="h-5 w-5 text-brand-brown" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-brown">{review.name}</p>
                  <p className="text-xs text-brand-muted">{review.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <div className="card-3d flex items-center gap-4 px-5 py-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg font-bold text-[#4285F4]">
              G
            </span>
            <div>
              <p className="font-bold">Google Reviews</p>
              <p className="text-sm text-brand-muted">4.9</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
