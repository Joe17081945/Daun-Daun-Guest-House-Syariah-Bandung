import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Users, BedDouble, Square, Check, ArrowUpRight, X, Sparkles, MessageCircle } from "lucide-react";
import { ROOMS, CONTACT_INFO } from "../data";
import { Room } from "../types";

export default function Rooms() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  // Formatting price to Rupiah format
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getWhatsAppLink = (roomName: string, price: number) => {
    const formattedPrice = formatPrice(price);
    const text = `Halo Admin Daun Daun Guest House Syariah, saya tertarik untuk memesan kamar *${roomName}* dengan harga ${formattedPrice}/malam. Apakah ada ketersediaan untuk waktu dekat?`;
    return `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="kamar" className="relative py-32 bg-brand-bg overflow-hidden">
      {/* Background Decorative Blur */}
      <div className="absolute top-10 right-0 w-80 h-80 bg-brand-sage/10 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-brand-green/10 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-brand-green text-xs font-bold uppercase tracking-[0.25em]">Pilihan Akomodasi</span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-dark tracking-tight mt-3">
              Kamar Eksklusif & Asri
            </h2>
            <p className="text-brand-dark/70 text-sm md:text-base max-w-lg mt-3 leading-relaxed">
              Didesain khusus untuk memberikan kedamaian istirahat Anda setelah seharian mengeksplorasi keindahan kota Bandung.
            </p>
          </div>
          <div className="flex items-center gap-2 text-brand-dark text-xs font-semibold bg-white py-2.5 px-5 rounded-full border border-brand-green/10 shadow-sm self-start md:self-auto">
            <Sparkles className="w-4 h-4 text-brand-green animate-pulse" />
            Harga Spesial Direct-Booking
          </div>
        </div>

        {/* Rooms Layout (High-end Portfolio Style) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ROOMS.map((room, idx) => {
            return (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.15 }}
                className="group relative flex flex-col justify-between bg-white border border-brand-green/10 rounded-[24px] overflow-hidden hover:border-brand-sage hover:shadow-xl transition-all duration-500"
              >
                {/* Image Section with Popular Tag */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  {/* Room Popular/Featured Badge */}
                  {room.popular && (
                    <div className="absolute top-4 right-4 bg-brand-sage text-brand-dark text-[10px] font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full shadow-md border border-white/20 flex items-center gap-1.5 z-10">
                      <Sparkles className="w-3 h-3 text-brand-green" />
                      Terfavorit
                    </div>
                  )}

                  {/* Price overlay on image */}
                  <div className="absolute bottom-4 left-6">
                    <span className="text-brand-sage text-[10px] font-extrabold tracking-widest uppercase block mb-0.5">Mulai Dari</span>
                    <p className="text-white text-2xl font-serif font-bold leading-tight">
                      {formatPrice(room.pricePerNight)}
                      <span className="text-xs text-brand-cream font-sans font-normal"> /malam</span>
                    </p>
                  </div>
                </div>

                {/* Info Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-serif text-xl font-bold text-brand-dark group-hover:text-brand-green transition-colors duration-300">
                    {room.name}
                  </h3>
                  <p className="text-brand-dark/70 text-xs mt-2 leading-relaxed min-h-[50px]">
                    {room.description}
                  </p>

                  {/* Specifications Grid */}
                  <div className="grid grid-cols-3 gap-3 my-5 py-3 border-y border-brand-green/10 text-brand-dark/80 text-xs font-medium">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-brand-green" />
                      <span>{room.capacity} Tamu</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <BedDouble className="w-4 h-4 text-brand-green" />
                      <span>{room.bedType.split(" ")[1] || "Bed"}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Square className="w-4 h-4 text-brand-green" />
                      <span>{room.size}</span>
                    </div>
                  </div>

                  {/* Highlight Amenities (First 3) */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {room.amenities.slice(0, 3).map((amenity) => (
                      <span
                        key={amenity}
                        className="text-[10px] font-semibold text-brand-dark/80 bg-brand-bg border border-brand-green/5 px-2.5 py-1 rounded-lg"
                      >
                        {amenity}
                      </span>
                    ))}
                    {room.amenities.length > 3 && (
                      <span className="text-[10px] font-bold text-brand-green bg-brand-sage/20 px-2 py-1 rounded-lg">
                        +{room.amenities.length - 3} Lainnya
                      </span>
                    )}
                  </div>
                </div>

                {/* CTA Actions Section */}
                <div className="px-6 pb-6 pt-2 flex items-center gap-3">
                  <button
                    onClick={() => setSelectedRoom(room)}
                    className="w-1/3 text-brand-green hover:bg-brand-bg text-xs font-bold uppercase tracking-wider py-3.5 px-2 rounded-full border border-brand-green/20 hover:border-brand-green/40 text-center cursor-pointer transition-colors"
                  >
                    Detail
                  </button>
                  <a
                    href={getWhatsAppLink(room.name, room.pricePerNight)}
                    target="_blank"
                    rel="noreferrer"
                    className="w-2/3 inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-hover text-white text-xs font-bold uppercase tracking-wider py-3.5 px-4 rounded-full shadow-md shadow-brand-green/10 transition-all duration-300 hover:scale-[1.03] active:scale-95 border border-brand-green/20"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Pesan Kamar
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Pure-React Custom Room Detail Modal Overlay (Bespoke UI, No template blocks) */}
      <AnimatePresence>
        {selectedRoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-brand-dark/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl bg-white border border-brand-green/15 rounded-[24px] overflow-hidden shadow-2xl flex flex-col text-brand-dark"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedRoom(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 border border-brand-green/10 flex items-center justify-center text-brand-dark hover:text-brand-green cursor-pointer shadow-sm transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Modal Image */}
              <div className="relative h-64 sm:h-80">
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B2621] via-[#1B2621]/30 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-brand-sage text-xs font-bold uppercase tracking-widest block mb-0.5">Detail Kamar</span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">{selectedRoom.name}</h3>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 flex-grow overflow-y-auto max-h-[50vh]">
                <div className="grid grid-cols-3 gap-4 border-b border-brand-green/10 pb-5 mb-5 text-brand-dark text-sm font-medium">
                  <div>
                    <span className="text-brand-dark/50 text-xs block mb-1">Kapasitas</span>
                    <span className="flex items-center gap-1.5 font-bold">
                      <Users className="w-4 h-4 text-brand-green" /> {selectedRoom.capacity} Orang
                    </span>
                  </div>
                  <div>
                    <span className="text-brand-dark/50 text-xs block mb-1">Tipe Ranjang</span>
                    <span className="flex items-center gap-1.5 font-bold">
                      <BedDouble className="w-4 h-4 text-brand-green" /> {selectedRoom.bedType}
                    </span>
                  </div>
                  <div>
                    <span className="text-brand-dark/50 text-xs block mb-1">Luas Kamar</span>
                    <span className="flex items-center gap-1.5 font-bold">
                      <Square className="w-4 h-4 text-brand-green" /> {selectedRoom.size}
                    </span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-brand-dark text-xs font-bold uppercase tracking-wider mb-2">Deskripsi Lengkap</h4>
                  <p className="text-brand-dark/70 text-sm leading-relaxed">{selectedRoom.description}</p>
                </div>

                <div>
                  <h4 className="text-brand-dark text-xs font-bold uppercase tracking-wider mb-3">Fasilitas Dalam Kamar</h4>
                  <div className="grid grid-cols-2 gap-2.5">
                    {selectedRoom.amenities.map((amenity) => (
                      <div key={amenity} className="flex items-center gap-2 text-brand-dark text-sm font-medium">
                        <div className="w-5 h-5 rounded-full bg-brand-sage/20 border border-brand-green/10 flex items-center justify-center text-brand-green">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="bg-[#F5F7F2] border-t border-brand-green/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-brand-dark/50 text-xs block">Tarif Menginap</span>
                  <span className="text-brand-green text-2xl font-serif font-bold">
                    {formatPrice(selectedRoom.pricePerNight)}
                    <span className="text-xs text-brand-dark/60 font-sans font-normal"> /malam</span>
                  </span>
                </div>
                <a
                  href={getWhatsAppLink(selectedRoom.name, selectedRoom.pricePerNight)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-hover text-white font-bold uppercase tracking-wider text-xs py-4 px-8 rounded-full shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 border border-brand-green/20"
                >
                  <MessageCircle className="w-4 h-4" />
                  Hubungi Admin Sekarang
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
