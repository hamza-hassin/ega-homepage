import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  action?: {
    label: string;
    href: string;
  };
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  align = "left",
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        align === "center" ? "items-center text-center" : "items-start",
        className
      )}
    >
      <div className="flex w-full items-center justify-between gap-3">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
          {title}
        </h2>

        {action ? (
          <a
            href={action.href}
            className="text-sm text-muted-foreground hover:text-foreground transition"
          >
            {action.label}
          </a>
        ) : null}
      </div>

      {subtitle ? (
        <p className="max-w-2xl text-sm text-muted-foreground">{subtitle}</p>
      ) : null}
    </div>
  );
}
