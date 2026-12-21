import type { StaticImageData } from "next/image";
import type { ArtKind } from "@/components/ui/ProductArt";
import { site } from "./site";
import bolognese from "@/assets/photos/card-bolognese.jpg";
import doubleDecker from "@/assets/photos/card-double-decker.jpg";
import eggNoodles from "@/assets/photos/card-egg-noodles.jpg";
import friedFish from "@/assets/photos/fried-fish-plate.jpg";
import lechonKawali from "@/assets/photos/card-lechon-kawali.jpg";
import purpleRice from "@/assets/photos/card-purple-rice.jpg";
import shrimpNoodles from "@/assets/photos/card-shrimp-noodles.jpg";
import skewers from "@/assets/photos/card-skewers.jpg";
import ubeMatcha from "@/assets/photos/card-ube-matcha-latte.jpg";

export const categories = [
  { id: "coffee", label: "Coffee" },
  { id: "non-coffee", label: "Non-Coffee" },
  { id: "pastries", label: "Pastries & Sweets" },
  { id: "snacks", label: "Snacks" },
  { id: "meals", label: "Meals" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type Product = {
  id: string;
  name: string;
  description: string;
  category: CategoryId;
  /** In pesos. `null` until the real price is known. */
  price: number | null;
  /** Use a real photo when there is one; `art` is the drawn stand-in. */
  image?: StaticImageData;
  art?: ArtKind;
  /**
   * photo  = name is printed on the café's own photo
   * listed = offering the café names in its own materials, no photo yet
   * unnamed = real photo, but the name here only describes what is visible
   * sample = made-up stand-in, tagged "Sample" on the site
   */
  source: "photo" | "listed" | "unnamed" | "sample";
};

export const products: Product[] = [
  {
    id: "ube-matcha-latte",
    name: "Ube Matcha Latte",
    description: "Purple ube and milk under a layer of iced matcha.",
    category: "non-coffee",
    price: null,
    image: ubeMatcha,
    source: "photo",
  },
  {
    id: "double-decker",
    name: "Double Decker",
    description: "Two patties, melted cheese and lettuce, with a pile of fries.",
    category: "snacks",
    price: null,
    image: doubleDecker,
    source: "photo",
  },
  {
    id: "lechon-kawali",
    name: "Lechon Kawali",
    description: "Crispy fried pork with atchara, cucumber and tomato.",
    category: "meals",
    price: null,
    image: lechonKawali,
    source: "photo",
  },
  {
    id: "bolognese",
    name: "Bolognese",
    description: "Spaghetti in meat sauce, with herbs, cheese and toasted bread.",
    category: "meals",
    price: null,
    image: bolognese,
    source: "photo",
  },
  {
    id: "egg-noodles",
    name: "Flat Noodles with Egg",
    description: "Stir-fried wide noodles, leafy greens and a crisp fried egg.",
    category: "meals",
    price: null,
    image: eggNoodles,
    source: "unnamed",
  },
  {
    id: "skewers",
    name: "Grilled Skewers",
    description: "Served with a peanut dipping sauce on the side.",
    category: "snacks",
    price: null,
    image: skewers,
    source: "unnamed",
  },
  {
    id: "purple-rice",
    name: "Purple Rice & Mango",
    description: "Soft purple rice with a creamy sauce, mango and mint.",
    category: "pastries",
    price: null,
    image: purpleRice,
    source: "unnamed",
  },
  {
    id: "shrimp-noodles",
    name: "Noodles with Shrimp",
    description: "Saucy noodles over a crisp base, with shrimp and lime.",
    category: "meals",
    price: null,
    image: shrimpNoodles,
    source: "unnamed",
  },
  {
    id: "fried-fish-plate",
    name: "Fried Fish Plate",
    description: "Golden fried fish, garlic-topped rice, egg and atchara.",
    category: "meals",
    price: null,
    image: friedFish,
    source: "unnamed",
  },
  {
    id: "wood-fired-pizza",
    name: "Wood-Fired Pizza",
    description: "Pizza baked in a wood-fired oven.",
    category: "meals",
    price: null,
    art: "pizza",
    source: "listed",
  },
  {
    id: "halo-halo",
    name: "Halo-Halo",
    description: "The classic layered shaved-ice dessert. Mix before you dig in.",
    category: "pastries",
    price: null,
    art: "halo-halo",
    source: "listed",
  },
  {
    id: "cafe-latte",
    name: "Café Latte",
    description: "Espresso and steamed milk with a thin layer of foam.",
    category: "coffee",
    price: null,
    art: "latte",
    source: "sample",
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    description: "Espresso, a little milk and a thick cap of foam.",
    category: "coffee",
    price: null,
    art: "cappuccino",
    source: "sample",
  },
  {
    id: "iced-americano",
    name: "Iced Americano",
    description: "Espresso over cold water and ice.",
    category: "coffee",
    price: null,
    art: "iced-americano",
    source: "sample",
  },
  {
    id: "spanish-latte",
    name: "Iced Spanish Latte",
    description: "Espresso with milk and sweet condensed milk.",
    category: "coffee",
    price: null,
    art: "iced-latte",
    source: "sample",
  },
  {
    id: "peach-iced-tea",
    name: "Peach Iced Tea",
    description: "Chilled tea with a sweet peach finish.",
    category: "non-coffee",
    price: null,
    art: "peach-tea",
    source: "sample",
  },
  {
    id: "hot-tea",
    name: "Hot Tea",
    description: "A simple pot-warm cup for slow afternoons.",
    category: "non-coffee",
    price: null,
    art: "hot-tea",
    source: "sample",
  },
  {
    id: "butter-croissant",
    name: "Butter Croissant",
    description: "Flaky outside, soft and layered inside.",
    category: "pastries",
    price: null,
    art: "croissant",
    source: "sample",
  },
  {
    id: "cinnamon-roll",
    name: "Cinnamon Roll",
    description: "A soft swirl of cinnamon with a light glaze.",
    category: "pastries",
    price: null,
    art: "cinnamon-roll",
    source: "sample",
  },
];

/** Shown in this order; the first one gets the large feature spot. */
export const bestSellers: {
  productId: string;
  label: "Best Seller" | "Customer Favorite";
}[] = [
  { productId: "ube-matcha-latte", label: "Best Seller" },
  { productId: "double-decker", label: "Customer Favorite" },
  { productId: "lechon-kawali", label: "Best Seller" },
  { productId: "bolognese", label: "Customer Favorite" },
];

/** true while the list above is a stand-in for the café's real best sellers. */
export const bestSellersAreSamples: boolean = true;

/** At launch, stand-in picks are hidden rather than presented as real. */
export const showBestSellers = site.preview || !bestSellersAreSamples;

export function formatPrice(price: number | null) {
  return price === null ? "Price to follow" : `₱${price.toLocaleString("en-PH")}`;
}
