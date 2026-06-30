export type Property = {
  id: number;
  slug: string;
  name: string;
  type: string;
  location: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  sqm: number;
  floors: number;
  parking: number;
  plotSqm: number;
  status: "available" | "launching soon" | "sold out";
  image: string;
  images: string[];
  description: string;
  amenities: string[];
};

export const properties: Property[] = [
  {
    id: 1,
    slug: "velaro",
    name: "Velaro Residences",
    type: "Villa",
    location: "Coastal Heights, Paphos",
    price: "€1,050,000",
    bedrooms: 4,
    bathrooms: 3,
    sqm: 280,
    floors: 2,
    parking: 2,
    plotSqm: 650,
    status: "launching soon",
    image: "https://picsum.photos/seed/prop1/1200/800",
    images: [
      "https://picsum.photos/seed/prop1a/1200/800",
      "https://picsum.photos/seed/prop1b/1200/800",
      "https://picsum.photos/seed/prop1c/1200/800",
      "https://picsum.photos/seed/prop1d/1200/800",
      "https://picsum.photos/seed/prop1e/1200/800",
    ],
    description:
      "Velaro Residences is a landmark collection of luxury villas set on Paphos's coveted coastal ridge. Each residence has been designed to celebrate the natural beauty of the Mediterranean landscape — generous open-plan living spaces flow seamlessly to private terraces, infinity-edge pools, and panoramic sea views. Interiors marry warm natural stone with contemporary craftsmanship, creating homes that feel both timeless and effortlessly modern. Residents benefit from concierge services, landscaped communal gardens, and direct beach access.",
    amenities: [
      "Infinity Pool",
      "Private Garden",
      "Air Conditioning",
      "Smart Home System",
      "Sea View",
      "Private Parking",
      "Pet Friendly",
      "High-Speed Internet",
      "Outdoor Kitchen",
      "Solar Panels",
    ],
  },
  {
    id: 2,
    slug: "livaro",
    name: "Livaro Estate",
    type: "Villa",
    location: "Sunset Ridge, Paphos",
    price: "€650,000",
    bedrooms: 3,
    bathrooms: 2,
    sqm: 210,
    floors: 2,
    parking: 1,
    plotSqm: 420,
    status: "sold out",
    image: "https://picsum.photos/seed/prop2/1200/800",
    images: [
      "https://picsum.photos/seed/prop2a/1200/800",
      "https://picsum.photos/seed/prop2b/1200/800",
      "https://picsum.photos/seed/prop2c/1200/800",
      "https://picsum.photos/seed/prop2d/1200/800",
    ],
    description:
      "Livaro Estate is an intimate community of elegantly crafted villas perched on Sunset Ridge, offering breathtaking sunset views over the Mediterranean. Each villa has been designed to maximise natural light and outdoor living, with open terraces, private pools, and manicured gardens. A sold-out success, Livaro stands as a testament to Oaklane's commitment to quality and considered design.",
    amenities: [
      "Private Pool",
      "Sunset View",
      "Garden",
      "Air Conditioning",
      "Parking",
      "Security System",
      "High-Speed Internet",
      "Modern Kitchen",
    ],
  },
  {
    id: 3,
    slug: "roble-park",
    name: "Roble Park",
    type: "Apartment",
    location: "City Center, Paphos",
    price: "from €420,000",
    bedrooms: 2,
    bathrooms: 2,
    sqm: 140,
    floors: 1,
    parking: 1,
    plotSqm: 0,
    status: "available",
    image: "https://picsum.photos/seed/prop3/1200/800",
    images: [
      "https://picsum.photos/seed/prop3a/1200/800",
      "https://picsum.photos/seed/prop3b/1200/800",
      "https://picsum.photos/seed/prop3c/1200/800",
      "https://picsum.photos/seed/prop3d/1200/800",
    ],
    description:
      "Roble Park brings sophisticated urban living to the heart of Paphos. These contemporary apartments combine intelligent layouts with premium finishes — floor-to-ceiling glazing, integrated appliances, and private balconies with city and partial sea views. The development features a rooftop terrace, residents' lounge, and underground parking. Ideal as a primary residence or a high-yield investment property.",
    amenities: [
      "Rooftop Terrace",
      "Residents Lounge",
      "Underground Parking",
      "Concierge Service",
      "Air Conditioning",
      "Balcony",
      "City View",
      "High-Speed Internet",
      "Gym Access",
    ],
  },
  {
    id: 4,
    slug: "marina-view",
    name: "Marina View",
    type: "Penthouse",
    location: "Harbor District, Limassol",
    price: "€890,000",
    bedrooms: 3,
    bathrooms: 3,
    sqm: 230,
    floors: 1,
    parking: 2,
    plotSqm: 0,
    status: "available",
    image: "https://picsum.photos/seed/prop4/1200/800",
    images: [
      "https://picsum.photos/seed/prop4a/1200/800",
      "https://picsum.photos/seed/prop4b/1200/800",
      "https://picsum.photos/seed/prop4c/1200/800",
      "https://picsum.photos/seed/prop4d/1200/800",
    ],
    description:
      "Marina View is a singular penthouse residence crowning one of Limassol's most celebrated harbour-front buildings. Spanning a full floor, the residence commands uninterrupted views of the marina and the open Mediterranean beyond. Interiors have been appointed to the highest specification — bespoke cabinetry, Carrara marble surfaces, and a wraparound terrace with a private heated pool. A rare trophy asset in one of Cyprus's most dynamic locations.",
    amenities: [
      "Private Rooftop Pool",
      "Marina View",
      "Wraparound Terrace",
      "Smart Home System",
      "Concierge Service",
      "Private Parking x2",
      "Wine Cellar",
      "Home Cinema",
      "Air Conditioning",
      "High-Speed Internet",
    ],
  },
  {
    id: 5,
    slug: "cypress-gardens",
    name: "Cypress Gardens",
    type: "Townhouse",
    location: "Green Valley, Nicosia",
    price: "from €310,000",
    bedrooms: 3,
    bathrooms: 2,
    sqm: 175,
    floors: 3,
    parking: 1,
    plotSqm: 180,
    status: "available",
    image: "https://picsum.photos/seed/prop5/1200/800",
    images: [
      "https://picsum.photos/seed/prop5a/1200/800",
      "https://picsum.photos/seed/prop5b/1200/800",
      "https://picsum.photos/seed/prop5c/1200/800",
    ],
    description:
      "Cypress Gardens is a thoughtfully designed townhouse community in Nicosia's sought-after Green Valley. Each home offers generous living space across three floors, a private courtyard garden, and rooftop terrace. Surrounded by mature cypress trees and landscaped communal spaces, the development offers a tranquil retreat within easy reach of the city's amenities.",
    amenities: [
      "Private Courtyard",
      "Rooftop Terrace",
      "Garden View",
      "Air Conditioning",
      "Parking",
      "Storage Room",
      "Pet Friendly",
      "High-Speed Internet",
    ],
  },
  {
    id: 6,
    slug: "azure-terraces",
    name: "Azure Terraces",
    type: "Apartment",
    location: "Sea Front, Larnaca",
    price: "from €285,000",
    bedrooms: 1,
    bathrooms: 1,
    sqm: 95,
    floors: 1,
    parking: 1,
    plotSqm: 0,
    status: "launching soon",
    image: "https://picsum.photos/seed/prop6/1200/800",
    images: [
      "https://picsum.photos/seed/prop6a/1200/800",
      "https://picsum.photos/seed/prop6b/1200/800",
      "https://picsum.photos/seed/prop6c/1200/800",
    ],
    description:
      "Azure Terraces brings a fresh vision of beachside living to Larnaca's sea front. Crisp architectural lines, floor-to-ceiling glazing, and generous private terraces frame unobstructed views of the azure Mediterranean. Whether as a holiday retreat, permanent home, or investment property, Azure Terraces represents outstanding value in one of Cyprus's most vibrant coastal cities.",
    amenities: [
      "Sea View",
      "Private Terrace",
      "Swimming Pool",
      "Air Conditioning",
      "Parking",
      "Beach Access",
      "Security System",
      "High-Speed Internet",
    ],
  },
];

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}

export const statusConfig: Record<
  Property["status"],
  { label: string; class: string }
> = {
  available: {
    label: "Available",
    class: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  "launching soon": {
    label: "Launching Soon",
    class: "bg-[#b8986a]/10 text-[#9a7d55] border-[#b8986a]/30",
  },
  "sold out": {
    label: "Sold Out",
    class: "bg-stone-100 text-stone-500 border-stone-200",
  },
};
