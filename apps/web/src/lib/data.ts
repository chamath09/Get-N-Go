import ella from "@/assets/dest-ella.jpg";
import sigiriya from "@/assets/dest-sigiriya.jpg";
import mirissa from "@/assets/dest-mirissa.jpg";
import tea from "@/assets/dest-tea.jpg";
import yala from "@/assets/dest-yala.jpg";
import galle from "@/assets/dest-galle.jpg";
import vKdh from "@/assets/v-kdh.jpg";
import vSuv from "@/assets/v-suv.jpg";
import vTuk from "@/assets/v-tuktuk.jpg";
import vWag from "@/assets/v-wagonr.jpg";
import vBike from "@/assets/v-bike.jpg";
import vLux from "@/assets/v-luxury.jpg";
import type { Vehicle, VehicleCategory } from "@repo/types";

export const CONTACT = {
  phone: "+94 77 123 4567",
  phoneRaw: "+94771234567",
  whatsapp: "94771234567",
  email: "getngotours@gmail.com",
  facebook: "https://www.facebook.com/GETNGOTours?mibextid=rS40aB7S9Ucbxw6v",
  tiktok: "https://www.tiktok.com/@getngo.tours?_r=1&_t=ZS-95sudQKbAYB",
  location: "https://share.google/cqQhBxcqyJHWiUJl5",
  address: "Colombo, Sri Lanka",
};

export const destinations = [
  { slug: "ella", name: "Ella", tagline: "Misty mountains & nine arches", image: ella, region: "Hill Country" },
  { slug: "sigiriya", name: "Sigiriya", tagline: "The legendary lion rock", image: sigiriya, region: "Cultural Triangle" },
  { slug: "mirissa", name: "Mirissa", tagline: "Turquoise paradise beach", image: mirissa, region: "South Coast" },
  { slug: "nuwara-eliya", name: "Nuwara Eliya", tagline: "Endless tea hills", image: tea, region: "Hill Country" },
  { slug: "yala", name: "Yala", tagline: "Wild safari adventures", image: yala, region: "South East" },
  { slug: "galle", name: "Galle", tagline: "Colonial coastal heritage", image: galle, region: "South Coast" },
];

export const tours = [
  { slug: "south-coast-escape", name: "South Coast Escape", days: 5, price: 720, image: mirissa, highlights: ["Galle Fort","Mirissa beach","Whale watching","Yala safari"], includes: ["Private driver","4★ hotels","Daily breakfast","All transfers"] },
  { slug: "cultural-triangle", name: "Cultural Triangle", days: 4, price: 580, image: sigiriya, highlights: ["Sigiriya Rock","Dambulla cave","Polonnaruwa","Minneriya"], includes: ["Private guide","Hotels","Entry tickets","Breakfast"] },
  { slug: "hill-country-luxury", name: "Hill Country Luxury", days: 6, price: 980, image: ella, highlights: ["Kandy temple","Tea plantations","Ella train","Nine arches"], includes: ["Luxury car","Boutique stays","Train tickets","Half board"] },
  { slug: "wildlife-safari", name: "Wildlife Safari", days: 3, price: 460, image: yala, highlights: ["Yala leopards","Udawalawe elephants","Bird watching"], includes: ["4x4 safari","Park fees","Lodge stay","Meals"] },
  { slug: "ultimate-sri-lanka", name: "Ultimate Sri Lanka", days: 10, price: 1890, image: tea, highlights: ["All regions","Train journey","Beach finale","Cultural sites"], includes: ["Luxury vehicle","5★ hotels","Private guide","All meals"] },
  { slug: "honeymoon-paradise", name: "Honeymoon Paradise", days: 7, price: 1450, image: galle, highlights: ["Private villa","Sunset cruise","Spa retreat","Candle dinner"], includes: ["Romantic suites","Couples spa","Champagne","Photography"] },
];

