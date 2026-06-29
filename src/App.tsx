import { motion } from "motion/react";
import { Phone, CheckCircle, Sparkles, Star } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Amenities from "./components/Amenities";
import Rooms from "./components/Rooms";
import SyariahValues from "./components/SyariahValues";
import BookingPlanner from "./components/BookingPlanner";
import ReviewSection from "./components/ReviewSection";
import LocationMap from "./components/LocationMap";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import { CONTACT_INFO } from "./data";

export default function App() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="bg-brand-bg text-brand-dark min-h-screen relative font-sans selection:bg-brand-sage selection:text-brand-dark"
    >
      {/* Premium Glassmorphic Navbar */}
      <Navbar />

      {/* Main Structural Blocks */}
      <main className="relative">
        {/* Hero Banner with Overlap Slider */}
        <Hero />

        {/* Highlight Amenities (Bento Style) */}
        <Amenities />

        {/* Room Collection Showcase */}
        <Rooms />

        {/* Syariah & Trust Pillars */}
        <SyariahValues />

        {/* Interactive Stay & WhatsApp Budget Calculator */}
        <BookingPlanner />

        {/* Live Customer Testimonials & Reviews */}
        <ReviewSection />

        {/* Interactive Live Map & Directions */}
        <LocationMap />

        {/* Accordion FAQ Area */}
        <FAQ />
      </main>

      {/* Premium Footer with Emerald Branding */}
      <Footer />

      {/* FLOATING WHATSAPP CHAT BUTTON (Mobile-First Optimization) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 20 }}
        className="fixed bottom-6 right-6 z-40"
      >
        <a
          href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Halo%20Admin%20Daun%20Daun%20Guest%20House%20Syariah,%20saya%20tertarik%20menginap.%20Apakah%20boleh%20tanya-tanya?`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 bg-brand-green hover:bg-brand-green-hover text-white font-bold px-4 py-3 rounded-full shadow-2xl shadow-brand-green/30 border border-white/20 hover:scale-105 active:scale-95 transition-all duration-300 group"
          id="floating-whatsapp-btn"
        >
          {/* Breathing Dot Indicator */}
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-sage"></span>
          </span>
          
          <Phone className="w-4 h-4 fill-white" />
          <span className="text-xs tracking-wide uppercase font-extrabold hidden sm:inline">Tanya Admin</span>
          <span className="text-[10px] bg-white/15 text-white/90 px-2 py-0.5 rounded-full font-bold">Online</span>
        </a>
      </motion.div>
    </motion.div>
  );
}
