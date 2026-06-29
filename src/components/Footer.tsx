import { MapPin, Phone, ShieldCheck, Mail, Heart } from "lucide-react";
import { CONTACT_INFO } from "../data";

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-[#1B2621] text-[#DAD7CD] pt-20 pb-10 border-t border-brand-green/20 relative overflow-hidden">
      {/* Decorative subtle shine */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-brand-sage/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          {/* Column 1: Brand & Bio */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-6 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              <div className="w-10 h-10 rounded-full bg-brand-green p-[2px] flex items-center justify-center shadow-md">
                <div className="w-full h-full bg-[#1B2621] rounded-full flex items-center justify-center">
                  <span className="font-serif font-bold text-[#DAD7CD] text-base leading-none">D</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-base font-bold text-[#F5F7F2] tracking-tight leading-tight">
                  Daun Daun
                </span>
                <span className="text-[9px] text-[#DAD7CD] font-medium uppercase tracking-[0.15em]">
                  Guest House Syariah
                </span>
              </div>
            </div>
            
            <p className="text-[#DAD7CD] text-xs sm:text-sm leading-relaxed max-w-sm">
              Penginapan berkonsep Syariah murni di perbukitan Cigadung Bandung Utara. Menyajikan keasrian alam, ketenangan istirahat, dan kenyamanan ibadah untuk keluarga Anda.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <span className="text-[10px] text-brand-sage font-bold uppercase tracking-wider bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-brand-sage" />
                100% Syariah & Halal
              </span>
              <span className="text-[10px] text-brand-sage font-bold uppercase tracking-wider bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-brand-sage" />
                Ramah Keluarga & Anak
              </span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3">
            <h4 className="text-[#F5F7F2] text-xs font-bold uppercase tracking-widest mb-6">Navigasi Halaman</h4>
            <div className="flex flex-col gap-3.5 text-xs sm:text-sm font-medium">
              {[
                { label: "Fasilitas Guest House", id: "fasilitas" },
                { label: "Pilihan Kamar", id: "kamar" },
                { label: "Prinsip Syariah", id: "prinsip" },
                { label: "Buku Tamu / Ulasan", id: "ulasan" },
                { label: "Rencana Stay", id: "rencana-stay" },
                { label: "Lokasi Kami", id: "lokasi" }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-left text-[#DAD7CD] hover:text-[#F5F7F2] transition-colors duration-200 cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Contact & Support */}
          <div className="md:col-span-4">
            <h4 className="text-[#F5F7F2] text-xs font-bold uppercase tracking-widest mb-6">Hubungi Kami</h4>
            <div className="flex flex-col gap-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-sage shrink-0 mt-0.5" />
                <a
                  href={CONTACT_INFO.mapsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#DAD7CD] hover:text-white leading-relaxed"
                >
                  {CONTACT_INFO.address}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-sage shrink-0" />
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#DAD7CD] hover:text-white font-mono"
                >
                  +62 856-0016-7894
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-sage shrink-0" />
                <span className="text-[#DAD7CD]">info@daundaunguesthouse.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="pt-8 border-t border-brand-green/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-[11px] text-brand-sage/60 font-medium">
            © 2026 Daun Daun Guest House Syariah Bandung. Semua hak cipta dilindungi undang-undang.
          </p>
          <div className="text-[10px] text-brand-sage/50 font-semibold tracking-wider uppercase flex items-center gap-1.5">
            <span>Didesain khusus dengan cinta</span>
            <div className="w-1.5 h-1.5 rounded-full bg-brand-sage" />
            <span>Kenyamanan Berkah untuk Keluarga</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
