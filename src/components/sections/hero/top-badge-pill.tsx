import * as React from "react";
import type { HeroBadge } from "@/lib/types";
import { cn } from "@/lib/utils";

export function TopBadgePill({ items }: { items: HeroBadge[] }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 backdrop-blur">
      {items.map((it, idx) => (
        <React.Fragment key={`${it.label}-${idx}`}>
          <span className={cn(it.variant === "live" && "text-emerald-400")}>
            {it.label}
          </span>
          {idx !== items.length - 1 && (
            <span aria-hidden="true" className="text-white/30">
              •
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
