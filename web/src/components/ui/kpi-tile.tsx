import React from "react";
import { cn } from "@/lib/utils";

interface KPITileProps {
  label: string;
  value: string | number;
  delta?: string;
  deltaType?: "positive" | "negative" | "neutral";
  subLabel?: string;
  className?: string;
}

export function KPITile({ label, value, delta, deltaType = "neutral", subLabel, className }: KPITileProps) {
  const deltaColor = {
    positive: "text-success",
    negative: "text-danger",
    neutral: "text-text-3",
  }[deltaType];

  return (
    <div className={cn("flex flex-col gap-1 p-3 bg-surface rounded-lg border border-border", className)}>
      <div className="text-[11px] font-mono font-medium text-text-3 uppercase tracking-[0.6px]">
        {label}
      </div>
      <div className="flex items-baseline gap-2">
        <div className="text-2xl font-bold text-text-main tracking-tight">
          {value}
        </div>
        {delta && (
          <div className={cn("text-[11px] font-mono font-medium", deltaColor)}>
            {delta}
          </div>
        )}
      </div>
      {subLabel && (
        <div className="text-[11px] text-text-3">
          {subLabel}
        </div>
      )}
    </div>
  );
}
