import type { AvailableItem, HeroBadge, LogoLink } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Container } from "@/components/common";
import { AvailableItemsCarousel } from "./available-items-carousel";
import { TopBadgePill } from "./top-badge-pill";
import { PaymentLogosStrip } from "./payment-logos-strip";

type Props = {
  topBadges: HeroBadge[];
  headline: string;
  highlight: string;
  subheadline: string;
  availabilityLabel?: string;
  availableItems: AvailableItem[];
  className?: string;
  paymentLogos: LogoLink[];
};

export function HeroSection({
  topBadges,
  headline,
  highlight,
  subheadline,
  availabilityLabel = "available items :",
  availableItems,
  className,
  paymentLogos,
}: Props) {
  return (
    <section className={cn("relative overflow-hidden", className)}>
      <Container className="relative mx-auto w-full max-w-screen-2xl px-6 py-14 text-center sm:py-20">
        <TopBadgePill items={topBadges} />

        <h1 className="mt-6 text-balance text-3xl font-bold tracking-tight text-white sm:text-5xl">
          {headline}
          <br />
          <span className="bg-gradient-to-r from-orange-500 to-amber-300 bg-clip-text text-transparent">
            {highlight}
          </span>
        </h1>

        <p className="mt-4 max-w-10xl text-pretty text-sm text-white/70 sm:text-base">
          {subheadline}
        </p>

        <div className="mt-10 w-full md:w-[50%] mx-auto">
          <AvailableItemsCarousel
            label={availabilityLabel}
            items={availableItems}
          />
        </div>
        <PaymentLogosStrip className="mt-10" items={paymentLogos} />
      </Container>
    </section>
  );
}
