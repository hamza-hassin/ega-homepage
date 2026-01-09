import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Star,
  Twitter,
} from "lucide-react";

import type { FooterData } from "@/lib/types";
import { cn } from "@/lib/utils";
import egaLogo from "@/assets/images/ega-logo.svg";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

function SocialIcon({ name }: { name: FooterData["social"][number]["icon"] }) {
  const cls = "h-4 w-4";
  switch (name) {
    case "facebook":
      return <Facebook className={cls} />;
    case "twitter":
      return <Twitter className={cls} />;
    case "instagram":
      return <Instagram className={cls} />;
    case "linkedin":
      return <Linkedin className={cls} />;
    default:
      return null;
  }
}

type Props = FooterData & {
  className?: string;
};

export function SiteFooter({
  description,
  newsletterLabel,
  newsletterPlaceholder,
  social,
  groups,
  legalLinks,
  copyright,
  paymentLabel,
  payments,
  trust,
  className,
}: Props) {
  return (
    <footer className={cn("pt-14 pb-8", className)}>
      <div className="mx-auto w-full max-w-screen-2xl px-6">
        {/* trust badge */}
        <div className="flex flex-col items-center text-center">
          <div className="text-sm font-medium text-white/90">{trust.title}</div>
          <div className="mt-2 flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className="inline-flex h-6 w-6 items-center justify-center rounded bg-emerald-600/90"
                aria-hidden="true"
              >
                <Star className="h-4 w-4 text-white" />
              </span>
            ))}
          </div>
          <div className="mt-2 text-xs text-white/60">{trust.reviewsLabel}</div>
          <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-white">
            <Star className="h-4 w-4 text-emerald-500" />
            {trust.brand}
          </div>
        </div>

    
        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
     
          <div className="w-full max-w-sm">
            <div className="flex items-center gap-3">
              <img src={egaLogo} alt="EGA" className="h-10 w-auto" />
              <div className="leading-tight">
                <div className="text-xl font-semibold text-white">EGA</div>
                <div className="text-sm font-semibold text-orange-400">
                  Marketplace
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm text-white/55">{description}</p>

            <div className="mt-5 flex items-center gap-3">
              {social.map((s) => (
                <Button
                  key={s.id}
                  type="button"
                  size="icon"
                  variant="outline"
                  className="h-9 w-9 border-white/15 bg-transparent text-white/70 hover:bg-white/5 hover:text-white"
                  aria-label={s.label}
                >
                  <SocialIcon name={s.icon} />
                </Button>
              ))}
            </div>

            <div className="mt-6">
              <div className="text-sm font-medium text-white/85">
                {newsletterLabel}
              </div>

              <div className="mt-3 flex items-center gap-2">
                <div className="relative flex-1">
                  <Input
                    placeholder={newsletterPlaceholder}
                    className={cn(
                      "border-white/15 bg-white/5 pr-10 text-white placeholder:text-white/40"
                    )}
                  />
                  <Mail className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
                </div>
              </div>
            </div>
          </div>

  
          <div className="flex flex-1 flex-wrap gap-10 lg:justify-end">
            {groups.map((g) => (
              <div key={g.id} className="min-w-[160px]">
                <div className="text-sm font-semibold text-white/85">
                  {g.title}
                </div>
                <div className="mt-4 flex flex-col gap-3">
                  {g.links.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      className="text-left text-sm text-white/55 transition hover:text-white"
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>


        <div className="mt-12">
          <Separator className="bg-white/10" />

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2 text-xs text-white/45 sm:flex-row sm:items-center sm:gap-5">
              <span>{copyright}</span>

              <div className="flex items-center gap-4">
                {legalLinks.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    className="text-white/45 transition hover:text-white/70"
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <div className="text-xs text-white/45">{paymentLabel}</div>

              <div className="flex flex-wrap items-center gap-2">
                {payments.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-center rounded-md border border-white/10 bg-white/5 px-3 py-2"
                    aria-label={p.label}
                  >
                    <img
                      src={p.icon.src}
                      alt={p.icon.alt}
                      className="h-4 w-auto object-contain"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
