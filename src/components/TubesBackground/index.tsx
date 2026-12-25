import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { TubesBackgroundProps } from "@/components/TubesBackground/types";

export function TubesBackground({
  children,
  className,
}: TubesBackgroundProps & { children: ReactNode }) {
  return (
    <div
      className={cn(
        "relative overflow-x-clip",
        className,
      )}
    >
      {children}
    </div>
  );
}
