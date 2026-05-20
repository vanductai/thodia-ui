import React from "react";
import Link from "next/link";
import { PRODUCTS_EXT, BRANDS, AGENTS, LOCATIONS, fmtNum } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { VerifiedDot } from "@/components/ui/verified-dot";

export function ProductResults({ query = "", filters = {} }: { query?: string; filters?: any }) {
  const cat = filters.cat || "all";
  const city = filters.city || "Tất cả";
  const minRating = parseFloat(filters.rating || "0");
  const verifiedOnly = filters.verified === "true";
  const brandFilter = filters.brands ? filters.brands.split(",") : [];

  const products = PRODUCTS_EXT.filter(p => {
    // 1. Search Query
    if (query && !p.name.toLowerCase().includes(query.toLowerCase()) && !p.type.toLowerCase().includes(query.toLowerCase())) return false;
    
    // 2. Category
    if (cat && cat !== "all") {
      const industryMap: Record<string, string> = {
        bds: "BĐS",
        baohiem: "Bảo hiểm",
        fnb: "F&B",
        taichinh: "Tài chính",
        education: "Giáo dục",
        beauty: "Làm đẹp & Spa",
        xeco: "Xe cộ",
      };
      const targetCategory = industryMap[cat];
      if (targetCategory && p.category !== targetCategory) {
        // fallback to brand industry check
        const brandObj = p.brand ? BRANDS[p.brand] : null;
        const mappedBrandInd = cat === "bds" ? "Bất động sản" : cat === "baohiem" ? "Bảo hiểm" : cat === "fnb" ? "F&B" : cat === "taichinh" ? "Tài chính" : cat === "education" ? "Giáo dục" : cat === "xeco" ? "Xe cộ" : "Làm đẹp & Spa";
        if (!brandObj || brandObj.industry !== mappedBrandInd) {
          return false;
        }
      }
    }

    // 3. City
    if (city && city !== "Tất cả") {
      const locationObj = p.locationId ? LOCATIONS.find(l => l.id === p.locationId) : null;
      const addr = locationObj ? locationObj.address : p.location || "";
      if (!addr.toLowerCase().includes(city.toLowerCase()) && !p.location.toLowerCase().includes(city.toLowerCase())) {
        return false;
      }
    }

    // 4. Rating
    if (minRating > 0) {
      const agent = p.agentId ? AGENTS.find(a => a.id === p.agentId) : null;
      const brandObj = p.brand ? BRANDS[p.brand] : null;
      const rate = agent ? agent.rating : brandObj ? brandObj.rating : 0;
      if (rate < minRating) return false;
    }

    // 5. Verified
    if (verifiedOnly) {
      const brandObj = p.brand ? BRANDS[p.brand] : null;
      const agent = p.agentId ? AGENTS.find(a => a.id === p.agentId) : null;
      const verified = (brandObj && brandObj.verified) || (agent && agent.verified);
      if (!verified) return false;
    }

    // 6. Brand
    if (brandFilter.length > 0) {
      if (p.brand === null) {
        if (!brandFilter.includes("__none")) return false;
      } else {
        if (!brandFilter.includes(p.brand)) return false;
      }
    }
    return true;
  });

  return (
    <div className="flex-1 overflow-x-auto pb-7">
      <table className="w-full border-collapse bg-surface border border-border rounded-lg overflow-hidden min-w-[800px]">
        <thead>
          <tr className="bg-bg border-b border-border">
            {["SẢN PHẨM", "DANH MỤC", "BRAND", "AGENT", "GIÁ", "VIEWS · LEADS", "TRẠNG THÁI"].map(h => (
              <th key={h} className="text-left px-3 py-2.5 font-mono text-[10px] font-semibold text-text-3 tracking-[0.8px]">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map(p => {
            const brand = p.brand ? BRANDS[p.brand] : null;
            const agent = p.agentId ? AGENTS.find(a => a.id === p.agentId) : null;
            return (
              <tr key={p.id} className="border-b border-border hover:bg-bg/50 transition-colors cursor-pointer group">
                <td className="px-3 py-2.5">
                  <Link href={`/product/${p.id}`} className="flex gap-2.5 items-center">
                    <div className="w-[34px] h-[34px] rounded-[5px] shrink-0" style={{ background: brand ? brand.cover : "linear-gradient(135deg, #d6d3d1, #a8a29e)" }} />
                    <div>
                      <div className="font-sans font-medium text-[13px] text-text-main leading-[1.3] group-hover:text-accent transition-colors">{p.name}</div>
                      <div className="font-mono text-[10px] text-text-3">{p.id.toUpperCase()} · {p.type} · {p.area}</div>
                    </div>
                  </Link>
                </td>
                <td className="px-3 py-2.5 font-sans text-[12px] text-text-2">{p.category}</td>
                <td className="px-3 py-2.5 font-sans text-[12px] font-medium">
                  {brand ? (
                    <Link href={`/brand/${brand.id}`} className="text-accent hover:underline decoration-transparent">
                      {brand.name}
                    </Link>
                  ) : (
                    <span className="text-text-3">— Chính chủ</span>
                  )}
                </td>
                <td className="px-3 py-2.5">
                  {agent ? (
                    <Link href={`/agent/${agent.id}`} className="flex gap-1.5 items-center hover:opacity-80 decoration-transparent">
                      <div className="w-[22px] h-[22px] rounded-full text-surface flex items-center justify-center font-sans text-[9px] font-semibold" style={{ backgroundColor: agent.avatarColor }}>
                        {agent.avatar}
                      </div>
                      <span className="font-sans text-[12px] text-text-main hover:text-accent transition-colors">{agent.name}</span>
                    </Link>
                  ) : (
                    <span className="font-sans text-[12px] text-text-3">—</span>
                  )}
                </td>
                <td className="px-3 py-2.5 font-mono text-[13px] text-text-main font-semibold">{p.price}</td>
                <td className="px-3 py-2.5 font-mono text-[12px] text-text-2">{fmtNum(p.views)} · {p.leads}</td>
                <td className="px-3 py-2.5">
                  <Badge kind={p.status === "Hot" || p.status === "Bestseller" ? "top" : p.status === "Mới" ? "kyc" : "verified"}>{p.status}</Badge>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="mt-3 font-mono text-[11px] text-text-3">
        {products.length} sản phẩm · Một sản phẩm có thể thuộc 0–1 brand, do 1+ agent phụ trách, gắn vào 0–1 location.
      </div>
    </div>
  );
}
