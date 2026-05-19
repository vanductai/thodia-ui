import React from "react";
import Link from "next/link";
import { AGENTS, LOCATIONS } from "@/lib/mock-data";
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
  
  // For Agents, we still map the list directly
  const agentResults = AGENTS.slice(0, 10);

  return (
    <div className="flex flex-1 overflow-hidden">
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
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-bg border border-border rounded-md font-sans text-[12px] font-medium text-text-2 hover:text-text-main hover:border-text-main transition-colors">
              Bản đồ <span>🗺</span>
            </button>
          </div>
          
          <div className="flex gap-0">
            {[
              ["agents", "Agents (Verified)"],
              ["products", "Sản phẩm"],
              ["locations", "Địa điểm / Dự án"],
              ["brands", "Thương hiệu"]
            ].map(([id, label]) => (
              <Link 
                key={id} 
                href={`/?tab=${id}`}
                className={`px-4 py-2.5 font-sans text-[13px] border-b-2 transition-colors -mb-px ${
                  activeTab === id 
                    ? "font-semibold text-text-main border-text-main" 
                    : "font-medium text-text-2 border-transparent hover:text-text-main hover:border-text-3"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Results Area */}
        <div className="flex-1 overflow-y-auto px-7 py-5">
          <div className="flex justify-between items-center mb-4">
            <span className="font-sans text-[12px] text-text-2">
              Hiển thị kết quả nổi bật khu vực {query ? `"${query}"` : "TP. Hồ Chí Minh"}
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
            </div>
          )}

          {activeTab === "products" && <ProductResults query={query} />}
          {activeTab === "locations" && <LocationResults query={query} />}
          {activeTab === "brands" && <BrandResults query={query} />}
        </div>
      </main>
    </div>
  );
}
