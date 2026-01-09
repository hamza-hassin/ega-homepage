import type { AvailableItem } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  item: AvailableItem;
  className?: string;
};

export function AvailableItemTile({ item, className }: Props) {
  return (
    <button
      type="button"
      aria-label={item.label}
      className={cn(
        "group shrink-0",
        "size-[82px] sm:size-[90px] lg:size-[98px]",
        "bg-transparent",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
        className
      )}
    >
      {item.icon ? (
        <span
          className={cn(
            "block h-full w-full overflow-hidden rounded-2xl p-1"
          )}
        >
          <img
            src={item.icon.src}
            alt={item.icon.alt}
            loading="lazy"
            className={cn(
              "h-full w-full object-cover",
              "transform-gpu transition duration-300 ease-out",
              "group-hover:scale-110"
            )}
          />
        </span>
      ) : (
        <span className="text-xs font-semibold text-white">{item.label}</span>
      )}
    </button>
  );
}
