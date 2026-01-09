import type { LogoLink } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  items: LogoLink[];
  className?: string;
};

export function PaymentLogosStrip({ items, className }: Props) {
  return (
    <div className={cn("w-full", className)}>
      <div
        aria-label="Supported payment methods"
        className={cn(
          "flex w-full items-center",
          "flex-nowrap", 
          "justify-between", 
          "gap-6", 
          "overflow-x-auto",
          "py-2",
          "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        )}
      >
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            aria-label={it.label}
            className={cn(
              "shrink-0", 
              "h-8 w-8 sm:h-9 sm:w-9", 
              "opacity-90 transition",
              "hover:opacity-100 hover:scale-105",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            )}
          >
            <img
              src={it.icon.src}
              alt={it.icon.alt}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
