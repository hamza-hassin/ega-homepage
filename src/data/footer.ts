import type { FooterData } from "@/lib/types";

import pay1 from "@/assets/images/pay/b1.png";
import pay2 from "@/assets/images/pay/b2.png";
import pay3 from "@/assets/images/pay/b3.png";
import pay4 from "@/assets/images/pay/b4.png";
import pay5 from "@/assets/images/pay/b5.png";

export const footerMock: FooterData = {
  description:
    "MENA’s leading digital products marketplace. Buy and sell games, gift cards, software, and more with complete confidence.",

  newsletterLabel: "Subscribe to our newsletter",
  newsletterPlaceholder: "Your email",

  social: [
    { id: "fb", label: "Facebook", icon: "facebook" },
    { id: "tw", label: "Twitter", icon: "twitter" },
    { id: "ig", label: "Instagram", icon: "instagram" },
    { id: "in", label: "LinkedIn", icon: "linkedin" },
  ],

  groups: [
    {
      id: "marketplace",
      title: "Marketplace",
      links: [
        { id: "browse", label: "Browse Products" },
        { id: "categories", label: "Categories" },
        { id: "best", label: "Best Sellers" },
        { id: "new", label: "New Arrivals" },
        { id: "flash", label: "Flash Sales" },
      ],
    },
    {
      id: "sell",
      title: "Sell",
      links: [
        { id: "start", label: "Start Selling" },
        { id: "dashboard", label: "Seller Dashboard" },
        { id: "guide", label: "Seller Guide" },
        { id: "commission", label: "Commission Rates" },
        { id: "support", label: "Seller Support" },
      ],
    },
    {
      id: "support",
      title: "Support",
      links: [
        { id: "help", label: "Help Center" },
        { id: "contact", label: "Contact Us" },
        { id: "track", label: "Track Order" },
        { id: "buyer", label: "Buyer Protection" },
        { id: "report", label: "Report Issue" },
      ],
    },
    {
      id: "company",
      title: "Company",
      links: [
        { id: "about", label: "About EGA" },
        { id: "careers", label: "Careers" },
        { id: "press", label: "Press Kit" },
        { id: "blog", label: "Blog" },
        { id: "partners", label: "Partnerships" },
      ],
    },
  ],

  legalLinks: [
    { id: "terms", label: "Terms of Service" },
    { id: "privacy", label: "Privacy Policy" },
    { id: "cookie", label: "Cookie Policy" },
  ],

  copyright: "© 2025 EGA Marketplace. All rights reserved.",

  paymentLabel: "We Accept:",
  payments: [
    { id: "visa", label: "Visa", icon: { src: pay1, alt: "Visa" } },
    { id: "mc", label: "Mastercard", icon: { src: pay2, alt: "Mastercard" } },
    {
      id: "applepay",
      label: "Apple Pay",
      icon: { src: pay3, alt: "Apple Pay" },
    },
    { id: "mada", label: "mada", icon: { src: pay4, alt: "mada" } },
    { id: "stcpay", label: "STC Pay", icon: { src: pay5, alt: "STC Pay" } },
  ],

  trust: {
    title: "Excellent",
    reviewsLabel: "Based on 456 reviews",
    brand: "Trustpilot",
  },
};
