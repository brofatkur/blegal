import { Link } from "react-router-dom";
import { Seo } from "@/components/seo/Seo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function NotFoundPage() {
  return (
    <div className="flex flex-grow items-center justify-center px-4 py-20">
      <Seo
        path="/404"
        title="Halaman tidak ditemukan | B-Legal"
        description="Halaman yang Anda cari tidak tersedia di situs B-Legal."
      />
      <div className="card-3d max-w-lg p-8 text-center">
        <h1 className="mb-3 text-3xl font-bold">Halaman tidak ditemukan</h1>
        <p className="mb-6 text-brand-muted">Kembali ke beranda atau hubungi kami melalui WhatsApp.</p>
        <div className="flex flex-col items-center gap-3">
          <Link to="/" className="btn-gold">
            Ke Beranda
          </Link>
          <WhatsAppButton />
        </div>
      </div>
    </div>
  );
}
