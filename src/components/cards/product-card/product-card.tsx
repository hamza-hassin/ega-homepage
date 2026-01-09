import { Heart, ShoppingCart, Star, Zap } from "lucide-react";

import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { formatPrice, formatSoldCount } from "@/lib/format";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type Props = {
  product: Product;
  className?: string;
};

export function ProductCard({ product, className }: Props) {
  return (
    <Card
      className={cn(
        "overflow-hidden rounded-2xl border-white/10 bg-white/5 text-white backdrop-blur",
        className
      )}
    >
      <CardHeader className="p-0">
        <div className="relative">
          <img
            src={product.image.src}
            alt={product.image.alt}
            loading="lazy"
            className="block h-40 w-full object-cover sm:h-44"
          />

          {typeof product.discountPercent === "number" ? (
            <Badge className="absolute left-3 top-3 bg-red-500 px-2 py-1 text-[11px] font-semibold text-white hover:bg-red-500">
              -{product.discountPercent}%
            </Badge>
          ) : null}
          <Button
            type="button"
            size="icon"
            variant="ghost"
            aria-label="Add to favorites"
            className={cn(
              "absolute right-3 top-3 h-8 w-8 rounded-full",
              "bg-black/40 text-white/80 backdrop-blur",
              "hover:bg-black/55 hover:text-white"
            )}
          >
            <Heart className="h-4 w-4" />
          </Button>
        </div>

      
      </CardHeader>

      <CardContent className="p-4 pt-0">
        <div className="text-[11px] text-orange-400">{product.category}</div>
        <h3 className=" line-clamp-1 text-sm font-semibold">
          {product.title}
        </h3>

     
        <div className="mt-2 text-xs text-white/50">{product.seller.name}</div>

        <Separator className="my-3 bg-white/10" />

   
        <div className="flex items-center justify-between text-xs text-white/60">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-white/80">
              <Star className="h-4 w-4 text-yellow-400" />
              <span>{product.rating.value.toFixed(1)}</span>
            </div>
            <span>•</span>
            <span>{formatSoldCount(product.rating.soldCount)}</span>
          </div>

          <span className="flex items-center gap-1 text-emerald-400">
            <Zap className="h-3.5 w-3.5" />
            {product.delivery === "instant" ? "Instant" : "Manual"}
          </span>
        </div>

        <div className="mt-3 flex items-end justify-between gap-3">
          <div>
            <div className="text-lg font-bold text-orange-400">
              {formatPrice(product.price)}
            </div>
            {product.originalPrice ? (
              <div className="text-xs text-white/40 line-through">
                {formatPrice(product.originalPrice)}
              </div>
            ) : null}
          </div>

          <Button
            type="button"
            className={cn(
              "h-9 rounded-xl bg-orange-500 px-4 text-xs font-medium text-white",
              "hover:bg-orange-400"
            )}
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            View details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
