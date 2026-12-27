import { Seo } from "@/components/seo/Seo";

export function CekKbliPage() {
  return (
    <div className="flex min-h-[calc(100vh-4.5rem)] w-full flex-col">
      <div className="border-b border-brand-gold/20 bg-[#fffdf8] px-4 py-3">
        <p className="container-page text-sm text-brand-muted">
          Cek KBLI 2025 untuk memilih klasifikasi usaha sebelum pengurusan NIB dan OSS.
        </p>
      </div>
      <Seo
        path="/cek-kbli"
        title="B-Legal | Cek KBLI 2025"
        description="Cek KBLI 2025 untuk membantu pemilihan klasifikasi usaha sebelum pengurusan NIB dan OSS."
      />
      <iframe
        src="https://brofatkur.github.io/blegal-kbli/"
        className="min-h-[70vh] w-full flex-1 border-0"
        title="Cek KBLI B-Legal"
        sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
