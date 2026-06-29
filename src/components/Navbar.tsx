import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, ShieldCheck } from "lucide-react";
import { CONTACT_INFO } from "../data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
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
    <>
      <motion.nav
        id="navbar"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl py-3.5 shadow-sm border-b border-brand-green/10"
            : "bg-gradient-to-b from-black/70 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo / Brand Name */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full bg-brand-green p-[2px] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#1B2621] rounded-full flex items-center justify-center">
                <span className="font-serif font-bold text-[#DAD7CD] text-lg leading-none">D</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className={`font-serif text-lg font-bold tracking-tight leading-tight transition-colors duration-350 ${
                scrolled ? "text-brand-dark" : "text-white"
              }`}>
                Daun Daun
              </span>
              <span className={`text-[9px] font-bold uppercase tracking-[0.2em] flex items-center gap-1 transition-colors duration-350 ${
                scrolled ? "text-brand-green/70" : "text-brand-sage"
              }`}>
                Guest House <span className="w-1 h-1 bg-brand-green rounded-full"></span> Syariah
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {["Fasilitas", "Kamar", "Prinsip", "Rencana Stay", "Lokasi"].map((tab, i) => {
              const targetIds = ["fasilitas", "kamar", "prinsip", "rencana-stay", "lokasi"];
              return (
                <button
                  key={tab}
                  onClick={() => scrollToSection(targetIds[i])}
                  className={`text-xs uppercase tracking-widest font-semibold transition-colors duration-200 cursor-pointer relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:scale-x-0 hover:after:scale-x-100 after:origin-right hover:after:origin-left after:transition-transform after:duration-300 ${
                    scrolled
                      ? "text-brand-dark/70 hover:text-brand-green after:bg-brand-green"
                      : "text-white/80 hover:text-white after:bg-brand-sage"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Call to Action Button */}
          <div className="hidden md:block">
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Halo%20Admin%20Daun%20Daun%20Guest%20House%20Syariah,%20saya%20ingin%20tanya%20ketersediaan%20kamar.`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-hover text-white text-xs font-bold uppercase tracking-wider py-3 px-6 rounded-full shadow-md shadow-brand-green/10 transition-all duration-300 hover:scale-105 active:scale-95 border border-white/10"
            >
              <Phone className="w-4 h-4 text-brand-sage" />
              Pesan Sekarang
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 focus:outline-none cursor-pointer ${
                scrolled ? "text-brand-dark" : "text-white"
              }`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed inset-0 top-[64px] z-40 md:hidden bg-[#1B2621]/95 backdrop-blur-lg border-t border-white/5 px-6 py-8 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-6">
              {["Fasilitas Utama", "Pilihan Kamar", "Prinsip Syariah", "Rencana Menginap", "Lokasi Kami"].map((tab, i) => {
                const targetIds = ["fasilitas", "kamar", "prinsip", "rencana-stay", "lokasi"];
                return (
                  <button
                    key={tab}
                    onClick={() => scrollToSection(targetIds[i])}
                    className="text-left font-serif text-2xl font-bold text-[#F5F7F2] hover:text-[#DAD7CD] transition-colors duration-200 border-b border-white/5 pb-2"
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-4 mt-8 pb-12">
              <div className="flex items-center gap-2 text-brand-sage text-xs font-semibold tracking-wider uppercase justify-center bg-white/5 py-2 px-4 rounded-xl border border-white/10">
                <ShieldCheck className="w-4 h-4 text-brand-sage" />
                100% Keluarga & Syariah murni
              </div>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Halo%20Admin%20Daun%20Daun%20Guest%20House%20Syariah,%20saya%20ingin%20tanya%20ketersediaan%20kamar.`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-[#DAD7CD] hover:bg-white text-[#1B2621] text-sm font-bold uppercase tracking-wider py-4 rounded-full shadow-lg transition-transform duration-300 active:scale-95"
              >
                <Phone className="w-4 h-4" />
                Hubungi Admin WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
