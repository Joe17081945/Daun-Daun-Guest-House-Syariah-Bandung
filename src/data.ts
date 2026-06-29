import { Room, Amenity, Review, FAQItem } from "./types";

export const CONTACT_INFO = {
  name: "Daun Daun Guest House Syariah Bandung",
  address: "Jl. Cigadung Raya Barat No. 9a, Cigadung, Kec. Cibeunying Kaler, Kota Bandung, Jawa Barat 40191",
  phone: "085600167894",
  whatsapp: "6285600167894",
  mapsLink: "https://maps.app.goo.gl/QEw1tsoa2VWyvQqcA",
  instagram: "@daundaunguesthouse",
  email: "info@daundaunguesthouse.com",
};

export const AMENITIES: Amenity[] = [
  {
    id: "syariah",
    title: "Prinsip Syariah Murni",
    description: "Lingkungan yang aman, bersih, kondusif, bebas alkohol, dan tenang, khusus untuk keluarga, rombongan, dan pasangan halal.",
    iconName: "ShieldCheck",
  },
  {
    id: "wifi",
    title: "Wi-Fi Kecepatan Tinggi",
    description: "Koneksi internet tanpa batas yang cepat untuk kebutuhan bekerja (WFH) maupun hiburan keluarga.",
    iconName: "Wifi",
  },
  {
    id: "ac",
    title: "Full AC & Udara Sejuk",
    description: "Kombinasi pendingin udara modern dan sirkulasi alami udara perbukitan Cigadung Bandung yang asri.",
    iconName: "Wind",
  },
  {
    id: "shower",
    title: "Shower Air Panas",
    description: "Kamar mandi bersih dilengkapi dengan pemanas air (water heater) untuk menyegarkan badan dari dinginnya kota Bandung.",
    iconName: "Bath",
  },
  {
    id: "kitchen",
    title: "Dapur Bersama Modern",
    description: "Fasilitas dapur bersama yang lengkap dengan microwave, kulkas, kompor, dispenser air, dan peralatan masak.",
    iconName: "UtensilsCrossed",
  },
  {
    id: "parking",
    title: "Parkir Aman & Luas",
    description: "Area parkir privat yang aman, dipantau CCTV 24 jam untuk ketenangan kendaraan Anda.",
    iconName: "Car",
  },
];

export const ROOMS: Room[] = [
  {
    id: "deluxe-leaf",
    name: "Deluxe Leaf Room",
    description: "Kamar bernuansa asri dengan pemandangan taman mini. Sempurna untuk pasangan halal atau solo traveler yang mendambakan kedamaian.",
    pricePerNight: 285000,
    capacity: 2,
    bedType: "1 Queen Bed",
    size: "18 m²",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800",
    amenities: ["AC", "Smart TV", "Hot Shower", "High-Speed Wi-Fi", "Coffee & Tea Maker", "Amanah Toiletries"],
    popular: false,
  },
  {
    id: "premium-canopy",
    name: "Premium Canopy Room",
    description: "Kamar premium dengan sirkulasi udara optimal dan ranjang mewah berkualitas tinggi. Menjamin tidur malam Anda sangat lelap.",
    pricePerNight: 350000,
    capacity: 2,
    bedType: "1 King Bed",
    size: "22 m²",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=800",
    amenities: ["AC", "Smart TV 43\"", "Hot Shower", "Sajadah & Mukena", "High-Speed Wi-Fi", "Mini Fridge", "Breakfast Option"],
    popular: true,
  },
  {
    id: "family-suite",
    name: "Family Suite Emerald",
    description: "Akomodasi keluarga terbaik dengan ruang ekstra luas, area duduk santai privat, dan akses langsung ke balkon asri Bandung.",
    pricePerNight: 550000,
    capacity: 4,
    bedType: "2 Queen Beds",
    size: "36 m²",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800",
    amenities: ["AC", "Smart TV 50\" + Netflix", "Balkon Privat", "Hot Shower & Bathtub", "Sajadah & Al-Qur'an", "High-Speed Wi-Fi", "Ruang Tamu Mini"],
    popular: false,
  },
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Rian Aditya",
    rating: 5,
    comment: "Tempatnya sangat tenang, bersih, dan sesuai syariah. Parkirnya aman dan kamarnya wangi alami daun mint. Sangat direkomendasikan untuk keluarga!",
    date: "23 Juni 2026",
    roomType: "Premium Canopy Room",
  },
  {
    id: "rev-2",
    name: "Siti Rahmawati",
    rating: 5,
    comment: "Paling suka dengan suasananya yang sejuk khas Cigadung. Dapur bersamanya super lengkap, serasa di rumah sendiri. Dekat sekali ke Dago dan pusat kuliner.",
    date: "18 Juni 2026",
    roomType: "Family Suite Emerald",
  },
  {
    id: "rev-3",
    name: "Budi Santoso",
    rating: 5,
    comment: "Pelayanannya ramah sekali. Aturan syariahnya jelas membuat hati tenang tinggal di sini bersama istri. Wi-Fi kencang, lancar buat WFH sore hari.",
    date: "12 Juni 2026",
    roomType: "Deluxe Leaf Room",
  },
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Apa saja syarat menginap di Daun Daun Guest House Syariah?",
    answer: "Karena kami mengusung konsep syariah murni demi kenyamanan bersama, pasangan yang menginap wajib menunjukkan bukti pernikahan yang sah (KTP dengan alamat sama, foto buku nikah, atau foto pernikahan). Untuk keluarga atau rombongan sesama gender, tidak memerlukan syarat tersebut.",
  },
  {
    id: "faq-2",
    question: "Apakah area parkir aman untuk mobil?",
    answer: "Ya, kami menyediakan area parkir privat yang aman di dalam gerbang dan dipantau CCTV 24 jam secara non-stop, gratis untuk semua tamu.",
  },
  {
    id: "faq-3",
    question: "Bagaimana kebijakan jam check-in dan check-out?",
    answer: "Jam check-in standar kami dimulai pukul 14:00 WIB, dan check-out maksimal pukul 12:00 WIB. Early check-in atau late check-out dapat dikoordinasikan terlebih dahulu sesuai dengan ketersediaan kamar.",
  },
  {
    id: "faq-4",
    question: "Apakah diperbolehkan membawa binatang peliharaan?",
    answer: "Demi menjaga kebersihan, kenyamanan syariah, dan kesehatan seluruh tamu (terutama yang memiliki alergi), kami melarang keras membawa segala jenis binatang peliharaan ke dalam area guest house.",
  },
  {
    id: "faq-5",
    question: "Apakah disediakan sarapan?",
    answer: "Untuk tipe kamar tertentu terdapat opsi sarapan tradisional khas Bandung yang lezat, atau Anda juga dapat memesan makanan secara online dengan mudah, serta memanfaatkan dapur bersama kami yang lengkap.",
  },
];
