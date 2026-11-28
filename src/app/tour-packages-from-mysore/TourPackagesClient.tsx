"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  MapPin,
  Car,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Sparkles,
  Phone,
  CalendarCheck,
  Users,
  Compass,
  Luggage,
} from "lucide-react";

type Circuit = {
  id: string;
  category: "all" | "coorg" | "ooty" | "kerala" | "mysore" | "goa" | "north-india";
  name: string;
  tagline: string;
  suggestedDuration: string;
  distance: string;
  route: string;
  description: string;
  highlights: string[];
  vehicle: string;
  bestFor: string;
  destinationLink: string;
  destinationAnchorName: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
};

const circuits: Circuit[] = [
  {
    id: "coorg",
    category: "coorg",
    name: "Coorg Coffee Hills Tour Package from Mysore",
    tagline: "Misty Plantations, Waterfalls & Elephant Sanctuary",
    suggestedDuration: "Suggested 2 to 3 Days",
    distance: "~120 km from Mysore",
    route: "Mysore → Kushalnagar → Madikeri → Abbey Falls → Raja's Seat → Dubare → Mysore",
    description:
      "One of the most loved holiday getaways from Mysore. Journey past lush ginger fields into Kodagu's verdant coffee hills. Visit the Tibetan Golden Temple at Bylakuppe, watch elephants bathe at Dubare River Camp, take in golden sunsets from Raja's Seat, and unwind amidst aromatic private coffee estates.",
    highlights: [
      "Bylakuppe Namdroling Monastery (Golden Temple)",
      "Dubare Elephant Camp & Kaveri River rafting",
      "Abbey Falls & Raja's Seat sunset viewpoint",
      "Madikeri Fort & Omkareshwara Temple",
      "Private coffee & spice plantation strolls",
    ],
    vehicle: "AC Sedan (2–4 Pax) or SUV (Ertiga / Innova for Families)",
    bestFor: "Couples, Families & Weekend Nature Escapes",
    destinationLink: "/destinations#karnataka",
    destinationAnchorName: "Karnataka Destinations",
    image: "/images/mysore-palace.webp",
    imageAlt: "Coorg Coffee Hills tour package from Mysore - coffee plantations and hill station getaways",
    whatsappMessage:
      "Hi Krupa! I would like to enquire about a customized Coorg Tour Package from Mysore. Please share sample itineraries and vehicle options.",
  },
  {
    id: "ooty",
    category: "ooty",
    name: "Ooty & Nilgiris Tour Package from Mysore",
    tagline: "Bandipur Forest Drive, Queen of Hill Stations & Toy Train",
    suggestedDuration: "Suggested 2 to 3 Days",
    distance: "~125 km via Bandipur",
    route: "Mysore → Bandipur National Park → Mudumalai/Gudalur → Ooty → Coonoor → Mysore",
    description:
      "Experience the legendary drive through Bandipur Tiger Reserve into the blue Nilgiri Mountains. Enjoy cool mountain air, the sprawling Government Botanical Gardens, Doddabetta Peak, serene boating at Ooty Lake, and the UNESCO heritage Nilgiri Mountain Toy Train ride to Coonoor.",
    highlights: [
      "Scenic wildlife drive through Bandipur & Mudumalai",
      "Government Botanical Garden & Rose Garden",
      "Doddabetta Peak — highest point in the Nilgiris",
      "Ooty Lake boating & peaceful pine forests",
      "Coonoor Sim's Park & Nilgiri Toy Train experience",
    ],
    vehicle: "Private AC Sedan, Ertiga, or Innova with experienced hill-climbing chauffeur",
    bestFor: "Honeymooners, Hill Station Lovers & Family Getaways",
    destinationLink: "/destinations#tamil-nadu",
    destinationAnchorName: "Tamil Nadu & Ooty Destinations",
    image: "/images/tamilnadu.webp",
    imageAlt: "Ooty Nilgiris tour package from Mysore - tea hills and botanical gardens",
    whatsappMessage:
      "Hi Krupa! I would like to enquire about an Ooty and Nilgiris Tour Package from Mysore. Please share itinerary details and cab arrangements.",
  },
  {
    id: "kerala",
    category: "kerala",
    name: "Wayanad & Kerala Backwaters Tour Package from Mysore",
    tagline: "Prehistoric Caves, Tea Valleys & Houseboat Serenity",
    suggestedDuration: "Suggested 3 to 5 Days",
    distance: "~130 km to Wayanad",
    route: "Mysore → Wayanad (Edakkal & Banasura) → Munnar Hills → Alleppey Houseboat → Mysore/Cochin Drop",
    description:
      "Starting right from your doorstep in Mysuru, cross the Western Ghats into God's Own Country. Explore the ancient petroglyphs at Edakkal Caves and Asia's second-largest earth dam in Wayanad, continue towards the mist-covered tea gardens of Munnar, and conclude with an overnight traditional houseboat cruise on Alleppey's backwaters.",
    highlights: [
      "Edakkal Caves prehistoric stone carvings",
      "Banasura Sagar Dam & Pookode natural lake",
      "Munnar rolling tea plantations & Mattupetty Dam",
      "Alleppey private houseboat cruise with authentic Kerala meals",
      "Doorstep pick-up & flexible drop options (Mysore or Cochin)",
    ],
    vehicle: "AC Sedan, Innova Crysta, or 12/17-Seater Tempo Traveller for groups",
    bestFor: "Rejuvenation Vacations, Honeymoons & Extended Family Trips",
    destinationLink: "/destinations#kerala",
    destinationAnchorName: "Kerala Destinations",
    image: "/images/kerala.webp",
    imageAlt: "Kerala and Wayanad tour package from Mysore - tea hills and Alleppey backwater houseboats",
    whatsappMessage:
      "Hi Krupa! I would like to plan a Kerala and Wayanad Tour Package from Mysore. Please share a day-wise itinerary and quote.",
  },
  {
    id: "mysore",
    category: "mysore",
    name: "Mysore Local Sightseeing & Heritage Tour Package",
    tagline: "Royal Palaces, Chamundi Hills, Srirangapatna & Gardens",
    suggestedDuration: "Suggested 1 to 2 Days",
    distance: "Mysore City & Srirangapatna Circuit",
    route: "Mysore City → Mysore Palace → Chamundi Hill → Zoo → St. Philomena's → Srirangapatna → Brindavan Gardens",
    description:
      "Immerse yourself in the royal legacy of Mysuru. Discover the majestic illuminated Mysore Palace, offer prayers at the historic Sri Chamundeshwari Temple atop Chamundi Hills, admire Gothic architecture at St. Philomena's Cathedral, explore Tipu Sultan's summer palace in Srirangapatna, and watch the dancing musical fountains at Brindavan Gardens.",
    highlights: [
      "Grand Mysore Palace (Amba Vilas) guided heritage walk",
      "Sri Chamundeshwari Temple & panoramic Chamundi Viewpoint",
      "Sri Chamarajendra Zoological Gardens (Mysore Zoo)",
      "Historic Srirangapatna — Tipu Sultan Summer Palace & Gumbaz",
      "KRS Dam & illuminated musical fountains at Brindavan Gardens",
    ],
    vehicle: "Comfortable AC Sedan or SUV with Mysuru Railway Station / Hotel Pick-up",
    bestFor: "First-time Visitors, Heritage Enthusiasts & Day Excursionists",
    destinationLink: "/destinations#karnataka",
    destinationAnchorName: "Mysore & Karnataka Destinations",
    image: "/images/mysore-palace.webp",
    imageAlt: "Mysore local sightseeing and heritage tour package - Mysore Palace illumination",
    whatsappMessage:
      "Hi Krupa! I would like to book a Mysore Local Sightseeing Tour Package. Please provide pick-up details and package options.",
  },
  {
    id: "goa",
    category: "goa",
    name: "Goa Coastal Holiday Package from Mysore",
    tagline: "Sun-Kissed Beaches, Heritage Churches & Sunset Cruises",
    suggestedDuration: "Suggested 3 to 5 Days",
    distance: "Outstation Road Circuit or Rail/Air Transfer",
    route: "Mysore → Coastal Karnataka / Goa (Baga, Calangute, Palolem, Old Goa) → Mysore",
    description:
      "Escape to the golden beaches and colonial charm of Goa. Whether you prefer an adventurous road journey through coastal Karnataka or relaxing air/rail connections coordinated by G K JOURNEYS, enjoy lively water sports in North Goa, pristine white-sand serenity in South Goa, and 16th-century Portuguese cathedrals in Old Goa.",
    highlights: [
      "Calangute, Baga & Anjuna beach water sports",
      "Peaceful South Goa stretches (Palolem, Benaulim, Colva)",
      "UNESCO World Heritage Basilica of Bom Jesus & Se Cathedral",
      "Mandovi River sunset cruise & authentic Goan coastal dining",
      "Verified couple-friendly and family beachfront resort stays",
    ],
    vehicle: "Outstation SUV or Train/Flight Coordination with Local Goan Chauffeur",
    bestFor: "Friends Groups, Couples, Honeymoons & Beach Vacations",
    destinationLink: "/destinations#goa",
    destinationAnchorName: "Goa Destinations",
    image: "/images/goa.webp",
    imageAlt: "Goa coastal holiday tour package from Mysore - tropical beaches and coastal resorts",
    whatsappMessage:
      "Hi Krupa! I would like to plan a Goa Holiday Tour Package from Mysore. Please share stay options and travel coordination.",
  },
  {
    id: "north-india",
    category: "north-india",
    name: "Rajasthan & North India Tour Package from Mysore",
    tagline: "Royal Palaces, Golden Triangle & Himalayan Vistas",
    suggestedDuration: "Suggested 5 to 8 Days",
    distance: "Flight / Rail from Mysore & Bangalore",
    route: "Mysore Departure → Jaipur → Jodhpur/Udaipur → Golden Triangle (Delhi/Agra)",
    description:
      "For travelers from Mysore desiring India's grandest historical wonders, G K JOURNEYS coordinates end-to-end holidays. Explore Jaipur's Amber Fort, cruise Lake Pichola in Udaipur, marvel at the Taj Mahal at sunrise, and experience regal desert havelis. We handle flight bookings, local chauffeurs, and handpicked boutique heritage hotels.",
    highlights: [
      "Jaipur Amber Fort, City Palace & Hawa Mahal",
      "Udaipur romantic Lake Pichola boat ride & Jag Mandir",
      "Agra iconic Taj Mahal sunrise view & Agra Fort",
      "Curated boutique heritage havelis & royal dining experiences",
      "Seamless door-to-door flight, train, and private cab coordination",
    ],
    vehicle: "Complete Package: Flights/Trains + Dedicated Private Chauffeur at Destination",
    bestFor: "Grand Family Vacations, Cultural Explorers & Heritage Lovers",
    destinationLink: "/destinations#north-india",
    destinationAnchorName: "North India Destinations",
    image: "/images/northindia.webp",
    imageAlt: "Rajasthan and North India tour package from Mysore - royal palaces and Golden Triangle",
    whatsappMessage:
      "Hi Krupa! I would like to enquire about a North India or Rajasthan Tour Package from Mysore. Please share package details and flight options.",
  },
];

