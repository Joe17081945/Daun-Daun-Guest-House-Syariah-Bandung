import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle, ShieldCheck } from "lucide-react";
import { FAQS } from "../data";

export default function FAQ() {
  const [activeId, setActiveId] = useState<string | null>(FAQS[0].id);

  const toggleFAQ = (id: string) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section className="relative py-32 bg-[#DAD7CD]/20 overflow-hidden">
      {/* Background blur orb */}
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-brand-sage/10 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-brand-green text-xs font-bold uppercase tracking-[0.25em]">Pertanyaan Populer</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-dark tracking-tight mt-3">
            Tanya Jawab (FAQ)
          </h2>
          <p className="text-brand-dark/70 text-sm md:text-base max-w-xl mx-auto mt-4 leading-relaxed">
            Menjawab segala keingintahuan dan mempermudah persiapan kunjungan menginap Anda di Daun Daun Guest House Syariah.
          </p>
        </div>

        {/* Accordions */}
        <div className="flex flex-col gap-4">
          {FAQS.map((faq) => {
            const isOpen = activeId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white border border-brand-green/10 rounded-[20px] overflow-hidden transition-all duration-300 shadow-sm"
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left cursor-pointer hover:bg-brand-bg/30 transition-colors"
                >
                  <div className="flex items-start gap-3.5">
                    <HelpCircle className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                    <span className="font-serif font-bold text-brand-dark text-sm sm:text-base leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <div className="shrink-0 w-8 h-8 rounded-full bg-brand-bg border border-brand-green/15 flex items-center justify-center text-brand-dark">
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-500 ${
                        isOpen ? "rotate-180 text-brand-green" : ""
                      }`}
                    />
                  </div>
                </button>

                {/* Content Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 pb-6 pt-2 pl-[46px] text-brand-dark/85 text-xs sm:text-sm leading-relaxed border-t border-brand-green/5">
                        <p>{faq.answer}</p>
                        
                        {/* Syariah Note Highlight for FAQ-1 */}
                        {faq.id === "faq-1" && (
                          <div className="mt-4 bg-brand-green/10 border border-brand-green/25 p-3.5 rounded-xl flex items-start gap-2.5 max-w-lg">
                            <ShieldCheck className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                            <span className="text-[11px] text-brand-dark leading-normal font-semibold">
                              Kebijakan ini menjamin ketentraman murni sehingga Anda tidak perlu khawatir atas suasana menginap yang tidak kondusif.
                            </span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
