import type { CategoryCard as CategoryCardType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Container } from "@/components/common";
import { CategoryCard } from "@/components/cards/category-card";


type Props = {
  title: string;
  subtitle?: string;
  actionLabel: string;
  items: CategoryCardType[];
  className?: string;
};

export function CategoriesSection({
  title,
  subtitle,
  actionLabel,
  items,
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
          {items.map((item) => (
            <CategoryCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
