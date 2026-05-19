import React from "react";
import { cn } from "@/lib/utils";

type BadgeKind = "kyc" | "license" | "top" | "verified" | "neutral" | "business-verified" | "google-trusted" | "mdrt" | "topagent2024" | "michelin-bib";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  kind: BadgeKind;
}

export function Badge({ kind, className, ...props }: BadgeProps) {
  const kindStyles: Record<string, string> = {
    kyc: "bg-accent-soft text-accent",
    license: "bg-brand-purple-soft text-brand-purple",
    top: "bg-warning-soft text-warning",
    topagent2024: "bg-warning-soft text-warning",
    "michelin-bib": "bg-danger text-surface", // Assuming Danger color for Michelin
    mdrt: "bg-brand-purple-soft text-brand-purple",
    verified: "bg-success-soft text-success",
    "business-verified": "bg-success-soft text-success",
    "google-trusted": "bg-surface border border-border text-text-2",
    neutral: "bg-bg text-text-2",
  };

  const labelMap: Record<string, string> = {
    kyc: "KYC Verified",
    license: "License",
    top: "Top Agent",
    topagent2024: "Top Agent 2024",
    mdrt: "MDRT",
    "michelin-bib": "Michelin Bib Gourmand",
    verified: "Verified",
    "business-verified": "Business Verified",
    "google-trusted": "Google Trusted",
    neutral: "Info",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-[6px] py-[2px] rounded-[4px] text-[11px] font-mono font-medium uppercase tracking-[0.6px]",
        kindStyles[kind] || kindStyles.neutral,
        className
      )}
      {...props}
    >
      {props.children || labelMap[kind] || kind}
    </span>
  );
}