export const vehicleCategories: VehicleCategory[] = [
  { slug: "wagon-r", name: "Wagon R", image: vWag, from: 25, description: "Compact, economical city cruiser perfect for couples and solo travelers.",
    vehicles: [
      { slug: "wagon-r-2020", name: "Suzuki Wagon R 2020", image: vWag, price: 25, passengers: 4, luggage: 2, transmission: "Auto", features: ["A/C","Bluetooth","USB","Power steering"], available: true },
      { slug: "wagon-r-stingray", name: "Wagon R Stingray", image: vWag, price: 30, passengers: 4, luggage: 2, transmission: "Auto", features: ["A/C","Reverse cam","Bluetooth","Alloy wheels"], available: true },
    ]},
  { slug: "bikes", name: "Bikes", image: vBike, from: 12, description: "Scooters and motorbikes for free-spirited beach and city exploration.",
    vehicles: [
      { slug: "scooter-125", name: "Honda Scooter 125cc", image: vBike, price: 12, passengers: 2, luggage: 1, transmission: "Auto", features: ["Helmet included","Storage","Fuel efficient"], available: true },
      { slug: "scooter-150", name: "Yamaha 150cc", image: vBike, price: 18, passengers: 2, luggage: 1, transmission: "Auto", features: ["Helmet included","Phone holder","ABS"], available: true },
    ]},
  { slug: "kdh", name: "KDH", image: vKdh, from: 75, description: "Spacious Toyota KDH vans for groups and families with luggage room.",
    vehicles: [
      { slug: "kdh-high-roof", name: "Toyota KDH High Roof", image: vKdh, price: 75, passengers: 9, luggage: 9, transmission: "Auto", features: ["A/C","Reclining seats","Wi-Fi","Luggage rack"], available: true },
      { slug: "kdh-super-gl", name: "Toyota KDH Super GL", image: vKdh, price: 85, passengers: 9, luggage: 9, transmission: "Auto", features: ["Captain seats","A/C","Wi-Fi","USB charging"], available: true },
    ]},
  { slug: "vans", name: "Vans", image: vKdh, from: 65, description: "Comfortable mid-size vans ideal for family tours across the island.",
    vehicles: [
      { slug: "noah", name: "Toyota Noah", image: vKdh, price: 65, passengers: 7, luggage: 5, transmission: "Auto", features: ["A/C","Power doors","USB","Reverse cam"], available: true },
    ]},
  { slug: "suvs", name: "SUVs", image: vSuv, from: 95, description: "Powerful SUVs for off-road adventures and premium long-distance touring.",
    vehicles: [
      { slug: "prado", name: "Toyota Land Cruiser Prado", image: vSuv, price: 120, passengers: 7, luggage: 6, transmission: "Auto", features: ["4WD","Leather","Sunroof","Premium audio"], available: true },
      { slug: "fortuner", name: "Toyota Fortuner", image: vSuv, price: 95, passengers: 7, luggage: 5, transmission: "Auto", features: ["4WD","A/C","Cruise control","Reverse cam"], available: true },
    ]},
  { slug: "luxury", name: "Luxury Vehicles", image: vLux, from: 180, description: "Chauffeur-driven Mercedes & BMW for VIP travel and special occasions.",
    vehicles: [
      { slug: "v-class", name: "Mercedes-Benz V-Class", image: vLux, price: 220, passengers: 6, luggage: 6, transmission: "Auto", features: ["Captain leather","Mini bar","Wi-Fi","Privacy glass"], available: true },
      { slug: "e-class", name: "Mercedes-Benz E-Class", image: vLux, price: 180, passengers: 3, luggage: 3, transmission: "Auto", features: ["Premium leather","Massage seats","Wi-Fi","Chauffeur"], available: true },
    ]},
  { slug: "tuk-tuk", name: "Tuk Tuk", image: vTuk, from: 15, description: "Authentic Sri Lankan three-wheeler — the iconic island experience.",
    vehicles: [
      { slug: "tuk-classic", name: "Classic Bajaj Tuk Tuk", image: vTuk, price: 15, passengers: 3, luggage: 2, transmission: "Manual", features: ["Self-drive","Speaker","Phone holder","Roof"], available: true },
    ]},
];

