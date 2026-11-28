import type { Metadata } from "next";
import TourPackagesClient from "./TourPackagesClient";

export const metadata: Metadata = {
  title: "Tour Packages from Mysore | Customized Holiday Packages – G K JOURNEYS",
  description:
    "Explore customized tour packages from Mysore with G K JOURNEYS. Discover personalized itineraries for Coorg, Ooty, Wayanad, Kerala, Goa and heritage Karnataka.",
  alternates: { canonical: "/tour-packages-from-mysore" },
  openGraph: {
    title: "Tour Packages from Mysore | Customized Holiday Packages – G K JOURNEYS",
    description:
      "Explore customized tour packages from Mysore with G K JOURNEYS. Discover personalized itineraries for Coorg, Ooty, Wayanad, Kerala, Goa and heritage Karnataka.",
    url: "/tour-packages-from-mysore",
    siteName: "G K JOURNEYS",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tour Packages from Mysore | Customized Holiday Packages – G K JOURNEYS",
    description:
      "Explore customized tour packages from Mysore with G K JOURNEYS. Discover personalized itineraries for Coorg, Ooty, Wayanad, Kerala, Goa and heritage Karnataka.",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.gkjourneys.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Tour Packages from Mysore",
      "item": "https://www.gkjourneys.com/tour-packages-from-mysore"
    }
  ]
};

const packagesCatalogSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Customized Tour Packages from Mysore – G K JOURNEYS",
  "description":
    "Customized holiday tour packages and sample travel circuits planned from Mysore by G K JOURNEYS including Coorg, Ooty, Wayanad, Kerala, Goa, and North India.",
  "numberOfItems": 6,
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Coorg Tour Package from Mysore",
      "description":
        "Customized 2 to 3-day Coorg coffee plantation tour package from Mysore (~120 km) covering Madikeri, Abbey Falls, Raja's Seat, Dubare Elephant Camp, and Bylakuppe Golden Temple.",
      "url": "https://www.gkjourneys.com/tour-packages-from-mysore#coorg"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Ooty & Nilgiris Tour Package from Mysore",
      "description":
        "Customized 2 to 3-day Ooty hill station tour package from Mysore (~125 km via Bandipur) covering Ooty Lake, Botanical Gardens, Doddabetta Peak, and Nilgiri Mountain Toy Train.",
      "url": "https://www.gkjourneys.com/tour-packages-from-mysore#ooty"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Wayanad & Kerala Backwaters Tour Package from Mysore",
      "description":
        "Customized 3 to 5-day Kerala tour package from Mysore (~130 km to Wayanad) covering Edakkal Caves, Banasura Sagar Dam, Munnar tea hills, and Alleppey backwater houseboats.",
      "url": "https://www.gkjourneys.com/tour-packages-from-mysore#kerala"
    },
    {
      "@type": "ListItem",
      "position": 4,
      "name": "Mysore Local Sightseeing & Heritage Tour Package",
      "description":
        "Customized 1 to 2-day Mysore heritage tour package covering Mysore Palace, Chamundi Hills, St. Philomena's Church, Srirangapatna historic monuments, and Brindavan Gardens.",
      "url": "https://www.gkjourneys.com/tour-packages-from-mysore#mysore"
    },
    {
      "@type": "ListItem",
      "position": 5,
      "name": "Goa Coastal Holiday Tour Package from Mysore",
      "description":
        "Customized 3 to 5-day Goa beach holiday package from Mysore covering North & South Goa beaches, Old Goa heritage churches, water sports, and sunset cruises.",
      "url": "https://www.gkjourneys.com/tour-packages-from-mysore#goa"
    },
    {
      "@type": "ListItem",
      "position": 6,
      "name": "Rajasthan & North India Tour Package from Mysore",
      "description":
        "Customized 5 to 8-day North India holiday tour package planned from Mysore covering Jaipur, Udaipur, the Golden Triangle (Delhi/Agra), and complete travel logistics.",
      "url": "https://www.gkjourneys.com/tour-packages-from-mysore#north-india"
    }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What tour packages from Mysore are most popular?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The most popular tour packages from Mysore include Coorg (2–3 days, ~120 km), Ooty and Nilgiris (2–3 days, ~125 km via Bandipur), Wayanad and Kerala backwaters (3–5 days, ~130 km), and local Mysore heritage sightseeing (1–2 days)."
      }
    },
    {
      "@type": "Question",
      "name": "Are tour packages from Mysore fixed or customizable?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "All tour packages with G K JOURNEYS are 100% customizable. You can adjust the trip duration, add or remove destinations, choose your preferred vehicle type (Sedan, SUV, or Tempo Traveller), and select accommodations that suit your style and budget."
      }
    },
    {
      "@type": "Question",
      "name": "What vehicles are available for outstation tours from Mysore?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "G K JOURNEYS coordinates comfortable, sanitized private vehicles with experienced professional chauffeurs: AC Sedans (Swift Dzire, Toyota Etios) for 2–4 travelers, premium SUVs (Maruti Ertiga, Toyota Innova / Crysta) for 4–7 travelers, and 12-to-17-seater Tempo Travellers for larger family and corporate groups."
      }
    },
    {
      "@type": "Question",
      "name": "How is the pricing for a tour package calculated?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We believe in honest, transparent pricing with no hidden markups. Quotes are calculated based on your travel dates, group size, chosen vehicle, and accommodation tier. Every quote clearly specifies vehicle kilometers, toll charges, driver allowances, and hotel arrangements."
      }
    },
    {
      "@type": "Question",
      "name": "Can you provide pick-up and drop from Mysore Railway Station or Mysore Airport?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We arrange prompt, direct doorstep or arrival pick-ups and drops from Mysore Railway Station, Mysuru Airport, local hotels, or Bangalore Airport (KIA) for your convenience."
      }
    },
    {
      "@type": "Question",
      "name": "How do I book a tour package with G K JOURNEYS?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can reach out directly to founder Krupa P Murthy via WhatsApp or phone at +91 78920 50273, or submit our contact form. We discuss your preferences, share a customized day-by-day itinerary with transparent pricing, and confirm your booking."
      }
    }
  ]
};

export default function TourPackagesPage() {
  return (
    <>
      <script
        id="breadcrumb-schema-packages"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        id="packages-catalog-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(packagesCatalogSchema) }}
      />
      <script
        id="faq-schema-packages"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <TourPackagesClient />
    </>
  );
}

