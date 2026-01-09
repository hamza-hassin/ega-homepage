import type { HomePageContent } from "@/lib/types";

import item1 from "@/assets/images/available-items/item-1.png";
import item2 from "@/assets/images/available-items/item-2.png";
import item3 from "@/assets/images/available-items/item-3.png";
import item4 from "@/assets/images/available-items/item-4.png";
import item5 from "@/assets/images/available-items/item-5.png";
import b1 from "@/assets/images/pay/b1.png";
import b2 from "@/assets/images/pay/b2.png";
import b3 from "@/assets/images/pay/b3.png";
import b4 from "@/assets/images/pay/b4.png";
import b5 from "@/assets/images/pay/b5.png";
import b6 from "@/assets/images/pay/b6.png";
import b7 from "@/assets/images/pay/b7.png";
import b8 from "@/assets/images/pay/b8.png";
import b9 from "@/assets/images/pay/b9.png";
import b10 from "@/assets/images/pay/b10.png";
import b11 from "@/assets/images/pay/b11.png";
import b12 from "@/assets/images/pay/b12.png";
import b13 from "@/assets/images/pay/b13.png";
import b14 from "@/assets/images/pay/b14.png";
import b15 from "@/assets/images/pay/b15.png";
import b16 from "@/assets/images/pay/b16.png";
import { bestsellersMock } from "./bestsellers";
import { categoriesMock } from "./categories";
import { whyEgaBenefitsMock, whyEgaStatsMock } from "./why-ega";
import { ctaBannerMock } from "./cta-banner";
import { footerMock } from "./footer";

export const homePageContent: HomePageContent = {
  hero: {
    topBadges: [
      { label: "Live", variant: "live" },
      { label: "30K+ Products", variant: "metric" },
      { label: "11K+ users", variant: "metric" },
    ],
    headline: "MENA’s Leading Digital",
    highlight: "Product Marketplace",
    subheadline:
      "Games, Gift Cards, Subscriptions, DLCs, Software, and More – With Instant Delivery",
    availabilityLabel: "available items :",
    availableItems: [
      {
        id: "item-1",
        label: "Free Fire",
        icon: { src: item1, alt: "Free Fire" },
      },
      { id: "item-2", label: "NBA 2K", icon: { src: item2, alt: "NBA 2K" } },
      {
        id: "item-3",
        label: "Valorant",
        icon: { src: item3, alt: "Valorant" },
      },
      {
        id: "item-4",
        label: "Apex Legends",
        icon: { src: item4, alt: "Apex Legends" },
      },
      {
        id: "item-5",
        label: "Available Item 5",
        icon: { src: item5, alt: "Available Item 5" },
      },
    ],
    paymentLogos: [
      {
        id: "b1",
        label: "Payment method 1",
        icon: { src: b1, alt: "Payment method 1" },
      },
      {
        id: "b2",
        label: "Payment method 2",
        icon: { src: b2, alt: "Payment method 2" },
      },
      {
        id: "b3",
        label: "Payment method 3",
        icon: { src: b3, alt: "Payment method 3" },
      },
      {
        id: "b4",
        label: "Payment method 4",
        icon: { src: b4, alt: "Payment method 4" },
      },
      {
        id: "b5",
        label: "Payment method 5",
        icon: { src: b5, alt: "Payment method 5" },
      },
      {
        id: "b6",
        label: "Payment method 6",
        icon: { src: b6, alt: "Payment method 6" },
      },
      {
        id: "b7",
        label: "Payment method 7",
        icon: { src: b7, alt: "Payment method 7" },
      },
      {
        id: "b8",
        label: "Payment method 8",
        icon: { src: b8, alt: "Payment method 8" },
      },
      {
        id: "b9",
        label: "Payment method 9",
        icon: { src: b9, alt: "Payment method 9" },
      },
      {
        id: "b10",
        label: "Payment method 10",
        icon: { src: b10, alt: "Payment method 10" },
      },
      {
        id: "b11",
        label: "Payment method 11",
        icon: { src: b11, alt: "Payment method 11" },
      },
      {
        id: "b12",
        label: "Payment method 12",
        icon: { src: b12, alt: "Payment method 12" },
      },
      {
        id: "b13",
        label: "Payment method 13",
        icon: { src: b13, alt: "Payment method 13" },
      },
      {
        id: "b14",
        label: "Payment method 14",
        icon: { src: b14, alt: "Payment method 14" },
      },
      {
        id: "b15",
        label: "Payment method 15",
        icon: { src: b15, alt: "Payment method 15" },
      },
      {
        id: "b16",
        label: "Payment method 16",
        icon: { src: b16, alt: "Payment method 16" },
      },
    ],
  },
  bestsellers: {
    title: "Bestsellers",
    subtitle: "Top-rated products loved by thousands",
    actionLabel: "View All Best Sellers",
    products: bestsellersMock,
  },
  categories: {
    title: "Browse by Category",
    subtitle: "Explore millions of digital products",
    actionLabel: "View All Categories",
    items: categoriesMock,
  },
  whyEga: {
    title: "Why Buy From EGA?",
    subtitle: "Trusted by millions across MENA for secure digital purchases",
    benefits: whyEgaBenefitsMock,
    stats: whyEgaStatsMock,
  },
  ctaBanner: ctaBannerMock,
  footer: footerMock,
};
