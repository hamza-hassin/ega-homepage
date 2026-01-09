import type { CategoryCard } from "@/lib/types";

import c1 from "@/assets/images/category/c1.png";
import c2 from "@/assets/images/category/c2.png";
import c3 from "@/assets/images/category/c3.png";
import c4 from "@/assets/images/category/c4.png";
import c5 from "@/assets/images/category/c5.png";
import c6 from "@/assets/images/category/c6.png";

export const categoriesMock: CategoryCard[] = [
  {
    id: "games",
    title: "Games",
    productCountLabel: "150K+ Products",
    image: { src: c1, alt: "Games category" },
    ctaLabel: "Browse Games",
    icon: "gamepad-2",
  },
  {
    id: "gift-cards",
    title: "Gift Cards",
    productCountLabel: "80K+ Products",
    image: { src: c2, alt: "Gift Cards category" },
    ctaLabel: "Browse Gift Cards",
    icon: "gift",
  },
  {
    id: "subscriptions",
    title: "Subscriptions",
    productCountLabel: "12K+ Products",
    image: { src: c3, alt: "Subscriptions category" },
    ctaLabel: "Browse Subscriptions",
    icon: "star",
  },
  {
    id: "software-tools",
    title: "Software & Tools",
    productCountLabel: "25K+ Products",
    image: { src: c4, alt: "Software and tools category" },
    ctaLabel: "Browse Software & Tools",
    icon: "code",
  },
  {
    id: "gaming-accounts",
    title: "Gaming Accounts",
    productCountLabel: "8K+ Products",
    image: { src: c5, alt: "Gaming accounts category" },
    ctaLabel: "Browse Gaming Accounts",
    icon: "users",
  },
  {
    id: "in-game-items",
    title: "In-Game Items",
    productCountLabel: "45K+ Products",
    image: { src: c6, alt: "In-game items category" },
    ctaLabel: "Browse In-Game Items",
    icon: "box",
  },
];
