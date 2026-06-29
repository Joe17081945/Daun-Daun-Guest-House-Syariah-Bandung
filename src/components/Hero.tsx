import { motion } from "motion/react";
import { Compass, Calendar, ArrowRight, ShieldCheck } from "lucide-react";
import { CONTACT_INFO } from "../data";

export default function Hero() {
  const handleStartPlanning = () => {
    const element = document.getElementById("rencana-stay");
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

  const handleExploreRooms = () => {
    const element = document.getElementById("kamar");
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
    <section className="relative min-h-screen flex flex-col justify-center bg-brand-dark overflow-hidden">
      {/* Background Image with Rich Deep Green Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1600"
          alt="Daun Daun Guest House Bandung Villa View"
          className="w-full h-full object-cover scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B2621]/80 via-[#1B2621]/40 to-transparent" />
      </div>

      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-brand-green/30 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-brand-sage/20 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-28 pb-32 md:pb-40 flex flex-col justify-center items-start">
        {/* Syariah Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-brand-green/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-brand-sage/20 text-brand-sage text-xs font-semibold tracking-wider uppercase mb-6 shadow-md"
        >
          <ShieldCheck className="w-4 h-4 text-brand-sage" />
          Akomodasi Keluarga Syariah Terpercaya
        </motion.div>

        {/* Big Typography Headings */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] max-w-4xl"
        >
          Oase Ketenangan <br />
          <span className="bg-gradient-to-r from-brand-sage via-[#DAD7CD] to-white bg-clip-text text-transparent italic font-medium">
            Bernuansa Asri
          </span>{" "}
          di Bandung
        </motion.h1>

        {/* Subtitle / Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-[#F5F7F2]/80 text-base md:text-lg max-w-2xl mt-6 leading-relaxed"
        >
          Nikmati kenyamanan beristirahat di kawasan perbukitan Cigadung yang sejuk.
          Dirancang khusus untuk keluarga, perorangan halal, dan rombongan dengan pelayanan yang amanah, bersih, dan asri.
        </motion.p>

        {/* Elegant Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap gap-4 mt-8 w-full sm:w-auto"
        >
          <button
            onClick={handleStartPlanning}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-hover text-white font-semibold px-8 py-4 rounded-full shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer border border-white/10"
          >
            <Calendar className="w-5 h-5 text-brand-sage" />
            Rencana Menginap
          </button>
          <button
            onClick={handleExploreRooms}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer border border-white/20 backdrop-blur-md"
          >
            Lihat Pilihan Kamar
            <ArrowRight className="w-4 h-4 text-brand-sage" />
          </button>
        </motion.div>
      </div>

      {/* OVERLAPPING SEARCH BAR (Section Overlap & Glassmorphism) */}
      <div className="absolute bottom-0 left-0 right-0 transform translate-y-1/2 z-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-4xl mx-auto bg-white/95 backdrop-blur-xl border border-white/40 rounded-[24px] shadow-xl p-6 md:p-8 text-brand-dark"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Value Proposition 1 */}
            <div className="flex items-center gap-3 border-r border-brand-green/10 md:pr-4">
              <div className="w-10 h-10 rounded-full bg-brand-sage/20 flex items-center justify-center border border-brand-sage/40">
                <Compass className="w-5 h-5 text-brand-green" />
              </div>
              <div>
                <h4 className="text-brand-dark text-xs font-bold tracking-wider uppercase">Lokasi Strategis</h4>
                <p className="text-brand-dark/70 text-xs">Cigadung, Bandung Utara</p>
              </div>
            </div>

            {/* Value Proposition 2 */}
            <div className="flex items-center gap-3 border-r border-brand-green/10 md:pr-4">
              <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center border border-brand-green/20">
                <ShieldCheck className="w-5 h-5 text-brand-green" />
              </div>
              <div>
                <h4 className="text-brand-dark text-xs font-bold tracking-wider uppercase">Jaminan Syariah</h4>
                <p className="text-brand-dark/70 text-xs">Amanah & Ramah Keluarga</p>
              </div>
            </div>

            {/* Simulated Booking Quick-Link */}
            <div>
              <button
                onClick={handleStartPlanning}
                className="w-full bg-brand-green hover:bg-brand-green-hover text-white font-bold uppercase tracking-wider text-xs py-3.5 px-4 rounded-full shadow-md transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer border border-brand-green/10"
              >
                Cek Ketersediaan Kamar
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle styling animation helper */}
      <style>{`
        @keyframes subtle-zoom {
          0% { transform: scale(1.02); }
          100% { transform: scale(1.08); }
        }
      `}</style>
    </section>
  );
}
