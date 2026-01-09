import * as React from "react";
import { cn } from "@/lib/utils";

type Props = React.HTMLAttributes<HTMLDivElement>;

export function Container({ className, ...props }: Props) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-4", className)}
      {...props}
    />
  );
}
