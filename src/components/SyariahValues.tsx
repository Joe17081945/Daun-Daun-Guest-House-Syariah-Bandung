import { motion } from "motion/react";
import { ShieldAlert, Heart, Compass, Leaf } from "lucide-react";

export default function SyariahValues() {
  const values = [
    {
      title: "Ketenangan Alami",
      description: "Kami membatasi aktivitas bising dan keramaian yang tidak tertib demi memastikan setiap tamu dapat menikmati suasana syahdu Cigadung yang asri tanpa gangguan.",
      icon: Leaf,
    },
    {
      title: "Khusus Keluarga & Pasangan Halal",
      description: "Kami menerapkan verifikasi nikah bagi pasangan laki-laki dan perempuan untuk menjaga atmosfer penginapan tetap murni, nyaman, amanah, dan ramah anak.",
      icon: Heart,
    },
    {
      title: "Kebersihan & Kesehatan Terjaga",
      description: "Setiap sudut kamar, kasur, alat shalat, dapur bersama, dan toilet disterilisasi secara berkala dengan standar tinggi demi kelancaran ibadah dan peristirahatan Anda.",
      icon: Compass,
    },
  ];

  return (
    <section id="prinsip" className="relative py-32 bg-[#DAD7CD]/15 overflow-hidden">
      {/* Decorative Greenish Aura */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-brand-sage/20 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Editorial Photo Panel with Glassmorphism */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl border border-brand-green/10 aspect-[4/5] sm:aspect-[3/4]">
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800"
                alt="Cozy Natural Living Interior"
                className="w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B2621]/70 via-transparent to-transparent" />
              
              {/* Overlapping Glassmorphic Quote Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md border border-brand-green/10 rounded-[20px] p-5 shadow-lg">
                <span className="text-brand-green font-serif text-3xl leading-none">“</span>
                <p className="text-brand-dark text-xs italic font-semibold leading-relaxed">
                  Menghadirkan penginapan yang bersih, terhormat, dan mendatangkan keberkahan bagi setiap keluarga yang singgah.
                </p>
                <span className="block text-[10px] text-brand-green font-extrabold uppercase tracking-wider mt-3">
                  — Filosofi Daun Daun Syariah
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Values & Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-brand-dark">
            <span className="text-brand-green text-xs font-bold uppercase tracking-[0.25em]">Prinsip & Nilai Mulia</span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight mt-3 text-brand-dark">
              Mengapa Memilih Konsep Syariah Kami?
            </h2>
            <p className="text-brand-dark/70 text-sm md:text-base mt-4 leading-relaxed max-w-2xl">
              Kami percaya bahwa tempat beristirahat yang berkah akan menyegarkan jiwa sekaligus raga. Daun Daun Guest House Syariah berdiri di atas dasar kenyamanan keluarga murni, menawarkan alternatif menginap yang bersih secara fisik dan menenangkan secara batin di kota kembang.
            </p>

            {/* List of values with Apple-inspired margins and typography */}
            <div className="mt-10 flex flex-col gap-8">
              {values.map((val, idx) => {
                const IconComponent = val.icon;
                return (
                  <motion.div
                    key={val.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.15 }}
                    className="flex gap-4 items-start"
                  >
                    <div className="w-11 h-11 rounded-xl bg-white border border-brand-green/15 flex items-center justify-center text-brand-green shrink-0 shadow-sm">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold tracking-tight text-brand-dark">
                        {val.title}
                      </h3>
                      <p className="text-brand-dark/70 text-xs sm:text-sm mt-1.5 leading-relaxed max-w-xl">
                        {val.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Policy Alert Card */}
            <div className="mt-12 bg-brand-green/10 border border-brand-green/20 rounded-[20px] p-5 flex items-start gap-3.5 max-w-xl">
              <ShieldAlert className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
              <div>
                <h4 className="text-brand-dark text-xs font-bold uppercase tracking-wider">Aturan Umum Pasangan</h4>
                <p className="text-brand-dark/80 text-xs mt-1 leading-relaxed">
                  Tamu berpasangan laki-laki dan perempuan wajib melampirkan fotokopi KTP beralamat sama, Buku Nikah, atau dokumentasi pendukung pernikahan resmi lainnya pada saat proses check-in.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
