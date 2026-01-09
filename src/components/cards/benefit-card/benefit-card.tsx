import { BadgeCheck, Headphones, Shield, Zap } from "lucide-react";
import type { BenefitCard as BenefitCardType } from "@/lib/types";
import { cn } from "@/lib/utils";

function BenefitIcon({ name }: { name: BenefitCardType["icon"] }) {
  const cls = "h-5 w-5";
  switch (name) {
    case "zap":
      return <Zap className={cn(cls, "text-yellow-400")} />;
    case "shield":
      return <Shield className={cn(cls, "text-emerald-400")} />;
    case "badge-check":
      return <BadgeCheck className={cn(cls, "text-violet-400")} />;
    case "headphones":
      return <Headphones className={cn(cls, "text-orange-400")} />;
    default:
      return null;
  }
}

type Props = {
  item: BenefitCardType;
  className?: string;
};

export function BenefitCard({ item, className }: Props) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur",
        className
      )}
    >
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
        <BenefitIcon name={item.icon} />
      </div>

      <div className="mt-4 text-2xl font-semibold text-white">
        {item.metric}
      </div>
      <div className="mt-1 text-sm font-medium text-white/90">{item.title}</div>
      <p className="mt-2 text-xs text-white/50">{item.description}</p>
    </div>
  );
}
