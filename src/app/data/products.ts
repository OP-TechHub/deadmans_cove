export interface Product {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  flavor?: string;
  price: number;
  description: string;
  fullDescription: string;
  image: string;
  badge?: string;
  isNew?: boolean;
  weight: string;
  cookTime: string;
  servings: string;
  tags: string[];
}

export const CATEGORIES = [
  { name: "All Products", slug: "all" },
  { name: "Barra Marinated", slug: "barra-marinated" },
  { name: "Butter Patch", slug: "butter-patch" },
  { name: "Battered Fillets", slug: "battered-fillets" },
  { name: "Kofta", slug: "kofta" },
  { name: "Burger", slug: "burger" },
];

const MARINATED_IMG = "https://images.unsplash.com/photo-1627884849895-9b1ace39c502?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJpbmF0ZWQlMjBmaXNoJTIwQXNpYW4lMjBzcGljZXMlMjBkYXJrJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzI2MTYyNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080";
const GRILLED_IMG = "https://images.unsplash.com/photo-1676300185165-3f543c1fcb72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwZmlzaCUyMGZpbGxldCUyMHBsYXRlJTIwZ291cm1ldHxlbnwxfHx8fDE3NzI2MTYyNjF8MA&ixlib=rb-4.1.0&q=80&w=1080";
const NORDIC_IMG = "https://images.unsplash.com/photo-1612426357506-8b66a851fbe6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOb3JkaWMlMjBTY2FuZGluYXZpYW4lMjBmaXNoJTIwc2VhZm9vZCUyMHBsYXRpbmd8ZW58MXx8fHwxNzcyNjE2MzE4fDA&ixlib=rb-4.1.0&q=80&w=1080";
const BUTTER_IMG = "https://images.unsplash.com/photo-1575053516499-bf3ab5bf59e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXR0ZXIlMjBoZXJiJTIwbGVtb24lMjBmaXNoJTIwY29va2luZ3xlbnwxfHx8fDE3NzI2MTYyNjd8MA&ixlib=rb-4.1.0&q=80&w=1080";
const BATTERED_IMG = "https://images.unsplash.com/photo-1746651918582-04749d425350?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXR0ZXJlZCUyMGZpc2glMjBmaWxsZXQlMjBjcmlzcHklMjBnb2xkZW58ZW58MXx8fHwxNzcyNjE2MjY2fDA&ixlib=rb-4.1.0&q=80&w=1080";
const KOFTA_IMG = "https://images.unsplash.com/photo-1644364935906-792b2245a2c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXNoJTIwa29mdGElMjBrZWJhYiUyMHBsYXRlJTIwZm9vZHxlbnwxfHx8fDE3NzI2MTYyNjR8MA&ixlib=rb-4.1.0&q=80&w=1080";
const BURGER_IMG = "https://images.unsplash.com/photo-1764397560939-f95522bdcf75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXNoJTIwYnVyZ2VyJTIwc2VhZm9vZCUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzcyNjE2MjYyfDA&ixlib=rb-4.1.0&q=80&w=1080";

