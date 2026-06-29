import { MapPin, Compass, Clock, Map, Phone } from "lucide-react";
import { CONTACT_INFO } from "../data";

export default function LocationMap() {
  const nearbySpots = [
    { name: "Saung Angklung Udjo", time: "8 Menit", desc: "Seni & budaya tradisional" },
    { name: "Gedung Sate & Pusat Kota", time: "10 Menit", desc: "Pusat pemerintahan & wisata sejarah" },
    { name: "Dago Culinary & Shopping", time: "12 Menit", desc: "Cafe hits & factory outlet" },
    { name: "Stasiun Kereta Bandung", time: "20 Menit", desc: "Hub transportasi utama" },
  ];

  return (
    <section id="lokasi" className="relative py-32 bg-[#DAD7CD]/15 overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-brand-sage/15 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-brand-green text-xs font-bold uppercase tracking-[0.25em]">Lokasi Strategis</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-dark tracking-tight mt-3">
            Oase Sejuk di Cigadung
          </h2>
          <p className="text-brand-dark/70 text-sm md:text-base max-w-xl mx-auto mt-4 leading-relaxed">
            Menikmati ketenangan perbukitan yang rindang di Bandung Utara, namun tetap sangat dekat dengan pusat rekreasi, kuliner, dan kebudayaan kota Bandung.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Address, Contacts & Landmarks (Glassmorphism) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-brand-green/10 rounded-[24px] p-6 sm:p-8 shadow-xl">
            <div>
              <div className="flex items-center gap-2 text-brand-dark text-xs font-bold uppercase tracking-wider mb-4">
                <MapPin className="w-4 h-4 text-brand-green" />
                Alamat Resmi
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-dark leading-snug">
                Daun Daun Guest House
              </h3>
              <p className="text-brand-dark/70 text-xs sm:text-sm mt-3 leading-relaxed">
                {CONTACT_INFO.address}
              </p>

              {/* Direct WhatsApp Call */}
              <div className="mt-5 pt-5 border-t border-brand-green/10">
                <span className="text-brand-dark/50 text-[10px] font-bold uppercase tracking-widest block mb-2">WhatsApp Admin</span>
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-brand-dark hover:text-brand-green font-mono text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-green" />
                  +62 856-0016-7894
                </a>
              </div>
            </div>

            {/* Proximity / Distance Guide */}
            <div className="mt-8 pt-6 border-t border-brand-green/10">
              <h4 className="text-brand-dark text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                <Compass className="w-4 h-4 text-brand-green" />
                Akses Destinasi Terdekat
              </h4>
              <div className="flex flex-col gap-4">
                {nearbySpots.map((spot) => (
                  <div key={spot.name} className="flex justify-between items-start gap-4 text-brand-dark">
                    <div>
                      <h5 className="text-brand-dark text-xs font-bold">{spot.name}</h5>
                      <span className="text-[10px] text-brand-dark/60">{spot.desc}</span>
                    </div>
                    <span className="text-brand-dark text-xs font-mono font-bold flex items-center gap-1 shrink-0 bg-brand-bg border border-brand-green/10 px-2.5 py-1 rounded-lg">
                      <Clock className="w-3 h-3 text-brand-green" />
                      {spot.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button to Google Maps */}
            <div className="mt-8">
              <a
                href={CONTACT_INFO.mapsLink}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-hover text-white text-xs font-bold uppercase tracking-wider py-4 rounded-full shadow-md shadow-brand-green/10 transition-all duration-300 hover:scale-[1.02] active:scale-95 border border-brand-green/10"
              >
                <Map className="w-4 h-4 text-brand-sage animate-pulse" />
                Buka Petunjuk Arah Google Maps
              </a>
            </div>

          </div>

          {/* Right Column: Embedded Real-World Google Map (Rounded 24px) */}
          <div className="lg:col-span-7 h-[350px] lg:h-auto min-h-[450px] relative rounded-[24px] overflow-hidden border border-brand-green/10 shadow-xl">
            <iframe
              title="Google Maps Daun Daun Guest House Syariah"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.026771320499!2d107.632311!3d-6.8873769999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e7b99c7b80a1%3A0x6fb247858c0df1ff!2sJl.%20Cigadung%20Raya%20Barat%20No.9a%2C%20Cigadung%2C%20Kec.%20Cibeunying%20Kaler%2C%20Kota%20Bandung%2C%20Jawa%20Barat%2040191!5e0!3m2!1sid!2sid!4v1719448888888!5m2!1sid!2sid"
              className="map-iframe absolute inset-0 w-full h-full border-0 transition-all duration-700"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
