import { Box, Code, Gamepad2, Gift, Star, Users } from "lucide-react";

import type { CategoryCard as CategoryCardType } from "@/lib/types";
import { cn } from "@/lib/utils";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Props = {
  item: CategoryCardType;
  className?: string;
};

function CategoryIcon({ name }: { name?: string }) {
  if (!name) return null;

  const common = "h-5 w-5 text-white/70";
  switch (name) {
    case "gamepad-2":
      return <Gamepad2 className={common} />;
    case "gift":
      return <Gift className={common} />;
    case "star":
      return <Star className={common} />;
    case "code":
      return <Code className={common} />;
    case "users":
      return <Users className={common} />;
    case "box":
      return <Box className={common} />;
    default:
      return null;
  }
}

export function CategoryCard({ item, className }: Props) {
  return (
    <Card
      className={cn(
        "overflow-hidden rounded-2xl border-white/10 bg-white/5 backdrop-blur",
        className
      )}
    >
     
      <div className="relative">
        <img
          src={item.image.src}
          alt={item.image.alt}
          className=" h-40 w-full object-cover sm:h-44"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
      </div>

      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-white sm:text-base">
              {item.title}
            </h3>
            <p className="mt-1 text-xs text-white/50">
              {item.productCountLabel}
            </p>
          </div>

          <div className="mt-0.5">
            <CategoryIcon name={item.icon} />
          </div>
        </div>

        <Button
          type="button"
          className={cn(
            "mt-4 w-full rounded-md bg-orange-500 text-xs font-medium text-white",
            "hover:bg-orange-400"
          )}
        >
          {item.ctaLabel}
        </Button>
      </CardContent>
    </Card>
  );
}
