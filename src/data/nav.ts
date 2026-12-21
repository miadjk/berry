import { showBestSellers } from "./menu";

const links = [
  { id: "home", label: "Home" },
  { id: "menu", label: "Our Menu" },
  { id: "best-sellers", label: "Best Sellers" },
  { id: "about", label: "About Us" },
  { id: "gallery", label: "Gallery" },
  { id: "visit", label: "Visit Us" },
  { id: "contact", label: "Contact" },
];

/** Leaves out Best Sellers whenever that section is hidden. */
export const navLinks = links.filter((l) => l.id !== "best-sellers" || showBestSellers);
