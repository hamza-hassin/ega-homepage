import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Container } from "@/components/common";
import { ProductCard } from "@/components/cards/product-card";

type Props = {
  title: string;
  subtitle?: string;
  actionLabel: string;
  products: Product[];
  className?: string;
};

export function BestsellersSection({
  title,
  subtitle,
  actionLabel,
  products,
  className,
}: Props) {
  return (
    <section className={cn("py-10 sm:py-14", className)}>
      <Container>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-white sm:text-xl">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-1 text-xs text-white/50 sm:text-sm">
                {subtitle}
              </p>
            ) : null}
          </div>

          <button
            type="button"
            className={cn(
              "rounded-md border border-white/10 bg-white/5 px-4 py-2",
              "text-xs text-white/80 transition hover:bg-white/10"
            )}
          >
            {actionLabel}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
