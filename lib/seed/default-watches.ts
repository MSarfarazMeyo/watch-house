import type { Watch } from "@/lib/types";

export const DEFAULT_WATCHES: Omit<Watch, "id">[] = [
  {
    name: "Heritage Classic",
    description:
      "Slim profile, sapphire crystal, and a sunburst dial for everyday elegance.",
    price: 5000,
    imageUrl:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=600&fit=crop",
    active: true,
    features: [
      "Sapphire Crystal",
      "Slim Profile",
      "Leather Strap",
      "5ATM Water Resistant",
    ],
  },
  {
    name: "Midnight Diver",
    description:
      "200m water resistance, ceramic bezel, and luminous markers for low light.",
    price: 8500,
    imageUrl:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
    active: true,
    features: [
      "200m Water Resistant",
      "Ceramic Bezel",
      "Luminous Markers",
      "Screw-down Crown",
    ],
  },
  {
    name: "Atlas Chronograph",
    description:
      "Tachymeter scale and textured sub-dials with a balanced 41mm case.",
    price: 8000,
    imageUrl:
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&h=600&fit=crop",
    active: true,
    features: [
      "Chronograph",
      "Tachymeter Bezel",
      "41mm Case",
      "Stainless Steel",
    ],
  },
  {
    name: "Solar Pilot",
    description:
      "Aviation-inspired design with a bold dial, slide rule bezel, and solar-powered movement.",
    price: 7500,
    imageUrl:
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&h=600&fit=crop",
    active: true,
    features: [
      "Solar Powered",
      "Slide Rule Bezel",
      "GMT Function",
      "10ATM Water Resistant",
    ],
  },
  {
    name: "Noir Skeleton",
    description:
      "Open-heart skeleton dial revealing the intricate movement beneath a matte black case.",
    price: 1940,
    imageUrl:
      "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&h=600&fit=crop",
    active: true,
    features: [
      "Skeleton Dial",
      "Matte Black Case",
      "Hand-wound",
      "Sapphire Crystal",
    ],
  },
  {
    name: "Coastal GMT",
    description:
      "Dual time zone tracking with a rotating 24-hour bezel and ocean-blue dial.",
    price: 3500,
    imageUrl:
      "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=600&h=600&fit=crop",
    active: true,
    features: [
      "GMT Dual Timezone",
      "Rotating Bezel",
      "100m Water Resistant",
      "Titanium Case",
    ],
  },
  {
    name: "Ivory Field",
    description:
      "Military-inspired field watch with a cream lume dial and canvas strap.",
    price: 890,
    imageUrl:
      "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=600&h=600&fit=crop",
    active: true,
    features: [
      "Canvas Strap",
      "Lume Dial",
      "Shockproof",
      "50m Water Resistant",
    ],
  },
  {
    name: "Obsidian Tourbillon",
    description:
      "Hand-finished tourbillon movement housed in a 42mm obsidian-coated titanium case.",
    price: 360,
    imageUrl:
      "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&h=600&fit=crop",
    active: true,
    features: [
      "Tourbillon Movement",
      "Titanium Case",
      "Hand-finished",
      "Sapphire Crystal",
    ],
  },
];
