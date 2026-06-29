import React from "react";
import { motion } from "motion/react";
import { ShieldCheck, Wifi, Wind, Bath, Utensils, Car, Award } from "lucide-react";
import { AMENITIES } from "../data";

const iconMap: Record<string, React.ComponentType<any>> = {
  ShieldCheck: ShieldCheck,
  Wifi: Wifi,
  Wind: Wind,
  Bath: Bath,
  UtensilsCrossed: Utensils,
  Car: Car,
};

export default function Amenities() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="fasilitas" className="relative py-32 bg-[#DAD7CD]/20 overflow-hidden">
      {/* Decorative Natural Green Blur Orb */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-brand-sage/20 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header with Apple-inspired Spacing & Typography */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-green text-xs font-bold uppercase tracking-[0.25em]"
          >
            Fasilitas Terbaik & Syariah
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl font-bold text-brand-dark tracking-tight mt-3"
          >
            Kenyamanan Maksimal <br className="hidden sm:inline" />
            Tanpa Khawatir & Ragu
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-brand-dark/70 text-sm md:text-base max-w-xl mx-auto mt-4 leading-relaxed"
          >
            Fasilitas modern berpadu dengan ketegasan prinsip syariah murni, menghadirkan suasana menginap yang damai, asri, dan berkah.
          </motion.p>
        </div>

        {/* Bento Grid Layout (Bespoke UI, No cookie-cutter card layouts) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Bento Card 1: Large Accent Card - The Syariah Core */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2 bg-gradient-to-br from-brand-green to-[#1B2621] text-white rounded-[24px] p-8 md:p-10 flex flex-col justify-between h-[340px] md:h-auto min-h-[300px] shadow-xl hover:shadow-brand-green/20 group hover:border-brand-sage/30 border border-brand-green/20 transition-all duration-500"
          >
            <div className="flex justify-between items-start">
              <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-brand-sage group-hover:scale-110 transition-transform duration-300">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <span className="text-[10px] font-bold text-brand-sage bg-white/10 border border-white/10 px-3.5 py-1 rounded-[24px] uppercase tracking-widest flex items-center gap-1">
                <Award className="w-3.5 h-3.5" />
                Amanah Utama
              </span>
            </div>
            <div className="mt-8">
              <h3 className="font-serif text-2xl font-bold text-[#F5F7F2] group-hover:text-brand-sage transition-colors duration-300">
                Prinsip Syariah Murni
              </h3>
              <p className="text-[#DAD7CD] text-sm md:text-base mt-3 leading-relaxed max-w-xl">
                Kami berkomitmen menjaga kehormatan dan kenyamanan Anda. Lingkungan guest house kami bebas alkohol, bebas asap rokok di dalam kamar, dan kondusif untuk istirahat keluarga maupun perjalanan dinas Anda dengan penuh ketenangan lahir batin.
              </p>
            </div>
          </motion.div>

          {/* Bento Card 2: Wifi High-Speed */}
          {AMENITIES.filter((a) => a.id === "wifi").map((amenity) => {
            const IconComponent = iconMap[amenity.iconName];
            return (
              <motion.div
                key={amenity.id}
                variants={itemVariants}
                className="bg-white border border-brand-green/5 rounded-[24px] p-8 flex flex-col justify-between min-h-[220px] shadow-sm hover:shadow-md hover:border-brand-sage/40 transition-all duration-500 group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-bg flex items-center justify-center text-brand-green border border-brand-green/10 group-hover:scale-110 transition-transform duration-300">
                  {IconComponent && <IconComponent className="w-6 h-6" />}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-brand-dark mt-6 group-hover:text-brand-green transition-colors duration-300">
                    {amenity.title}
                  </h3>
                  <p className="text-brand-dark/70 text-xs mt-2 leading-relaxed">
                    {amenity.description}
                  </p>
                </div>
              </motion.div>
            );
          })}

          {/* Row 2 Bento Grid Items */}
          {AMENITIES.filter((a) => a.id !== "syariah" && a.id !== "wifi").map((amenity) => {
            const IconComponent = iconMap[amenity.iconName];
            return (
              <motion.div
                key={amenity.id}
                variants={itemVariants}
                className="bg-white border border-brand-green/5 rounded-[24px] p-8 flex flex-col justify-between min-h-[220px] shadow-sm hover:shadow-md hover:border-brand-sage/40 transition-all duration-500 group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-bg flex items-center justify-center text-brand-green border border-brand-green/10 group-hover:scale-110 transition-transform duration-300">
                  {IconComponent && <IconComponent className="w-6 h-6" />}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-brand-dark mt-6 group-hover:text-brand-green transition-colors duration-300">
                    {amenity.title}
                  </h3>
                  <p className="text-brand-dark/70 text-xs mt-2 leading-relaxed">
                    {amenity.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
