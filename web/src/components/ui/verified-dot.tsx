import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface VerifiedDotProps {
  className?: string;
}

export function VerifiedDot({ className }: VerifiedDotProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center w-3.5 h-3.5 bg-accent rounded-full shrink-0",
        className
      )}
      title="Verified"
    >
      <Check size={9} strokeWidth={3} className="text-surface" />
    </div>
  );
}
