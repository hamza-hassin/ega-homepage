import type { Price } from "@/lib/types";

export function formatPrice(price: Price): string {
  return `$${price.amount.toFixed(2)}`;
}

export function formatSoldCount(count?: number): string {
  if (!count) return "";
  return count >= 1000
    ? `${Math.round(count / 100) / 10}k sold`
    : `${count} sold`;
}