export const products: Product[] = [
  // Barra Marinated
  {
    id: "barra-asian-tropical",
    name: "Barra Marinated",
    category: "Barra Marinated",
    categorySlug: "barra-marinated",
    flavor: "Asian Tropical",
    price: 14.99,
    description: "A vibrant fusion of Southeast Asian aromatics with tropical citrus notes, marinated into premium barramundi.",
    fullDescription: "Dive into a vibrant fusion of Southeast Asian aromatics — lemongrass, kaffir lime, galangal — blended with tropical citrus to create a bold, refreshing marinade that perfectly complements the clean, mild flavour of premium ocean-raised barramundi. Simply pan-sear or grill straight from the packet.",
    image: MARINATED_IMG,
    badge: "Bestseller",
    weight: "300g",
    cookTime: "10–12 min",
    servings: "2",
    tags: ["spicy", "aromatic", "asian"],
  },
  {
    id: "barra-sour-spiced",
    name: "Barra Marinated",
    category: "Barra Marinated",
    categorySlug: "barra-marinated",
    flavor: "Sour Spiced",
    price: 14.99,
    description: "A tangy punch of tamarind and chilli fire balanced with warm spices — bold, zesty and irresistible.",
    fullDescription: "This daring marinade balances the sharpness of tamarind and vinegar with layers of fiery chilli and warming spices like cumin and coriander. The sour-spiced profile cuts through the natural richness of barramundi beautifully, making every bite an adventure.",
    image: MARINATED_IMG,
    badge: "Spicy",
    weight: "300g",
    cookTime: "10–12 min",
    servings: "2",
    tags: ["spicy", "tangy", "bold"],
  },
  {
    id: "barra-japanese-classic",
    name: "Barra Marinated",
    category: "Barra Marinated",
    categorySlug: "barra-marinated",
    flavor: "Japanese Classic",
    price: 15.99,
    description: "The delicate harmony of mirin, sake, and white miso delivers an authentic umami-rich Japanese experience.",
    fullDescription: "Inspired by the refined traditions of Japanese kaiseki cuisine, this marinade layers aged miso, sweet mirin, sake, and toasted sesame into a sublime glaze that caramelises beautifully when cooked. A serene, deeply savoury taste rooted in centuries of culinary precision.",
    image: GRILLED_IMG,
    badge: "Premium",
    isNew: true,
    weight: "300g",
    cookTime: "8–10 min",
    servings: "2",
    tags: ["umami", "delicate", "japanese"],
  },
  {
    id: "barra-exotic-delight",
    name: "Barra Marinated",
    category: "Barra Marinated",
    categorySlug: "barra-marinated",
    flavor: "Exotic Delight",
    price: 14.99,
    description: "An odyssey of global spices — saffron, za'atar, and rose harissa — crafted for the adventurous palate.",
    fullDescription: "Crafted for the bold and curious, Exotic Delight blends Middle Eastern saffron threads, za'atar, rose harissa, and pomegranate molasses into a richly layered marinade that transforms barramundi into something truly extraordinary. A journey through the spice routes of the ancient world.",
    image: MARINATED_IMG,
    weight: "300g",
    cookTime: "10–12 min",
    servings: "2",
    tags: ["exotic", "bold", "middle-eastern"],
  },
  {
    id: "barra-black-bean-glow",
    name: "Barra Marinated",
    category: "Barra Marinated",
    categorySlug: "barra-marinated",
    flavor: "Black Bean Glow",
    price: 14.99,
    description: "Rich fermented black beans with garlic and ginger create a deep, savoury umami marinade.",
    fullDescription: "Drawing from the heart of Cantonese cuisine, Black Bean Glow combines fermented black beans, fresh garlic, ginger and a dash of Shaoxing rice wine. The result is a deep, earthy and intensely savoury marinade that infuses every fibre of the barramundi with irresistible umami.",
    image: MARINATED_IMG,
    weight: "300g",
    cookTime: "10–12 min",
    servings: "2",
    tags: ["umami", "chinese", "savoury"],
  },
  {
    id: "barra-mekong-delta",
    name: "Barra Marinated",
    category: "Barra Marinated",
    categorySlug: "barra-marinated",
    flavor: "Mekong Delta",
    price: 14.99,
    description: "Fresh herbs, fish sauce and chilli from Vietnam's legendary delta bring bright, layered flavours.",
    fullDescription: "Inspired by the verdant riverbanks of Vietnam's Mekong Delta, this marinade captures the brightness of fresh lime, fish sauce, bird's eye chilli, and lemongrass in a light yet deeply flavourful blend. Fresh, vibrant, and utterly authentic.",
    image: MARINATED_IMG,
    isNew: true,
    weight: "300g",
    cookTime: "10–12 min",
    servings: "2",
    tags: ["vietnamese", "fresh", "herbaceous"],
  },
  {
    id: "barra-nordic",
    name: "Barra Marinated",
    category: "Barra Marinated",
    categorySlug: "barra-marinated",
    flavor: "Nordic",
    price: 15.99,
    description: "Cold-climate botanicals — dill, juniper berry and aquavit — bring Scandinavian elegance to barramundi.",
    fullDescription: "Channelling the clean, cold air of Scandinavian fjords, Nordic combines fresh dill, juniper berry, aquavit and a touch of honey mustard to create a bright, clean marinade with subtle earthy depth. Minimalist in philosophy, extraordinary in taste.",
    image: NORDIC_IMG,
    badge: "Premium",
    weight: "300g",
    cookTime: "8–10 min",
    servings: "2",
    tags: ["nordic", "herbal", "delicate"],
  },

  // Butter Patch
  {
    id: "butter-smoked-salt-pepper",
    name: "Butter Patch",
    category: "Butter Patch",
    categorySlug: "butter-patch",
    flavor: "Smoked Salt & Pepper",
    price: 16.99,
    description: "Premium cultured butter infused with hand-harvested smoked sea salt and cracked black pepper.",
    fullDescription: "A generous pat of cultured butter, blended with slow-smoked sea salt crystals and coarsely cracked black pepper, placed directly on the barramundi fillet. As it melts during cooking it creates a rich, smoky baste that envelops the fish in pure indulgence. Simple. Perfect.",
    image: BUTTER_IMG,
    badge: "Chef's Pick",
    weight: "280g",
    cookTime: "12–15 min",
    servings: "2",
    tags: ["buttery", "smoked", "classic"],
  },
  {
    id: "butter-lemon-herb",
    name: "Butter Patch",
    category: "Butter Patch",
    categorySlug: "butter-patch",
    flavor: "Lemon & Herb",
    price: 16.99,
    description: "Sun-kissed lemon zest and fresh garden herbs folded into velvety cultured butter.",
    fullDescription: "Fresh lemon zest, parsley, chives, and thyme are hand-folded into premium cultured butter to form a fragrant herb compound that melts over the barramundi, releasing a bright, garden-fresh aroma. Effortlessly elegant and restaurant-quality at home.",
    image: BUTTER_IMG,
    weight: "280g",
    cookTime: "12–15 min",
    servings: "2",
    tags: ["buttery", "citrus", "herbal"],
  },

  // Battered Fillets
  {
    id: "battered-fillets",
    name: "Battered Fillets",
    category: "Battered Fillets",
    categorySlug: "battered-fillets",
    price: 13.99,
    description: "Golden, crispy tempura-style batter encasing tender, flaky barramundi fillets. The ultimate in comfort seafood.",
    fullDescription: "Premium barramundi fillets, hand-coated in a light tempura-inspired batter made from stone-ground flour and sparkling water, then flash-frozen at peak freshness. Fry or oven-bake for a shatteringly crispy golden crust that reveals perfectly tender, flaky fish within. A timeless classic elevated.",
    image: BATTERED_IMG,
    badge: "Family Favourite",
    weight: "400g",
    cookTime: "15–18 min",
    servings: "3–4",
    tags: ["crispy", "classic", "family"],
  },

  // Kofta
  {
    id: "kofta",
    name: "Barra Kofta",
    category: "Kofta",
    categorySlug: "kofta",
    price: 17.99,
    description: "Hand-shaped barramundi kofta blended with aromatic herbs and spices — a gourmet take on the ancient classic.",
    fullDescription: "Minced premium barramundi hand-shaped around skewers and seasoned with a blend of fresh coriander, cumin, smoked paprika, onion, and a hint of preserved lemon. These elegant fish koftas are perfect grilled, pan-seared or baked, and pair beautifully with tahini or a cooling raita.",
    image: KOFTA_IMG,
    isNew: true,
    weight: "350g",
    cookTime: "10–14 min",
    servings: "2–3",
    tags: ["spiced", "grilled", "middle-eastern"],
  },

  // Burger
  {
    id: "burger",
    name: "Barra Burger",
    category: "Burger",
    categorySlug: "burger",
    price: 18.99,
    description: "A premium barramundi patty crafted with citrus, herbs and a secret spice blend — the ultimate fish burger.",
    fullDescription: "Our Barra Burger is built from chunky, hand-pressed barramundi blended with spring onion, lemon zest, cracked pepper and a proprietary spice blend. Thick, juicy and satisfying — it grills or pan-fries beautifully with a crust that locks in every drop of flavour. Serve in a brioche bun with house slaw and tartare.",
    image: BURGER_IMG,
    badge: "New",
    isNew: true,
    weight: "360g (4 patties)",
    cookTime: "8–10 min",
    servings: "4",
    tags: ["burger", "casual", "crowd-pleaser"],
  },
];

export const getFeaturedProducts = () =>
  products.filter((p) => p.badge || p.isNew).slice(0, 4);

export const getProductsByCategory = (categorySlug: string) => {
  if (categorySlug === "all") return products;
  return products.filter((p) => p.categorySlug === categorySlug);
};

export const getProductById = (id: string) =>
  products.find((p) => p.id === id);

export const getRelatedProducts = (product: Product) =>
  products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 3);
