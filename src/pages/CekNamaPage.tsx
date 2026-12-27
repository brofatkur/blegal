import { Globe } from "lucide-react";
import { Seo } from "@/components/seo/Seo";

export function CekNamaPage() {
  return (
    <div className="flex flex-grow items-center justify-center bg-brand-cream px-4 py-16">
      <Seo
        path="/cek-nama-pt"
        title="B-Legal | Cek Nama Perseroan"
        description="Cek ketersediaan nama perseroan langsung di halaman resmi AHU."
      />
      <div className="card-3d w-full max-w-xl p-8 text-center md:p-10">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-brand-gold/15">
          <Globe className="h-10 w-10 text-brand-gold-deep" />
        </div>
        <h1 className="mb-4 text-3xl font-bold">Cek Nama Perseroan di AHU</h1>
        <p className="mb-4 text-lg text-brand-muted">
          Website resmi Administrasi Hukum Umum (AHU) membatasi akses tampilan di dalam aplikasi pihak ketiga untuk
          alasan keamanan.
        </p>
        <p className="mb-8 text-brand-muted">
          Silakan klik tombol di bawah ini untuk membuka dan mengecek nama perseroan langsung di halaman resmi AHU pada
          tab baru.
        </p>
        <a
          href="https://ahu.go.id/sabh/perseroan/pesannama"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
        >
          Buka Website AHU
        </a>
      </div>
    </div>
  );
}
