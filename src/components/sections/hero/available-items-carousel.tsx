import type { AvailableItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { AvailableItemTile } from "./available-item-tile";

type Props = {
  label: string;
  items: AvailableItem[];
  className?: string;
};

export function AvailableItemsCarousel({ label, items, className }: Props) {
  return (
    <div className={cn("w-full", className)}>
      <div className="mb-3 text-xs uppercase tracking-wide text-white/60">
        {label}
      </div>

      <div className="relative mx-auto w-full sm:w-11/12 md:w-4/5 lg:w-2/3">
        <Carousel
          opts={{
            align: "center",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="gap-2 sm:gap-3">
            {items.map((item) => (
              <CarouselItem key={item.id} className={cn("basis-auto")}>
                <div className="flex ">
                  <AvailableItemTile item={item} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="left-[-3rem] border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white" />
          <CarouselNext className="right-[-3rem] border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white" />
        </Carousel>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-10 bg-gradient-to-r from-black/35 to-transparent sm:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-10 bg-gradient-to-l from-black/35 to-transparent sm:block"
        />
      </div>
    </div>
  );
}
