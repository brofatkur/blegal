import { Seo } from "@/components/seo/Seo";

export function RdtrPage() {
  return (
    <div className="bg-brand-cream">
      <Seo
        path="/cek-kbli-terbaru"
        title="B-Legal | Cek RDTR Interaktif"
        description="B-Legal — Cek peruntukan zona tata ruang dan buat polygon SHP untuk keperluan perizinan OSS RBA dengan RDTR Interaktif resmi dari Kementerian ATR/BPN."
      />
      <div className="h-1.5 bg-[repeating-linear-gradient(90deg,#a83232_0_12px,#d4af37_12px_24px,#241612_24px_28px,#d4af37_28px_40px)]" />
      <header className="border-b border-brand-gold/20 bg-[#fffdf8] py-10">
        <div className="container-page">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-brand-muted">
            <span className="mr-2 rounded-full bg-brand-gold/20 px-2 py-1 text-brand-brown">B-Legal</span>
            Cek RDTR Interaktif
          </p>
          <h1 className="mb-4 max-w-3xl text-4xl font-bold md:text-5xl">
            RDTR Interaktif — <em className="font-medium not-italic text-brand-gold-deep">cek tata ruang sebelum berusaha</em>
          </h1>
          <p className="max-w-2xl text-lg text-brand-muted">
            Pastikan lokasi usaha Anda sesuai zonasi sebelum mengurus perizinan. Gunakan tool resmi dari Kementerian
            ATR/BPN untuk mengecek peruntukan ruang dan menyiapkan polygon SHP untuk OSS RBA.
          </p>
        </div>
      </header>

      <section className="section-pad">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-2xl font-bold">Untuk apa tool ini?</h2>
            <p className="mb-4 text-brand-muted">
              <strong className="text-brand-ink">RDTR Interaktif</strong> adalah aplikasi WebGIS resmi yang dikelola oleh
              Direktorat Jenderal Tata Ruang, Kementerian Agraria dan Tata Ruang/BPN. Aplikasi ini menampilkan rencana
              detail tata ruang yang telah disahkan melalui Perda/Perkada dan terintegrasi langsung dengan sistem
              OSS-KKPR.
            </p>
            <p className="text-brand-muted">
              Bagi pelaku usaha di seluruh Indonesia, tool ini membantu Anda mengetahui{" "}
              <strong className="text-brand-ink">peruntukan zona</strong>,{" "}
              <strong className="text-brand-ink">kegiatan yang diizinkan</strong>, serta menghitung simulasi{" "}
              <strong className="text-brand-ink">KDB, KLB, dan RTH minimal</strong> pada lokasi yang dituju. Anda juga
              dapat membuat polygon SHP yang dibutuhkan saat mengajukan NIB.
            </p>
          </div>
          <div className="card-3d p-6">
            <h3 className="mb-4 text-xl font-bold">Yang bisa Anda lakukan</h3>
            <ul className="space-y-3 text-sm text-brand-muted">
              {[
                "Cek zonasi dan sub-zona pada titik lokasi tertentu",
                "Lihat kegiatan yang diizinkan, dibatasi, atau bersyarat (matriks ITBX)",
                "Simulasi otomatis KDB, KLB, dan luas RTH minimal",
                "Buat polygon SHP untuk syarat perizinan OSS RBA",
                "Akses peta dasar resmi yang sama dengan sistem OSS",
              ].map((item) => (
                <li key={item} className="border-b border-brand-gold/15 pb-3 last:border-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-page">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-bold">Tool RDTR Interaktif</h2>
            <p className="text-sm text-brand-muted">
              Sumber:{" "}
              <a
                className="text-brand-gold-deep underline"
                href="https://gistaru.atrbpn.go.id/rdtrinteraktif/"
                target="_blank"
                rel="noopener noreferrer"
              >
                gistaru.atrbpn.go.id
              </a>{" "}
              · Kementerian ATR/BPN
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-brand-gold/20 bg-white shadow-lg">
            <iframe
              src="https://gistaru.atrbpn.go.id/rdtrinteraktif/"
              title="RDTR Interaktif - GISTARU Kementerian ATR/BPN"
              loading="lazy"
              allow="geolocation; fullscreen"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[80vh] min-h-[600px] w-full border-0"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-brand-gold/15 bg-brand-cream px-4 py-3 text-sm text-brand-muted">
              <span>Tidak bisa berinteraksi dengan peta? Buka aplikasi di tab baru.</span>
              <a
                href="https://gistaru.atrbpn.go.id/rdtrinteraktif/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-gold-deep"
              >
                Buka di tab baru
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