export const getCategory = (slug: string) => vehicleCategories.find(c => c.slug === slug);
export const getVehicle = (cat: string, slug: string) => getCategory(cat)?.vehicles.find(v => v.slug === slug);
export const getTour = (slug: string) => tours.find(t => t.slug === slug);

export const testimonials = [
  { name: "Sophie Laurent", country: "France", rating: 5, avatar: "https://i.pravatar.cc/120?img=47", text: "An absolutely magical experience. Our driver was a true gentleman and the itinerary was flawless from start to finish." },
  { name: "Marcus Weber", country: "Germany", rating: 5, avatar: "https://i.pravatar.cc/120?img=12", text: "Get N Go redefined luxury travel for us. The vehicles, the hotels, the attention to detail — everything was world-class." },
  { name: "Aiko Tanaka", country: "Japan", rating: 5, avatar: "https://i.pravatar.cc/120?img=49", text: "From Sigiriya sunrise to Mirissa sunset, every moment felt cinematic. We're already planning our return." },
  { name: "James O'Connor", country: "Australia", rating: 5, avatar: "https://i.pravatar.cc/120?img=33", text: "Honest, professional, and incredibly knowledgeable team. The tuk tuk adventure was the highlight of our trip." },
];

export const stats = [
  { value: 8500, suffix: "+", label: "Happy Travelers" },
  { value: 120, suffix: "+", label: "Curated Tours" },
  { value: 45, suffix: "+", label: "Premium Vehicles" },
  { value: 9, suffix: ".8", label: "Average Rating" },
];

export const galleryItems = [
  { src: mirissa, category: "Beaches", title: "Mirissa" },
  { src: yala, category: "Wildlife", title: "Yala safari" },
  { src: ella, category: "Adventure", title: "Nine Arches" },
  { src: tea, category: "Adventure", title: "Tea country" },
  { src: galle, category: "Culture", title: "Galle Fort" },
  { src: sigiriya, category: "Culture", title: "Sigiriya" },
  { src: vLux, category: "Luxury", title: "V-Class" },
  { src: vSuv, category: "Vehicles", title: "Land Cruiser" },
  { src: vTuk, category: "Vehicles", title: "Tuk Tuk" },
];

export const blogPosts = [
  { slug: "10-days-itinerary", title: "The Perfect 10-Day Sri Lanka Itinerary", excerpt: "A cinematic journey from ancient cities to turquoise coastlines.", image: ella, date: "May 12, 2026", category: "Itineraries" },
  { slug: "yala-safari-guide", title: "Yala Safari: A Photographer's Guide", excerpt: "When to go, what to bring, and how to spot the elusive leopard.", image: yala, date: "Apr 28, 2026", category: "Wildlife" },
  { slug: "south-coast-beaches", title: "5 Hidden Beaches on the South Coast", excerpt: "Beyond Mirissa — the bays only locals know.", image: mirissa, date: "Apr 14, 2026", category: "Beaches" },
  { slug: "tea-country-train", title: "Riding the Tea Country Train", excerpt: "The world's most scenic rail journey, demystified.", image: tea, date: "Mar 30, 2026", category: "Culture" },
];

export const faqs = [
  { q: "How do I book a tour or vehicle?", a: "Just hit the Book Now button on any tour or vehicle, or message us on WhatsApp. We confirm within 2 hours." },
  { q: "Are your drivers English-speaking?", a: "Yes — every chauffeur speaks fluent English, and many also speak German, French, or Japanese on request." },
  { q: "Can I customize my itinerary?", a: "Absolutely. Every tour is fully tailored. Tell us your interests, pace, and budget — we'll craft your perfect journey." },
  { q: "What payment methods do you accept?", a: "Bank transfer, all major credit cards, and PayPal. A 20% deposit secures your booking." },
  { q: "Do you offer airport pickup?", a: "Yes — complimentary on all tours over 3 days. Otherwise it's a flat USD 35 from Colombo airport (CMB)." },
];
