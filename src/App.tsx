import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BottomNav } from "@/components/layout/BottomNav";
import { HashScroll } from "@/components/layout/HashScroll";
import { StickyCTA } from "@/components/sections/StickyCTA";
import { HomePage } from "@/pages/HomePage";
import { PmaPage } from "@/pages/PmaPage";
import { CekNamaPage } from "@/pages/CekNamaPage";
import { CekKbliPage } from "@/pages/CekKbliPage";
import { RdtrPage } from "@/pages/RdtrPage";
import { NotFoundPage } from "@/pages/NotFoundPage";

function AppContent() {
  const location = useLocation();
  const isEn = location.pathname === "/en";

  return (
    <div className="flex min-h-screen flex-col bg-brand-cream font-sans text-brand-ink">
      <HashScroll />
      <Header />
      <main id="konten" className="flex flex-grow flex-col">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/en" element={<HomePage lang="en" />} />
          <Route path="/cek-kbli-terbaru" element={<RdtrPage />} />
          <Route path="/cek-kbli" element={<CekKbliPage />} />
          <Route path="/cek-nama-pt" element={<CekNamaPage />} />
          <Route path="/pma" element={<PmaPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer lang={isEn ? "en" : "id"} />
      <BottomNav />
      <StickyCTA />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
