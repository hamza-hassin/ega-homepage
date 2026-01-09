import type { BenefitCard, StatItem } from "@/lib/types";

export const whyEgaBenefitsMock: BenefitCard[] = [
  {
    id: "instant",
    icon: "zap",
    metric: "< 30 sec",
    title: "Instant Delivery",
    description: "Get your digital products instantly after purchase",
  },
  {
    id: "protection",
    icon: "shield",
    metric: "100%",
    title: "Buyer Protection",
    description: "Money-back guarantee on all eligible purchases",
  },
  {
    id: "verified",
    icon: "badge-check",
    metric: "15K+",
    title: "Verified Sellers",
    description: "All merchants are vetted and certified by EGA",
  },
  {
    id: "support",
    icon: "headphones",
    metric: "< 2 min",
    title: "24/7 Support",
    description: "Expert customer service ready to help anytime",
  },
];

export const whyEgaStatsMock: StatItem[] = [
  { id: "users", value: "10K+", label: "Active Users" },
  { id: "products", value: "2M+", label: "Products Listed" },
  { id: "rating", value: "4.8/5", label: "Average Rating" },
  { id: "sellers", value: "15K+", label: "Verified Sellers" },
];