const travelStyles = [
  {
    icon: Users,
    title: "Family Vacations",
    description:
      "Unhurried pacing designed for children and seniors, spacious SUVs with luggage space, verified family-friendly stays, and child-safe sightseeing stops.",
  },
  {
    icon: Sparkles,
    title: "Honeymoon & Couples",
    description:
      "Romantic getaways in Coorg coffee estates, Ooty tea gardens, and private Alleppey backwater houseboats with candlelight arrangements and scenic privacy.",
  },
  {
    icon: Compass,
    title: "Friends & Group Getaways",
    description:
      "Cost-effective outstation trips with 12 to 17-seater Tempo Travellers, adventure trails, trekking routes, and lively coastal getaways in Goa or Gokarna.",
  },
  {
    icon: CalendarCheck,
    title: "Corporate & Team Outings",
    description:
      "Punctual executive transfers, resort team retreats in Wayanad and Coorg, tailored team building schedules, and formal business billing.",
  },
  {
    icon: MapPin,
    title: "Mysore Sightseeing & Transit",
    description:
      "Convenient doorstep pick-up from Mysore Railway Station or Mysore Airport, full-day palace and Brindavan Gardens tours for travelers on tight schedules.",
  },
];

const vehicleFleet = [
  {
    name: "AC Sedan",
    models: "Swift Dzire, Toyota Etios",
    capacity: "2 to 4 Passengers",
    luggage: "2–3 Large Bags",
    idealFor: "Couples, small families, and budget-conscious weekend getaways.",
    features: ["Clean sanitized interiors", "Air-conditioned", "Experienced local driver", "All tolls & parking included in quote"],
  },
  {
    name: "Premium SUV",
    models: "Maruti Ertiga, Toyota Innova / Crysta",
    capacity: "4 to 7 Passengers",
    luggage: "4–5 Medium Bags",
    idealFor: "Families, mountain hill climbs (Coorg, Ooty, Wayanad), and longer journeys.",
    features: ["Spacious legroom", "Smooth hill-climbing suspension", "Dual AC vents", "Safety certified with highway experience"],
  },
  {
    name: "Tempo Traveller",
    models: "12-Seater & 17-Seater Executive",
    capacity: "8 to 17 Passengers",
    luggage: "Dedicated Luggage Carrier",
    idealFor: "Joint families, pilgrimage tours, student groups, and corporate teams.",
    features: ["Pushback reclining seats", "High roof with wide gangway", "Audio/PA system", "Uniformed outstation chauffeur"],
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Share Your Vision",
    description:
      "Tell us your travel dates, preferred destinations (Coorg, Ooty, Kerala, etc.), traveler count, and stay preferences via WhatsApp or call.",
  },
  {
    step: "02",
    title: "Custom Itinerary & Honest Quote",
    description:
      "Founder Krupa P Murthy designs a balanced, day-by-day plan with transparent vehicle, fuel, driver allowance, and stay details.",
  },
  {
    step: "03",
    title: "Confirm & Reserve",
    description:
      "Review the proposal, adjust any timing or stops to your liking, and confirm. Your dates, verified vehicle, and rooms are locked in.",
  },
  {
    step: "04",
    title: "Travel With Peace of Mind",
    description:
      "Your private chauffeur arrives promptly at your doorstep. Krupa stays directly available on WhatsApp throughout your journey until you return safely.",
  },
];

