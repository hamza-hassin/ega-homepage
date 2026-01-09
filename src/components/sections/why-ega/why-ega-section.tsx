import type { BenefitCard as BenefitCardType, StatItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Container } from "@/components/common";
import { StatsStrip } from "./stats-strip";
import { BenefitCard } from "@/components/cards/benefit-card";

type Props = {
  title: string;
  subtitle?: string;
  benefits: BenefitCardType[];
  stats: StatItem[];
  className?: string;
};

export function WhyEgaSection({
  title,
  subtitle,
  benefits,
  stats,
  className,
}: Props) {
  return (
    <section className={cn("py-12 sm:py-16", className)}>
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-xl font-semibold text-white sm:text-2xl">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-2 text-xs text-white/55 sm:text-sm">{subtitle}</p>
          ) : null}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {benefits.map((b) => (
            <BenefitCard key={b.id} item={b} />
          ))}
        </div>

        <StatsStrip items={stats} />
      </Container>
    </section>
  );
}
