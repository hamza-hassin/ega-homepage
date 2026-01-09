import { ArrowRight } from "lucide-react";

import type { CtaBanner } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Container } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import egaLogo from "@/assets/images/ega-logo.svg";

type Props = CtaBanner & {
  className?: string;
};

export function CtaBannerSection({
  title,
  highlight,
  description,
  primaryAction,
  secondaryAction,
  logoAlt = "EGA",
  className,
}: Props) {
  return (
    <section className={cn("py-12 sm:py-16", className)}>
      <Container>
        <Card className="border-white/10 bg-white/5 backdrop-blur">
          <CardContent className="flex flex-col items-center px-6 py-10 text-center sm:px-10">
            <img
              src={egaLogo}
              alt={logoAlt}
              className="h-12 w-auto"
              loading="lazy"
            />

            <h2 className="mt-6 text-pretty text-xl font-semibold text-white sm:text-2xl">
              {title} <span className="text-orange-400">{highlight}</span>
            </h2>

            <p className="mt-3 max-w-2xl text-sm text-white/55">
              {description}
            </p>

            <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center">
              <Button
                type="button"
                variant="outline"
                className={cn(
                  "w-full border-white/15 bg-transparent text-white/85 hover:bg-white/5 hover:text-white sm:w-56",
                  "justify-center gap-2"
                )}
              >
                {secondaryAction.label}
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Button
                type="button"
                className={cn(
                  "w-full bg-orange-500 text-black hover:bg-orange-400 sm:w-56",
                  "justify-center gap-2"
                )}
              >
                {primaryAction.label}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </Container>
    </section>
  );
}
