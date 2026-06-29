import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, MessageSquarePlus, CheckCircle2, User } from "lucide-react";
import { REVIEWS } from "../data";
import { Review } from "../types";

export default function ReviewSection() {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [roomType, setRoomType] = useState("Premium Canopy Room");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newReview: Review = {
      id: `custom-rev-${Date.now()}`,
      name,
      rating,
      comment,
      date: "Hari Ini",
      roomType,
    };

    setReviewsList([newReview, ...reviewsList]);
    setSubmitted(true);
    setName("");
    setComment("");
    setRating(5);

    setTimeout(() => {
      setSubmitted(false);
      setShowForm(false);
    }, 2000);
  };

  return (
    <section id="ulasan" className="relative py-32 bg-brand-bg overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-10 w-80 h-80 bg-brand-sage/10 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-brand-green text-xs font-bold uppercase tracking-[0.25em]">Cerita Tamu Kami</span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-dark tracking-tight mt-3">
              Buku Tamu & Ulasan
            </h2>
            <p className="text-brand-dark/70 text-sm md:text-base mt-3 leading-relaxed max-w-md">
              Kisah nyata dan kehangatan pengalaman menginap para keluarga tercinta di Daun Daun Guest House.
            </p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="inline-flex items-center gap-2 bg-white hover:bg-brand-bg text-brand-dark text-xs font-bold uppercase tracking-wider py-3.5 px-6 rounded-full border border-brand-green/15 cursor-pointer self-start sm:self-auto transition-transform active:scale-95 shadow-sm"
          >
            <MessageSquarePlus className="w-4 h-4 text-brand-green" />
            Tulis Ulasan Baru
          </button>
        </div>

        {/* Dynamic Add Review Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden mb-12"
            >
              <div className="bg-white border border-brand-green/10 rounded-[24px] p-6 sm:p-8 shadow-xl text-brand-dark">
                {submitted ? (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center justify-center py-8 text-center"
                  >
                    <CheckCircle2 className="w-12 h-12 text-brand-green mb-3" />
                    <h3 className="font-serif text-lg font-bold text-brand-dark">Terima Kasih Banyak!</h3>
                    <p className="text-brand-dark/70 text-xs mt-1">Ulasan tulus Anda telah berhasil ditambahkan ke dalam buku tamu kami.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <h3 className="font-serif text-lg font-bold text-brand-dark">Bagikan Pengalaman Menginap Anda</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-brand-dark/70 text-[10px] font-bold uppercase tracking-wider">Nama Lengkap</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Contoh: Ahmad Fauzi"
                          className="w-full bg-brand-bg border border-brand-green/15 text-brand-dark rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-brand-green"
                        />
                      </div>

                      {/* Room Type select */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-brand-dark/70 text-[10px] font-bold uppercase tracking-wider">Tipe Kamar yang Ditempati</label>
                        <select
                          value={roomType}
                          onChange={(e) => setRoomType(e.target.value)}
                          className="w-full bg-brand-bg border border-brand-green/15 text-brand-dark rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-brand-green"
                        >
                          <option>Deluxe Leaf Room</option>
                          <option>Premium Canopy Room</option>
                          <option>Family Suite Emerald</option>
                        </select>
                      </div>
                    </div>

                    {/* Star Rating Select */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-brand-dark/70 text-[10px] font-bold uppercase tracking-wider">Berikan Rating Bintang</label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            className="text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                          >
                            <Star
                              className={`w-6 h-6 ${star <= rating ? "fill-amber-400 text-amber-400" : "text-brand-dark/20"}`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Comment text */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-brand-dark/70 text-[10px] font-bold uppercase tracking-wider">Komentar / Ulasan Anda</label>
                      <textarea
                        required
                        rows={3}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Tuliskan ulasan jujur tentang fasilitas, kebersihan, atau pelayanan kami..."
                        className="w-full bg-brand-bg border border-brand-green/15 text-brand-dark rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-brand-green resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-hover text-white text-xs font-bold uppercase tracking-wider py-3.5 px-6 rounded-xl cursor-pointer self-end shadow-md transition-all duration-300"
                    >
                      Kirim Ulasan Sekarang
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews List with Custom Enter Transitions */}
        <div className="flex flex-col gap-6">
          <AnimatePresence>
            {reviewsList.map((rev) => (
              <motion.div
                key={rev.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white border border-brand-green/10 rounded-[20px] p-6 shadow-sm"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-bg flex items-center justify-center text-brand-green border border-brand-green/10 shadow-inner">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-bold text-brand-dark">{rev.name}</h4>
                      <span className="text-[10px] text-brand-green font-semibold">{rev.roomType}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < rev.rating ? "text-amber-400 fill-amber-400" : "text-brand-dark/15"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[9px] text-brand-dark/50 mt-1">{rev.date}</span>
                  </div>
                </div>
                <p className="text-brand-dark/80 text-xs sm:text-sm mt-4 leading-relaxed italic">
                  “ {rev.comment} ”
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
