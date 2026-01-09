import type { StatItem } from "@/lib/types";

export function StatsStrip({ items }: { items: StatItem[] }) {
  return (
    <div className="mt-10 border-t border-white/10 pt-6">
      <div className="grid grid-cols-2 gap-6 text-center sm:grid-cols-4">
        {items.map((s) => (
          <div key={s.id}>
            <div className="text-xl font-semibold text-orange-400 sm:text-2xl">
              {s.value}
            </div>
            <div className="mt-1 text-xs text-white/60">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
