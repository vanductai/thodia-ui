import React from "react";
import Link from "next/link";
import { BRANDS, LOCATIONS, AGENTS, fmtRating, fmtNum } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/ui/star-rating";

export function BrandResults({ query = "", filters = {} }: { query?: string; filters?: any }) {
  const cat = filters.cat || "all";
  const city = filters.city || "Tất cả";
  const minRating = parseFloat(filters.rating || "0");
  const verifiedOnly = filters.verified === "true";
  const brandFilter = filters.brands ? filters.brands.split(",") : [];

  const brands = Object.values(BRANDS).filter(b => {
    // 1. Search Query
    if (query && !b.name.toLowerCase().includes(query.toLowerCase()) && !b.tagline.toLowerCase().includes(query.toLowerCase())) return false;

    // 2. Category
    if (cat && cat !== "all") {
      const industryMap: Record<string, string> = {
        bds: "Bất động sản",
        baohiem: "Bảo hiểm",
        fnb: "F&B",
        taichinh: "Tài chính",
        education: "Giáo dục",
        beauty: "Làm đẹp & Spa",
        xeco: "Xe cộ",
      };
      if (industryMap[cat] && b.industry !== industryMap[cat]) return false;
    }

    // 3. City
    if (city && city !== "Tất cả") {
      const hasLocInCity = LOCATIONS.some(l => l.brand === b.id && l.address.toLowerCase().includes(city.toLowerCase()));
      const hasAgentInCity = AGENTS.some(a => a.brand === b.id && a.location.toLowerCase().includes(city.toLowerCase()));
      if (!hasLocInCity && !hasAgentInCity) return false;
    }

    // 4. Rating
    if (minRating > 0) {
      if (b.rating < minRating) return false;
    }

    // 5. Verified
    if (verifiedOnly) {
      if (!b.verified) return false;
    }

    // 6. Brand Filter
    if (brandFilter.length > 0) {
      if (!brandFilter.includes(b.id)) return false;
    }
    return true;
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-7">
      {brands.map(b => (
        <Link key={b.id} href={`/brand/${b.id}`} className="block bg-surface border border-border rounded-lg overflow-hidden cursor-pointer hover:border-border-strong hover:shadow-sm transition-all group">
          <div className="h-16 relative" style={{ backgroundColor: b.cover }}>
            <div className="absolute top-2.5 right-2.5">
              <Badge kind="kyc">VERIFIED MERCHANT</Badge>
            </div>
          </div>
          <div className="p-3.5">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
              <div>
                <div className="font-sans font-bold text-[15px] text-text-main group-hover:text-accent transition-colors">{b.name}</div>
                <div className="font-sans text-[12px] text-text-2 mt-0.5">{b.tagline}</div>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <div className="flex gap-1 items-center sm:justify-end">
                  <StarRating rating={b.rating} />
                  <span className="font-sans text-[13px] font-semibold text-text-main">{fmtRating(b.rating)}</span>
                </div>
                <div className="font-mono text-[10px] text-text-3">{fmtNum(b.reviews)} đánh giá</div>
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-0 pt-2.5 border-t border-border">
              {[
                ["Agents", b.agents],
                ["Chi nhánh", b.locations],
                ["Sản phẩm", b.products],
                ["Từ", b.founded]
              ].map(([k, v]) => (
                <div key={k}>
                  <div className="font-mono text-[16px] font-semibold text-text-main">{v}</div>
                  <div className="font-mono text-[9px] text-text-3 tracking-[0.4px] uppercase">{k}</div>
                </div>
              ))}
            </div>
          </div>
        </Link>
      ))}
      
      {!brands.length && (
        <div className="col-span-full p-8 text-center text-text-3 font-sans text-[13px]">
          Không tìm thấy thương hiệu phù hợp.
        </div>
      )}
    </div>
  );
}
