import { homePageContent } from "@/data";
import {
  BestsellersSection,
  CategoriesSection,
  CtaBannerSection,
  HeroSection,
  SiteFooter,
  WhyEgaSection,
} from "@/components/sections";
import { PageBackground } from "@/components/common/page-background";

export function HomePage() {
  const { hero, bestsellers, categories, whyEga, ctaBanner, footer } =
    homePageContent;

  return (
    <main className="relative min-h-screen overflow-hidden">
      <PageBackground />

      <HeroSection
        topBadges={hero.topBadges}
        headline={hero.headline}
        highlight={hero.highlight}
        subheadline={hero.subheadline}
        availabilityLabel={hero.availabilityLabel}
        availableItems={hero.availableItems}
        paymentLogos={hero.paymentLogos}
      />
      <BestsellersSection
        title={bestsellers.title}
        subtitle={bestsellers.subtitle}
        actionLabel={bestsellers.actionLabel}
        products={bestsellers.products}
      />
      <CategoriesSection
        title={categories.title}
        subtitle={categories.subtitle}
        actionLabel={categories.actionLabel}
        items={categories.items}
      />
      <WhyEgaSection
        title={whyEga.title}
        subtitle={whyEga.subtitle}
        benefits={whyEga.benefits}
        stats={whyEga.stats}
      />
      <CtaBannerSection {...ctaBanner} />
      <SiteFooter {...footer} />
    </main>
  );
}
