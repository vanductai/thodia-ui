import React from "react";
import Link from "next/link";
import { AGENTS, LOCATIONS, BRANDS } from "@/lib/mock-data";
import { FilterSidebar } from "@/components/layout/filter-sidebar";
import { AgentCard } from "@/components/ui/agent-card";
import { ProductResults } from "@/components/ui/product-results";
import { LocationResults } from "@/components/ui/location-results";
import { BrandResults } from "@/components/ui/brand-results";

interface Props {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function SearchPage({ searchParams }: Props) {
  // Await searchParams in Next.js 14/15
  const params = await searchParams;
  const activeTab = (params.tab as string) || "agents";
  const query = (params.q as string) || "";

  const cat = (params.cat as string) || "all";
  const city = (params.city as string) || "Tất cả";
  const minRating = parseFloat((params.rating as string) || "0");
  const verifiedOnly = params.verified === "true";
  const brandFilter = params.brands ? (params.brands as string).split(",") : [];

  // Filter Agents
  const agentResults = AGENTS.filter(a => {
    // 1. Search Query
    if (query && !a.name.toLowerCase().includes(query.toLowerCase()) && !a.title.toLowerCase().includes(query.toLowerCase()) && !a.specialty.some(s => s.toLowerCase().includes(query.toLowerCase()))) {
      return false;
    }
    // 2. Category
    if (cat && cat !== "all") {
      const brandObj = a.brand ? BRANDS[a.brand] : null;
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
      const targetIndustry = industryMap[cat];
      if (targetIndustry) {
        if (a.brand === null) {
          // Freelance: check specialty or title
          const matches = a.specialty.some(s => s.toLowerCase().includes(targetIndustry.toLowerCase())) || a.title.toLowerCase().includes(targetIndustry.toLowerCase());
          if (!matches) return false;
        } else {
          if (brandInd !== targetIndustry) return false;
        }
      }
    }
    // 3. City
    if (city && city !== "Tất cả") {
      if (!a.location.toLowerCase().includes(city.toLowerCase())) return false;
    }
    // 4. Rating
    if (minRating > 0) {
      if (a.rating < minRating) return false;
    }
    // 5. Verified
    if (verifiedOnly) {
      if (!a.verified) return false;
    }
    // 6. Brand Filter
    if (brandFilter.length > 0) {
      if (a.brand === null) {
        if (!brandFilter.includes("__none")) return false;
      } else {
        if (!brandFilter.includes(a.brand)) return false;
      }
    }
    return true;
  });

  return (
    <div className="flex-1 flex justify-center overflow-hidden w-full bg-bg">
      <div className="flex w-full max-w-[1130px] border-x border-border bg-surface overflow-hidden">
        <FilterSidebar />
        
        <main className="flex-1 flex flex-col bg-bg overflow-hidden relative">
          {/* Header / Tabs */}
          <div className="px-7 pt-4 bg-surface border-b border-border z-10 sticky top-0 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <h1 className="font-sans text-[20px] font-bold text-text-main m-0 tracking-[-0.3px]">
                {activeTab === "agents" ? "Tra cứu Agent" : 
                 activeTab === "products" ? "Tra cứu Sản phẩm" :
                 activeTab === "locations" ? "Tra cứu Địa điểm" : "Thương hiệu"}
              </h1>
              <div className="flex gap-2">
                {(() => {
                  const filterParams = { ...params, show_filters: "true" } as any;
                  Object.keys(filterParams).forEach(key => {
                    if (filterParams[key] === undefined || filterParams[key] === null) {
                      delete filterParams[key];
                    }
                  });
                  const filterSearchString = new URLSearchParams(filterParams).toString();
                  return (
                    <Link
                      href={`/?${filterSearchString}`}
                      className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 bg-bg border border-border rounded-md font-sans text-[12px] font-medium text-text-2 hover:text-text-main hover:border-text-main transition-colors"
                    >
                      Bộ Lọc <span>🔍</span>
                    </Link>
                  );
                })()}
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-bg border border-border rounded-md font-sans text-[12px] font-medium text-text-2 hover:text-text-main hover:border-text-main transition-colors">
                  Bản đồ <span>🗺</span>
                </button>
              </div>
            </div>
            
            <div className="flex gap-0">
              {[
                ["agents", "Agents (Verified)"],
                ["products", "Sản phẩm"],
                ["locations", "Địa điểm / Dự án"],
                ["brands", "Thương hiệu"]
              ].map(([id, label]) => {
                // Construct href preserving other filter params
                const queryParams: Record<string, string> = { ...params, tab: id } as any;
                // Clean up undefined / null keys
                Object.keys(queryParams).forEach(key => {
                  if (queryParams[key] === undefined || queryParams[key] === null) {
                    delete queryParams[key];
                  }
                });
                const searchString = new URLSearchParams(queryParams).toString();
                
                return (
                  <Link 
                    key={id} 
                    href={`/?${searchString}`}
                    className={`px-4 py-2.5 font-sans text-[13px] border-b-2 transition-colors -mb-px ${
                      activeTab === id 
                        ? "font-semibold text-text-main border-text-main" 
                        : "font-medium text-text-2 border-transparent hover:text-text-main hover:border-text-3"
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Results Area */}
          <div className="flex-1 overflow-y-auto px-7 py-5">
            <div className="flex justify-between items-center mb-4">
              <span className="font-sans text-[12px] text-text-2">
                Hiển thị kết quả nổi bật khu vực {city !== "Tất cả" ? city : "Toàn quốc"} {query ? `cho "${query}"` : ""}
              </span>
              <select className="h-[28px] px-2 bg-transparent border-none font-sans text-[12px] font-medium text-text-main outline-none cursor-pointer hover:bg-bg rounded">
                <option>Sắp xếp: Thodia Rank</option>
                <option>Đánh giá cao nhất</option>
                <option>Gần đây nhất</option>
              </select>
            </div>
            
            {activeTab === "agents" && (
              <div className="flex flex-col gap-2 pb-7">
                {agentResults.map((agent) => (
                  <AgentCard key={agent.id} agent={agent} />
                ))}
                {!agentResults.length && (
                  <div className="p-8 text-center text-text-3 font-sans text-[13px]">
                    Không tìm thấy Agent phù hợp.
                  </div>
                )}
              </div>
            )}

            {activeTab === "products" && <ProductResults query={query} filters={params} />}
            {activeTab === "locations" && <LocationResults query={query} filters={params} />}
            {activeTab === "brands" && <BrandResults query={query} filters={params} />}
          </div>
        </main>
      </div>
    </div>
  );
}
