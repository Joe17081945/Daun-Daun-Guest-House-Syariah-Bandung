import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Calendar, Users, Home, Sparkles, Send, Calculator } from "lucide-react";
import { ROOMS, CONTACT_INFO } from "../data";

export default function BookingPlanner() {
  const [roomType, setRoomType] = useState(ROOMS[1].id); // Default to Premium Canopy Room
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guestCount, setGuestCount] = useState(2);
  const [nights, setNights] = useState(1);
  const [totalCost, setTotalCost] = useState(0);

  // Set initial dates (today and tomorrow)
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    const formatDate = (date: Date) => {
      const yyyy = date.getFullYear();
      const mm = String(date.getMonth() + 1).padStart(2, "0");
      const dd = String(date.getDate()).padStart(2, "0");
      return `${yyyy}-${mm}-${dd}`;
    };

    setCheckIn(formatDate(today));
    setCheckOut(formatDate(tomorrow));
  }, []);

  // Calculate nights and total cost on change of dates or room
  useEffect(() => {
    if (!checkIn || !checkOut) return;

    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);

    if (outDate > inDate) {
      const difference = outDate.getTime() - inDate.getTime();
      const calcNights = Math.ceil(difference / (1000 * 3600 * 24));
      setNights(calcNights);

      const selectedRoom = ROOMS.find((r) => r.id === roomType);
      if (selectedRoom) {
        setTotalCost(calcNights * selectedRoom.pricePerNight);
      }
    } else {
      setNights(0);
      setTotalCost(0);
    }
  }, [checkIn, checkOut, roomType]);

  const selectedRoomObj = ROOMS.find((r) => r.id === roomType);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleSendBooking = () => {
    if (nights <= 0) {
      alert("Mohon tentukan tanggal Check-Out setelah tanggal Check-In.");
      return;
    }

    const roomName = selectedRoomObj ? selectedRoomObj.name : "Kamar Pilihan";
    const formattedTotal = formatPrice(totalCost);

    const text = `Halo Admin Daun Daun Guest House Syariah Bandung, saya ingin memesan kamar berikut:

- *Tipe Kamar*: ${roomName}
- *Check-In*: ${checkIn}
- *Check-Out*: ${checkOut} (${nights} Malam)
- *Jumlah Tamu*: ${guestCount} Orang

- *Estimasi Total*: ${formattedTotal}

Apakah tipe kamar ini masih tersedia untuk masa menginap tersebut? Terima kasih.`;

    const url = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="rencana-stay" className="relative py-32 bg-[#DAD7CD]/20 overflow-hidden">
      {/* Visual background decorations */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-brand-green/10 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-brand-sage/10 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-brand-green text-xs font-bold uppercase tracking-[0.25em]">Sistem Reservasi Praktis</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-dark tracking-tight mt-3">
            Rencanakan Stay Anda
          </h2>
          <p className="text-brand-dark/70 text-sm md:text-base max-w-xl mx-auto mt-4 leading-relaxed">
            Hitung perkiraan biaya menginap secara instan dan kirimkan langsung rincian reservasi Anda ke WhatsApp admin dengan satu kali klik.
          </p>
        </div>

        {/* Dynamic Calculator & Booking Form (Apple Glass style) */}
        <div className="bg-white border border-brand-green/10 rounded-[24px] shadow-xl p-6 md:p-10 text-brand-dark">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Form Inputs */}
            <div className="flex flex-col gap-6">
              <h3 className="font-serif text-xl font-semibold text-brand-dark flex items-center gap-2 pb-3 border-b border-brand-green/10">
                <Calculator className="w-5 h-5 text-brand-green" />
                Rincian Stay
              </h3>

              {/* Room Choice */}
              <div className="flex flex-col gap-2">
                <label className="text-brand-dark/80 text-xs font-semibold tracking-wider uppercase flex items-center gap-2">
                  <Home className="w-4 h-4 text-brand-green" /> Pilihan Tipe Kamar
                </label>
                <select
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="w-full bg-brand-bg border border-brand-green/15 text-brand-dark rounded-[14px] px-4 py-3.5 text-sm focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green/20"
                >
                  {ROOMS.map((room) => (
                    <option key={room.id} value={room.id} className="bg-white text-brand-dark">
                      {room.name} — {formatPrice(room.pricePerNight)}/malam
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Pickers */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-brand-dark/80 text-xs font-semibold tracking-wider uppercase flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-brand-green" /> Check-In
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full bg-brand-bg border border-brand-green/15 text-brand-dark rounded-[14px] px-4 py-3 text-sm focus:outline-none focus:border-brand-green"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-brand-dark/80 text-xs font-semibold tracking-wider uppercase flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-brand-green" /> Check-Out
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    min={checkIn || new Date().toISOString().split("T")[0]}
                    className="w-full bg-brand-bg border border-brand-green/15 text-brand-dark rounded-[14px] px-4 py-3 text-sm focus:outline-none focus:border-brand-green"
                  />
                </div>
              </div>

              {/* Guest Count */}
              <div className="flex flex-col gap-2">
                <label className="text-brand-dark/80 text-xs font-semibold tracking-wider uppercase flex items-center gap-2">
                  <Users className="w-4 h-4 text-brand-green" /> Jumlah Tamu
                </label>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                    className="w-10 h-10 rounded-full bg-brand-bg hover:bg-brand-sage/20 border border-brand-green/15 flex items-center justify-center text-brand-dark font-bold text-lg cursor-pointer transition-colors"
                  >
                    -
                  </button>
                  <span className="text-brand-dark font-extrabold text-base min-w-[30px] text-center">{guestCount} Orang</span>
                  <button
                    type="button"
                    onClick={() => setGuestCount(Math.min(6, guestCount + 1))}
                    className="w-10 h-10 rounded-full bg-brand-bg hover:bg-brand-sage/20 border border-brand-green/15 flex items-center justify-center text-brand-dark font-bold text-lg cursor-pointer transition-colors"
                  >
                    +
                  </button>
                  <span className="text-[10px] text-brand-dark/60 font-medium leading-none">Max kapasitas sesuai tipe kamar</span>
                </div>
              </div>

            </div>

            {/* Price Breakdown / Display */}
            <div className="bg-brand-green text-white border border-brand-green/10 rounded-[20px] p-6 flex flex-col justify-between">
              <div>
                <span className="text-brand-sage text-[10px] font-bold uppercase tracking-widest bg-white/10 border border-white/10 px-3.5 py-1 rounded-full flex items-center gap-1.5 w-fit">
                  <Sparkles className="w-3.5 h-3.5 text-brand-sage" />
                  Kalkulasi Instan
                </span>
                
                <div className="mt-6 flex flex-col gap-4">
                  <div className="flex justify-between items-center text-[#DAD7CD] text-xs border-b border-white/10 pb-2">
                    <span>Pilihan Kamar</span>
                    <span className="text-[#F5F7F2] font-semibold">{selectedRoomObj?.name}</span>
                  </div>
                  <div className="flex justify-between items-center text-[#DAD7CD] text-xs border-b border-white/10 pb-2">
                    <span>Tarif per Malam</span>
                    <span className="text-[#F5F7F2] font-semibold">
                      {selectedRoomObj ? formatPrice(selectedRoomObj.pricePerNight) : "Rp 0"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[#DAD7CD] text-xs border-b border-white/10 pb-2">
                    <span>Durasi Menginap</span>
                    <span className="text-brand-sage font-bold">{nights} Malam</span>
                  </div>
                  <div className="flex justify-between items-center text-[#DAD7CD] text-xs">
                    <span>Kapasitas Kamar</span>
                    <span className="text-[#F5F7F2] font-semibold">Max {selectedRoomObj?.capacity} Orang</span>
                  </div>
                </div>
              </div>

              {/* Total Display */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <span className="text-[#DAD7CD] text-xs block">Estimasi Total Biaya</span>
                <span className="text-white text-3xl sm:text-4xl font-serif font-bold tracking-tight block mt-1">
                  {formatPrice(totalCost)}
                </span>
                <span className="text-[10px] text-[#DAD7CD]/70 block mt-1">Selesai dihitung secara transparan tanpa biaya tambahan tersembunyi</span>

                {/* Submit WhatsApp Button */}
                <button
                  type="button"
                  onClick={handleSendBooking}
                  className="w-full mt-6 inline-flex items-center justify-center gap-2 bg-[#DAD7CD] hover:bg-[#EAE8E0] text-[#1B2621] font-bold uppercase tracking-wider text-xs py-4 px-6 rounded-full shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer border border-[#DAD7CD]/20"
                >
                  <Send className="w-4 h-4 text-brand-green" />
                  Ajukan Pemesanan WhatsApp
                </button>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
