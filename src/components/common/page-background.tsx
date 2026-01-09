import { cn } from "@/lib/utils";

type Props = {
  className?: string;
};

export function PageBackground({ className }: Props) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 -z-10", className)}
    >

      <div className="absolute inset-0 bg-[#0b0b0f]" />


      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.10),rgba(0,0,0,0.85)_65%)]" />

  
      <div className="absolute left-1/2 top-10 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl" />
    </div>
  );
}