const faqs = [
  {
    question: "What tour packages from Mysore are most popular?",
    answer:
      "The most popular tour packages departing from Mysore include Coorg (2–3 days, ~120 km), Ooty and the Nilgiris (2–3 days, ~125 km via Bandipur), Wayanad and Kerala backwaters (3–5 days, ~130 km), and local Mysore heritage sightseeing (1–2 days). We also customize longer tours to Goa, Tamil Nadu temple circuits, and North India.",
  },
  {
    question: "Are tour packages from Mysore fixed or customizable?",
    answer:
      "Every tour package with G K JOURNEYS is 100% customizable. We do not force rigid bus schedules or standard templates. You can adjust the trip duration, add or remove destinations, pick your preferred vehicle type (Sedan, SUV, or Tempo Traveller), and choose accommodations that suit your comfort and budget.",
  },
  {
    question: "What vehicles are available for outstation tours from Mysore?",
    answer:
      "G K JOURNEYS coordinates comfortable, commercially licensed, sanitized private vehicles with professional chauffeurs: AC Sedans (Swift Dzire, Toyota Etios) for 2–4 travelers, premium SUVs (Maruti Ertiga, Toyota Innova / Crysta) for 4–7 travelers, and 12-to-17-seater Tempo Travellers for larger family and corporate groups.",
  },
  {
    question: "How is the pricing for a tour package calculated?",
    answer:
      "We practice transparent, honest pricing with zero hidden surcharges. Quotes are calculated based on your travel dates, group size, chosen vehicle category, and accommodation tier. Every quote clearly specifies vehicle kilometers, toll charges, parking, driver allowances, and hotel arrangements upfront.",
  },
  {
    question: "Can you provide pick-up and drop from Mysore Railway Station or Mysore Airport?",
    answer:
      "Yes. We arrange prompt, doorstep or arrival pick-ups and drops from Mysore Railway Station, Mysuru Airport, local hotels in Mysore, or Bangalore Airport (KIA) for your convenience.",
  },
  {
    question: "How do I book a tour package with G K JOURNEYS?",
    answer:
      "Booking is straightforward. Reach out directly to founder Krupa P Murthy via WhatsApp or call at +91 78920 50273, or submit our contact form. We discuss your preferences, share a customized day-by-day itinerary with transparent pricing, and confirm your booking.",
  },
];

