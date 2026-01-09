export type CurrencyCode = "TND" |"USD" | "EUR"  ;
export type DeliveryType = "instant" | "manual";

export interface LinkCTA {
  label: string;
  href: string;
  external?: boolean;
}

export interface ImageAsset {
  src: string;
  alt: string;
}


export const CATEGORIES = [
  "Gift Card",
  "Subscription",
  "Game Key",
  "Game Currency",
  "Game Service",
] as const;

export type Category = (typeof CATEGORIES)[number];

/* ----------------------------- Hero models ----------------------------- */

export type HeroBadgeVariant = "live" | "metric" | "default";

export interface HeroBadge {
  label: string;
  variant?: HeroBadgeVariant;
  icon?: string;
}

export interface AvailableItem {
  id: string;
  label: string;
  icon?: ImageAsset;
}

export interface LogoLink {
  id: string;
  label: string;
  icon: ImageAsset;
  href?: string; // optional for now
}
//------------------------------bestseller models -----------------------------//
export interface Price {
  amount: number;
  currency: CurrencyCode;
}


export interface Seller {
  id: string;
  name: string;
  isVerified?: boolean;
  avatarSrc?: string;
}
export interface Rating {
  value: number; // 4.9
  soldCount?: number; // 2341
}

export interface Product {
  id: string;
  title: string;
  category: Category;
  image: ImageAsset;

  discountPercent?: number; 
  isFavorite?: boolean;

  seller: Seller;
  rating: Rating;
  delivery: DeliveryType;

  price: Price;
  originalPrice?: Price;
}
////////////////--category ----/
export interface CategoryCard {
  id: string;
  title: string;
  productCountLabel: string; 
  image: ImageAsset;
  ctaLabel: string;
  icon?: string; 
}

///---------Why EGA ///
export interface BenefitCard {
  id: string;
  icon: "zap" | "shield" | "badge-check" | "headphones";
  metric: string; 
  title: string; 
  description: string;
}

export interface StatItem {
  id: string;
  value: string; 
  label: string; 
}
///---------------------------------CTA______________
export interface CtaBanner {
  title: string;
  highlight: string; // highlighted part inside title
  description: string;
  primaryAction: { label: string };
  secondaryAction: { label: string };
  logoAlt?: string;
}
//____________________footer _____________________________

export interface FooterLink {
  id: string;
  label: string;
  href?: string;
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  links: FooterLink[];
}

export interface FooterData {
  description: string;
  newsletterLabel: string;
  newsletterPlaceholder: string;

  social: Array<{
    id: string;
    label: string;
    icon: "facebook" | "twitter" | "instagram" | "linkedin";
    href?: string;
  }>;

  groups: FooterLinkGroup[];

  legalLinks: FooterLink[];
  copyright: string;

  paymentLabel: string;
  payments: Array<{
    id: string;
    label: string;
    icon: ImageAsset;
  }>;

  trust: {
    title: string; // 
    reviewsLabel: string; 
    brand: string; 
  };
}

/* ------------------------------ Page model ----------------------------- */

export interface HomePageContent {
  hero: {
    topBadges: HeroBadge[];
    headline: string;
    highlight: string;
    subheadline: string;
    availabilityLabel?: string;
    availableItems: AvailableItem[];
    paymentLogos: LogoLink[];
  };
  bestsellers: {
    title: string;
    subtitle?: string;
    actionLabel: string;
    products: Product[];
  };
  categories: {
    title: string;
    subtitle?: string;
    actionLabel: string;
    items: CategoryCard[];
  };
  whyEga: {
    title: string;
    subtitle?: string;
    benefits: BenefitCard[];
    stats: StatItem[];
  };
  ctaBanner: CtaBanner;
  footer: FooterData;
}
