import React from "react";
import Link from "next/link";
import { LOCATIONS, BRANDS, fmtRating, fmtNum } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/ui/star-rating";

export function LocationResults({ query = "", filters = {} }: { query?: string; filters?: any }) {
  const cat = filters.cat || "all";
  const city = filters.city || "Tất cả";
  const minRating = parseFloat(filters.rating || "0");
  const verifiedOnly = filters.verified === "true";
  const brandFilter = filters.brands ? filters.brands.split(",") : [];

  const locs = LOCATIONS.filter(l => {
    // 1. Search Query
    if (query && !(l.name + l.address + l.type).toLowerCase().includes(query.toLowerCase())) return false;

    // 2. Category
    if (cat && cat !== "all") {
      const brandObj = l.brand ? BRANDS[l.brand] : null;
      const brandInd = brandObj ? brandObj.industry : "";
      const industryMap: Record<string, string> = {
        bds: "Bất động sản",
        baohiem: "Bảo hiểm",
        fnb: "F&B",
        taichinh: "Tài chính",
        education: "Giáo dục",
        beauty: "Làm đẹp & Spa",
        xeco: "Xe cộ",
      };
      if (industryMap[cat] && brandInd !== industryMap[cat]) {
        const matchesCat = l.categories.some(c => c.toLowerCase().includes(industryMap[cat].toLowerCase()));
        if (!matchesCat) return false;
      }
    }

    // 3. City
    if (city && city !== "Tất cả") {
      if (!l.address.toLowerCase().includes(city.toLowerCase()) && !l.name.toLowerCase().includes(city.toLowerCase())) return false;
    }

    // 4. Rating
    if (minRating > 0) {
      if (l.rating < minRating) return false;
    }

    // 5. Verified
    if (verifiedOnly) {
      if (!l.verified) return false;
    }

    // 6. Brand
    if (brandFilter.length > 0) {
      if (!brandFilter.includes(l.brand)) return false;
    }
    return true;
  });

  return (
    <div className="flex flex-col gap-2 pb-7">
      {locs.map(l => {
        const brand = l.brand ? BRANDS[l.brand] : null;
        return (
          <Link key={l.id} href={`/location/${l.id}`} className="flex flex-col md:flex-row gap-3.5 md:gap-4 p-3.5 bg-surface border border-border rounded-lg cursor-pointer hover:border-border-strong hover:shadow-premium-soft transition-all active-premium group">
            {/* Left section: Photo + Info */}
            <div className="flex-1 flex gap-3.5 min-w-0">
              <div className="w-20 h-16 rounded-md shrink-0 flex items-center justify-center text-xl" style={{ backgroundColor: l.primaryPhotoBg }}>
                📍
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                  <span className="font-sans font-semibold text-[14px] text-text-main group-hover:text-accent transition-colors truncate">{l.name}</span>
                  <span className="font-mono text-[10px] text-text-3">· ID {l.id.toUpperCase()}</span>
                </div>
                <div className="font-sans text-[13px] text-text-2 mb-1.5">
                  {l.type} {brand && <>· <span className="text-accent font-medium">{brand.name}</span></>}
                </div>
                <div className="flex gap-4 font-sans text-[12px] text-text-2 flex-wrap">
                  <span className="truncate">📍 {l.address}</span>
                  <span>👥 {l.agents} agents</span>
                  <span>📷 {l.photos} ảnh</span>
                </div>
              </div>
            </div>
            
            {/* Right section: Rating and Status */}
            <div className="w-full md:w-[130px] shrink-0 text-left md:text-right flex md:flex-col justify-between items-center md:items-end mt-3 pt-3 md:mt-0 md:pt-0 border-t border-border md:border-none">
              <div>
                <div className="flex md:justify-end gap-1 items-center mb-0.5">
                  <StarRating rating={l.rating} />
                  <span className="font-sans text-[13px] font-semibold text-text-main">{fmtRating(l.rating)}</span>
                </div>
                <div className="font-mono text-[10px] text-text-3">{fmtNum(l.reviewCount)} đánh giá</div>
              </div>
              <div className="mt-2 md:mt-2">
                <Badge kind={l.openNow ? "verified" : "neutral"}>{l.openNow ? "● Đang mở" : "○ Đóng cửa"}</Badge>
              </div>
            </div>
          </Link>
        );
      })}
      
      {!locs.length && (
        <div className="p-8 text-center text-text-3 font-sans text-[13px]">
          Không tìm thấy địa điểm phù hợp.
        </div>
      )}
    </div>
  );
}