export default function TourPackagesClient() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const filteredCircuits =
    activeCategory === "all"
      ? circuits
      : circuits.filter((c) => c.category === activeCategory);

  return (
    <div className="pb-20 bg-[#FAF9F6]">
      {/* ── Page Hero ── */}
      <section className="relative h-[56vh] min-h-[440px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/bg.webp"
            alt="Tour Packages from Mysore - G K JOURNEYS customized holiday planning across Karnataka, Kerala, Tamil Nadu and India"
            fill
            priority
            sizes="100vw"
            quality={85}
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/30" />

        <div className="relative z-10 container mx-auto px-4 lg:px-8 pb-12">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-xs text-white/70">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-white font-medium" aria-current="page">
                Tour Packages from Mysore
              </li>
            </ol>
          </nav>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-bold tracking-widest uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A227]" />
            G K JOURNEYS · Tour Packages from Mysore
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight max-w-4xl font-serif">
            Customized Tour Packages from Mysore
          </h1>

          <p className="text-white/85 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed mb-6 font-light">
            Explore handpicked holiday circuits from Mysore with personalized day-wise itineraries, verified stays, dedicated private chauffeurs, and direct founder planning by Krupa P Murthy.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#sample-circuits"
              className="inline-flex items-center gap-2 bg-[#0F8B73] hover:bg-[#0B5D4D] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 rounded-full shadow-lg transition-all duration-300"
            >
              Explore Sample Circuits <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/917892050273?text=Hi%20Krupa%2C%20I%20would%20like%20to%20plan%20a%20customized%20tour%20package%20from%20Mysore"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/20 hover:bg-white hover:text-gray-900 text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 rounded-full backdrop-blur-md border border-white/30 transition-all duration-300"
            >
              <Phone className="w-4 h-4 text-[#25D366]" /> Plan On WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── Trust Pillars Bar ── */}
      <section className="bg-white border-b border-gray-100 shadow-sm relative z-20">
        <div className="container mx-auto px-4 lg:px-8 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="flex flex-col items-center justify-center p-2">
              <span className="text-lg mb-1">📍</span>
              <p className="text-xs font-bold text-gray-900 uppercase tracking-wide">Based in Mysuru</p>
              <p className="text-[11px] text-gray-500 font-light">Bogadi 2nd Stage North</p>
            </div>
            <div className="flex flex-col items-center justify-center p-2">
              <span className="text-lg mb-1">🚗</span>
              <p className="text-xs font-bold text-gray-900 uppercase tracking-wide">Sanitized Private Fleet</p>
              <p className="text-[11px] text-gray-500 font-light">Sedan, Ertiga, Innova &amp; Tempo</p>
            </div>
            <div className="flex flex-col items-center justify-center p-2">
              <span className="text-lg mb-1">🏨</span>
              <p className="text-xs font-bold text-gray-900 uppercase tracking-wide">Verified Stays</p>
              <p className="text-[11px] text-gray-500 font-light">Family, couple &amp; group resorts</p>
            </div>
            <div className="flex flex-col items-center justify-center p-2">
              <span className="text-lg mb-1">💬</span>
              <p className="text-xs font-bold text-gray-900 uppercase tracking-wide">Direct Founder Care</p>
              <p className="text-[11px] text-gray-500 font-light">End-to-end Krupa P Murthy</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Intro Narrative ── */}
      <section className="container mx-auto px-4 lg:px-8 pt-16 pb-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-primary text-xs font-bold tracking-widest uppercase block mb-2">
            Tailored Journeys from the Cultural Capital
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-serif">
            Why Mysore Is the Perfect Starting Point for Your South India Holiday
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-light">
            Nestled at the foothills of Chamundi Hills, Mysore offers direct access to the coffee slopes of Coorg, the wildlife sanctuaries of Bandipur and Nagarhole, the misty heights of Ooty, and the serene backwaters of Kerala. Rather than booking rigid mass tours, G K JOURNEYS crafts custom itineraries shaped around your personal pace, family requirements, and preferred vehicle.
          </p>
        </div>
      </section>

      {/* ── Sample Circuits Section ── */}
      <section id="sample-circuits" className="container mx-auto px-4 lg:px-8 py-10 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-gray-200 pb-5">
          <div>
            <span className="text-primary text-xs font-bold tracking-widest uppercase block mb-1">
              Popular Routes &amp; Sample Itineraries
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-serif">
              Sample Tour Packages from Mysore
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              *All durations and routes shown below are sample suggestions and can be customized to your exact travel dates.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "all", label: "All Circuits" },
              { id: "coorg", label: "Coorg" },
              { id: "ooty", label: "Ooty" },
              { id: "kerala", label: "Kerala & Wayanad" },
              { id: "mysore", label: "Mysore Sightseeing" },
              { id: "goa", label: "Goa" },
              { id: "north-india", label: "North India" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as Circuit["category"])}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  activeCategory === tab.id
                    ? "bg-[#0F8B73] text-white shadow-sm"
                    : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Circuit Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredCircuits.map((circuit, index) => (
              <motion.article
                key={circuit.id}
                id={circuit.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col"
              >
                {/* Card Image */}
                <div className="relative h-56 w-full overflow-hidden group">
                  <Image
                    src={circuit.image}
                    alt={circuit.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Duration Badge */}
                  <div className="absolute top-3 left-3 bg-[#123A67]/90 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/20 flex items-center gap-1 shadow-sm">
                    <Clock className="w-3 h-3 text-[#C9A227]" />
                    <span>{circuit.suggestedDuration}</span>
                  </div>

                  {/* Distance Badge */}
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-[11px] font-medium px-2 py-0.5 rounded-full border border-white/15">
                    {circuit.distance}
                  </div>

                  {/* Card Title on Image */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[#C9A227] text-[10px] font-bold tracking-widest uppercase block mb-0.5">
                      {circuit.tagline}
                    </span>
                    <h3 className="text-white text-lg font-bold font-serif leading-snug">
                      {circuit.name}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Route breadcrumb */}
                    <div className="bg-gray-50 border border-gray-100 rounded-lg p-2.5 mb-4 text-[11px] text-gray-700 flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-gray-900 block">Suggested Route:</span>
                        <span className="font-light leading-relaxed">{circuit.route}</span>
                      </div>
                    </div>

                    <p className="text-gray-600 text-xs sm:text-sm font-light leading-relaxed mb-4">
                      {circuit.description}
                    </p>

                    {/* Highlights */}
                    <div className="mb-4">
                      <h4 className="text-[11px] font-bold text-gray-900 uppercase tracking-wider mb-2">
                        Key Circuit Highlights:
                      </h4>
                      <ul className="space-y-1.5">
                        {circuit.highlights.map((h, i) => (
                          <li key={i} className="text-xs text-gray-600 flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0F8B73] flex-shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Recommended Vehicle */}
                    <div className="pt-3 border-t border-gray-100 mb-4 text-xs">
                      <div className="flex items-center gap-1.5 text-gray-800 font-medium mb-1">
                        <Car className="w-3.5 h-3.5 text-primary" />
                        <span>Recommended Fleet:</span>
                      </div>
                      <p className="text-[11px] text-gray-500 pl-5">{circuit.vehicle}</p>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="pt-4 border-t border-gray-100 space-y-2">
                    <a
                      href={`https://wa.me/917892050273?text=${encodeURIComponent(circuit.whatsappMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-xl shadow-sm hover:shadow transition-all"
                    >
                      <Phone className="w-3.5 h-3.5" /> Enquire on WhatsApp
                    </a>

                    <div className="flex items-center justify-between text-[11px] pt-1">
                      <span className="text-gray-400">Custom quotes on dates</span>
                      <Link
                        href={circuit.destinationLink}
                        className="text-primary hover:text-secondary font-semibold inline-flex items-center gap-1 transition-colors"
                      >
                        View {circuit.destinationAnchorName} <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* ── Travel Styles / Themes Section ── */}
      <section className="container mx-auto px-4 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-primary text-xs font-bold tracking-widest uppercase block mb-2">
            Tailored to Your Group
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 font-serif mb-3">
            Tour Packages for Every Travel Style
          </h2>
          <p className="text-gray-600 text-sm sm:text-base font-light">
            Whether traveling as a couple celebrating an anniversary, a family with elders and youngsters, or a corporate group seeking a team retreat, we tailor vehicle pace, hotel choices, and meal schedules.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {travelStyles.map((style, idx) => {
            const Icon = style.icon;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2 font-serif">{style.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                  {style.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Vehicle Fleet & Transport Section ── */}
      <section className="bg-white py-16 border-y border-gray-100">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-primary text-xs font-bold tracking-widest uppercase block mb-2">
              Comfort on the Western Ghats &amp; Highways
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 font-serif mb-3">
              Fleet Options for Outstation Tours from Mysore
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-light">
              Your comfort and road safety are paramount. All vehicles coordinated by G K JOURNEYS are commercially registered, clean, and piloted by courteous local chauffeurs who know South India&apos;s hill passes inside out.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {vehicleFleet.map((v, i) => (
              <div
                key={i}
                className="bg-[#FAF9F6] p-6 rounded-2xl border border-gray-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-gray-900 font-serif">{v.name}</h3>
                    <span className="text-[11px] font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
                      {v.capacity}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-gray-700 mb-1">{v.models}</p>
                  <p className="text-xs text-gray-500 mb-3 flex items-center gap-1">
                    <Luggage className="w-3.5 h-3.5 text-gray-400" />
                    Luggage: {v.luggage}
                  </p>
                  <p className="text-xs text-gray-600 font-light leading-relaxed mb-4">
                    {v.idealFor}
                  </p>
                  <ul className="space-y-1.5 text-xs text-gray-600 mb-4">
                    {v.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-3 border-t border-gray-200">
                  <a
                    href="https://wa.me/917892050273?text=Hi%20Krupa%2C%20I%20would%20like%20to%20enquire%20about%20vehicle%20options%20for%20our%20tour%20package%20from%20Mysore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#0F8B73] hover:text-[#0B5D4D] inline-flex items-center gap-1"
                  >
                    Check Availability <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 text-center max-w-2xl mx-auto">
            <h4 className="text-sm font-bold text-gray-900 mb-1">
              Zero Hidden Charges · Honest Pricing Transparency
            </h4>
            <p className="text-xs text-gray-600 font-light leading-relaxed">
              Every quotation provided by G K JOURNEYS clearly itemizes vehicle hire, driver allowances (bata), anticipated toll gates, and parking fees. There are no sudden surprises on the road.
            </p>
          </div>
        </div>
      </section>

      {/* ── How It Works Section ── */}
      <section className="container mx-auto px-4 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-primary text-xs font-bold tracking-widest uppercase block mb-2">
            Simple, Personalized Planning
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 font-serif mb-3">
            How to Book Your Tour Package from Mysore
          </h2>
          <p className="text-gray-600 text-sm sm:text-base font-light">
            Planning your dream holiday shouldn&apos;t be stressful. Here is how founder Krupa P Murthy makes your journey effortless from start to finish.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {howItWorks.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative flex flex-col justify-between"
            >
              <div>
                <span className="text-3xl font-extrabold text-primary/20 font-serif block mb-2">
                  {item.step}
                </span>
                <h3 className="text-base font-bold text-gray-900 mb-2 font-serif">{item.title}</h3>
                <p className="text-xs text-gray-600 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Frequently Asked Questions ── */}
      <section className="container mx-auto px-4 lg:px-8 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-primary text-xs font-bold tracking-widest uppercase block mb-2">
              Have Questions?
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 font-serif mb-3">
              Frequently Asked Questions About Tour Packages from Mysore
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm font-light">
              Common questions answered directly by Krupa P Murthy, Founder &amp; Travel Planner.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-serif text-sm sm:text-base font-bold text-gray-900 hover:text-primary transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-gray-500 transition-transform duration-300 flex-shrink-0 ${
                        isOpen ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-gray-600 font-light leading-relaxed border-t border-gray-100 pt-3">
                          {faq.answer}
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

      {/* ── Closing CTA Banner ── */}
      <section className="container mx-auto px-4 lg:px-8 pt-8 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[2rem] overflow-hidden"
        >
          <div className="absolute inset-0">
            <Image
              src="/images/bg.webp"
              alt="G K JOURNEYS - Plan your customized tour package from Mysore"
              fill
              sizes="100vw"
              quality={80}
              className="object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B5D4D]/95 via-[#0B5D4D]/90 to-transparent" />

          <div className="relative z-10 p-8 sm:p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="text-white/70 font-bold text-[10px] tracking-[0.22em] uppercase block mb-3">
                Ready to Start Your Journey?
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-white mb-3 leading-tight">
                Plan Your Customized Tour Package from Mysore Today
              </h2>
              <p className="text-white/80 text-xs sm:text-sm font-light leading-relaxed mb-4">
                Reach out to founder Krupa P Murthy for a personalized itinerary, vehicle recommendations, and transparent pricing tailored to your vacation.
              </p>
              <div className="flex flex-wrap gap-2 text-xs text-white/70 font-light">
                <span>📍 Bogadi 2nd Stage North, Mysuru</span>
                <span>•</span>
                <span>📞 +91 78920 50273</span>
                <span>•</span>
                <span>MSME Registered</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0 w-full sm:w-auto">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#0B5D4D] font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300 text-center"
              >
                Send Trip Inquiry <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/917892050273?text=Hi%20Krupa%2C%20I%20would%20like%20to%20plan%20a%20tour%20package%20from%20Mysore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300 text-center"
              >
                <Phone className="w-4 h-4" /> WhatsApp Krupa
              </a>
            </div>
          </div>
        </motion.div>

        {/* Contextual Route Links */}
        <div className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            <span>Explore more holiday planning: </span>
            <Link href="/destinations" className="text-primary hover:underline font-semibold ml-1">
              Tour Destinations from Mysore
            </Link>
            <span className="mx-2">•</span>
            <Link href="/services" className="text-primary hover:underline font-semibold">
              Travel Services &amp; Cabs
            </Link>
            <span className="mx-2">•</span>
            <Link href="/about" className="text-primary hover:underline font-semibold">
              About G K JOURNEYS
            </Link>
          </div>
          <div>
            <span>© {new Date().getFullYear()} G K JOURNEYS · Mysuru, Karnataka</span>
          </div>
        </div>
      </section>
    </div>
  );
}
