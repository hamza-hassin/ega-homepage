import type { Product } from "@/lib/types";

// images
import bs1 from "@/assets/images/bestseller/bs1.png";
import bs2 from "@/assets/images/bestseller/bs2.png";
import bs3 from "@/assets/images/bestseller/bs3.png";
import bs4 from "@/assets/images/bestseller/bs4.png";
import bs5 from "@/assets/images/bestseller/bs5.png";
import bs6 from "@/assets/images/bestseller/bs6.png";

export const bestsellersMock: Product[] = [
  {
    id: "ps-store-50",
    title: "PlayStation Store $50",
    category: "Gift Card",
    image: {
      src: bs1,
      alt: "PlayStation Store $50 Gift Card",
    },
    discountPercent: 2,
    seller: {
      id: "gamevault",
      name: "GameVault",
      isVerified: true,
    },
    rating: {
      value: 4.9,
      soldCount: 2341,
    },
    delivery: "instant",
    price: {
      amount: 48.99,
      currency: "USD",
    },
    originalPrice: {
      amount: 50,
      currency: "USD",
    },
  },

  {
    id: "xbox-game-pass-3m",
    title: "Xbox Game Pass 3 Months",
    category: "Subscription",
    image: {
      src: bs2,
      alt: "Xbox Game Pass 3 Months",
    },
    discountPercent: 45,
    seller: {
      id: "xbox-store",
      name: "Xbox Store",
      isVerified: true,
    },
    rating: {
      value: 4.9,
      soldCount: 1567,
    },
    delivery: "instant",
    price: {
      amount: 29.99,
      currency: "USD",
    },
    originalPrice: {
      amount: 54.99,
      currency: "USD",
    },
  },

  {
    id: "steam-wallet-100",
    title: "Steam Wallet $100",
    category: "Gift Card",
    image: {
      src: bs3,
      alt: "Steam Wallet $100",
    },
    discountPercent: 10,
    seller: {
      id: "steamkeys-pro",
      name: "SteamKeys Pro",
      isVerified: true,
    },
    rating: {
      value: 5.0,
      soldCount: 3242,
    },
    delivery: "instant",
    price: {
      amount: 26.99,
      currency: "USD",
    },
    originalPrice: {
      amount: 30,
      currency: "USD",
    },
  },

  {
    id: "valorant-5350-vp",
    title: "Valorant 5350 VP",
    category: "Game Currency",
    image: {
      src: bs4,
      alt: "Valorant 5350 VP",
    },
    discountPercent: 15,
    seller: {
      id: "riot-games",
      name: "Riot Games",
      isVerified: true,
    },
    rating: {
      value: 4.8,
      soldCount: 987,
    },
    delivery: "instant",
    price: {
      amount: 17.99,
      currency: "USD",
    },
    originalPrice: {
      amount: 21,
      currency: "USD",
    },
  },

  {
    id: "rank-boost-diamond",
    title: "Rank Boost – Diamond",
    category: "Game Service",
    image: {
      src: bs5,
      alt: "Rank Boost Diamond",
    },
    discountPercent: 45,
    seller: {
      id: "proboost",
      name: "ProBoost",
      isVerified: true,
    },
    rating: {
      value: 4.9,
      soldCount: 786,
    },
    delivery: "instant",
    price: {
      amount: 56.99,
      currency: "USD",
    },
    originalPrice: {
      amount: 77,
      currency: "USD",
    },
  },

  {
    id: "fifa-24-ultimate",
    title: "FIFA 24 Ultimate Edition",
    category: "Game Key",
    image: {
      src: bs6,
      alt: "FIFA 24 Ultimate Edition",
    },
    discountPercent: 15,
    seller: {
      id: "ea-keys",
      name: "EA Keys",
      isVerified: true,
    },
    rating: {
      value: 4.8,
      soldCount: 87,
    },
    delivery: "instant",
    price: {
      amount: 19.99,
      currency: "USD",
    },
    originalPrice: {
      amount: 45,
      currency: "USD",
    },
  },
];
