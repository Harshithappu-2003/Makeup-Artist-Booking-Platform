export type Subcategory = {
  id: string;
  name: string;
};

export type Category = {
  slug: string;
  name: string;
  description: string;
  subcategories: Subcategory[];
  image: string;
  gradient: string;
};

export type Artist = {
  id: string;
  name: string;
  categorySlug: string;
  subcategoryId: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  city: string;
};

export const categories: Category[] = [
  {
    slug: "bridal-makeup",
    name: "Bridal Makeup",
    description: "From timeless traditions to destination glam.",
    gradient: "from-rose-500 to-fuchsia-600",
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1600&auto=format&fit=crop",
    subcategories: [
      { id: "traditional-bridal", name: "Traditional Bridal" },
      { id: "contemporary-bridal", name: "Contemporary Bridal" },
      { id: "destination-wedding", name: "Destination Wedding Looks" },
    ],
  },
  {
    slug: "party-glam",
    name: "Party & Glam Makeup",
    description: "Cocktail to red-carpet ready.",
    gradient: "from-pink-500 to-purple-600",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1600&auto=format&fit=crop",
    subcategories: [
      { id: "cocktail-party", name: "Cocktail Party" },
      { id: "red-carpet-glam", name: "Red Carpet Glam" },
      { id: "evening-party", name: "Evening Party Looks" },
    ],
  },
  {
    slug: "casual-everyday",
    name: "Casual / Everyday",
    description: "Effortless natural beauty for everyday.",
    gradient: "from-amber-400 to-rose-500",
    image:
      "https://images.unsplash.com/photo-1503951458645-643d53bfd90f?q=80&w=1600&auto=format&fit=crop",
    subcategories: [
      { id: "office-look", name: "Office Look" },
      { id: "minimal-natural", name: "Minimal/Natural" },
      { id: "day-out-brunch", name: "Day Out/Brunch" },
    ],
  },
  {
    slug: "fashion-editorial",
    name: "Fashion & Editorial",
    description: "Runway statements and creative looks.",
    gradient: "from-indigo-500 to-cyan-500",
    image:
      "https://images.unsplash.com/photo-1531243269054-5ebf6f13a3ab?q=80&w=1600&auto=format&fit=crop",
    subcategories: [
      { id: "runway", name: "Runway" },
      { id: "photoshoot", name: "Photoshoot Makeup" },
      { id: "creative-high-fashion", name: "Creative/High Fashion" },
    ],
  },
  {
    slug: "festive-cultural",
    name: "Festive / Cultural",
    description: "Celebrate traditions in vivid color.",
    gradient: "from-emerald-500 to-teal-500",
    image:
      "https://images.unsplash.com/photo-1520975932213-3f8a2d19b5a4?q=80&w=1600&auto=format&fit=crop",
    subcategories: [
      { id: "festive-looks", name: "Diwali/Eid/Christmas Looks" },
      { id: "navratri-garba", name: "Navratri/Garba" },
      { id: "regional-styles", name: "Regional Styles" },
    ],
  },
  {
    slug: "specialty",
    name: "Specialty Makeup",
    description: "Camera-ready, airbrush and theatrical.",
    gradient: "from-sky-500 to-violet-600",
    image:
      "https://images.unsplash.com/photo-1456327102063-fb5054efe647?q=80&w=1600&auto=format&fit=crop",
    subcategories: [
      { id: "hd-camera-ready", name: "HD/Camera Ready" },
      { id: "airbrush", name: "Airbrush Makeup" },
      { id: "theatrical-stage", name: "Theatrical/Stage" },
    ],
  },
];

export const artists: Artist[] = [
  // Bridal
  {
    id: "a1",
    name: "Aisha Kapoor",
    categorySlug: "bridal-makeup",
    subcategoryId: "traditional-bridal",
    price: 299,
    rating: 4.9,
    reviews: 128,
    city: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "a2",
    name: "Mira Desai",
    categorySlug: "bridal-makeup",
    subcategoryId: "contemporary-bridal",
    price: 349,
    rating: 4.8,
    reviews: 96,
    city: "Delhi",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1200&auto=format&fit=crop",
  },
  // Party & Glam
  {
    id: "a3",
    name: "Gia Fernandes",
    categorySlug: "party-glam",
    subcategoryId: "red-carpet-glam",
    price: 259,
    rating: 4.7,
    reviews: 142,
    city: "Bengaluru",
    image:
      "https://images.unsplash.com/photo-1512203492609-8f9e2aefd608?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "a4",
    name: "Sana Sheikh",
    categorySlug: "party-glam",
    subcategoryId: "evening-party",
    price: 219,
    rating: 4.6,
    reviews: 77,
    city: "Hyderabad",
    image:
      "https://images.unsplash.com/photo-1526045612212-70caf35c14df?q=80&w=1200&auto=format&fit=crop",
  },
  // Casual
  {
    id: "a5",
    name: "Rhea Malhotra",
    categorySlug: "casual-everyday",
    subcategoryId: "minimal-natural",
    price: 159,
    rating: 4.5,
    reviews: 63,
    city: "Pune",
    image:
      "https://images.unsplash.com/photo-1541216970279-affbfdd55aa3?q=80&w=1200&auto=format&fit=crop",
  },
  // Fashion
  {
    id: "a6",
    name: "Lina Verma",
    categorySlug: "fashion-editorial",
    subcategoryId: "photoshoot",
    price: 399,
    rating: 4.9,
    reviews: 214,
    city: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1533135091724-62cc5402aa20?q=80&w=1200&auto=format&fit=crop",
  },
  // Festive
  {
    id: "a7",
    name: "Priya Iyer",
    categorySlug: "festive-cultural",
    subcategoryId: "festive-looks",
    price: 199,
    rating: 4.7,
    reviews: 88,
    city: "Chennai",
    image:
      "https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=1200&auto=format&fit=crop",
  },
  // Specialty
  {
    id: "a8",
    name: "Zara Khan",
    categorySlug: "specialty",
    subcategoryId: "airbrush",
    price: 329,
    rating: 4.8,
    reviews: 156,
    city: "Delhi",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop",
  },
];

export const getCategoryBySlug = (slug: string) =>
  categories.find((c) => c.slug === slug);

export const getArtistById = (id: string) => artists.find((a) => a.id === id);