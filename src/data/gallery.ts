import type { StaticImageData } from "next/image";
import bolognese from "@/assets/photos/bolognese.jpg";
import doubleDecker from "@/assets/photos/double-decker.jpg";
import friedFish from "@/assets/photos/fried-fish-plate.jpg";
import lechonKawali from "@/assets/photos/lechon-kawali.jpg";
import purpleRice from "@/assets/photos/detail-purple-rice.jpg";
import skewers from "@/assets/photos/detail-skewers.jpg";
import ubeMatcha from "@/assets/photos/ube-matcha-latte.jpg";

/**
 * Filters with no photos yet stay hidden, so adding the first photo with
 * group "interior" or "people" makes that filter appear on its own.
 */
export const galleryGroups = [
  { id: "interior", label: "Inside the café" },
  { id: "drinks", label: "Coffee & drinks" },
  { id: "food", label: "Food & sweets" },
  { id: "thai", label: "Thai table" },
  { id: "people", label: "People & moments" },
] as const;

export type GalleryGroup = (typeof galleryGroups)[number]["id"];

export type GalleryPhoto = {
  id: string;
  image: StaticImageData;
  alt: string;
  caption: string;
  group: GalleryGroup;
};

// Order keeps the three desktop columns close in height. The curry and soup details are used only in About.
export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "purple-rice",
    image: purpleRice,
    alt: "Purple rice with creamy sauce, mango cubes and mint on a dark plate",
    caption: "Purple rice, mango and mint",
    group: "thai",
  },
  {
    id: "skewers",
    image: skewers,
    alt: "Grilled skewers on a black plate beside a bowl of peanut sauce",
    caption: "Skewers and peanut sauce",
    group: "thai",
  },
  {
    id: "ube-matcha",
    image: ubeMatcha,
    alt: "Two iced drinks with green matcha swirling into purple ube",
    caption: "Ube matcha lattes, made two at a time",
    group: "drinks",
  },
  {
    id: "double-decker",
    image: doubleDecker,
    alt: "Double cheeseburger with lettuce surrounded by fries",
    caption: "The Double Decker, packed to go",
    group: "food",
  },
  {
    id: "fish",
    image: friedFish,
    alt: "Fried fish with rice, a fried egg, cucumber and tomato",
    caption: "Fried fish, rice and a sunny egg",
    group: "food",
  },
  {
    id: "lechon",
    image: lechonKawali,
    alt: "Crispy lechon kawali with atchara, tomato and cucumber on a speckled plate",
    caption: "Lechon kawali with all the sides",
    group: "food",
  },
  {
    id: "bolognese",
    image: bolognese,
    alt: "Spaghetti bolognese topped with cheese and herbs, with toasted bread",
    caption: "Bolognese with toasted bread",
    group: "food",
  },
];
