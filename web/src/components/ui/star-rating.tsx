import React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  className?: string;
}

export function StarRating({ rating, reviewCount, className }: StarRatingProps) {
  const roundedRating = Math.round(rating);
  
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={12}
            className={cn(
              "fill-current",
              star <= roundedRating ? "text-star" : "text-border-strong"
            )}
          />
        ))}
      </div>
      <span className="text-[13px] font-medium text-text-main">
        {rating.toFixed(1)}
      </span>
      {reviewCount !== undefined && (
        <span className="text-[13px] text-text-3">
          ({reviewCount})
        </span>
      )}
    </div>
  );
}
