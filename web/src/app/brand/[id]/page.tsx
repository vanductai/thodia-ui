import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import { BRANDS, AGENTS, LOCATIONS, PRODUCTS_EXT, fmtRating, fmtNum } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { KPITile } from "@/components/ui/kpi-tile";
import { StarRating } from "@/components/ui/star-rating";
import { VerifiedDot } from "@/components/ui/verified-dot";
import { AgentCard } from "@/components/ui/agent-card";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function BrandPage({ params }: Props) {
  const { id } = await params;
  const brand = BRANDS[id];
  if (!brand) notFound();

  const brandAgents = AGENTS.filter(a => a.brand === brand.id);
  const brandLocations = LOCATIONS.filter(l => l.brand === brand.id);
  const brandProducts = PRODUCTS_EXT.filter(p => p.brand === brand.id);
  
  const isPlatform = brand.id === "nhatot"; // Mocking ownership logic

  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `https://thodia.vn/brand/${brand.id}`,
    "name": brand.name,
    "legalName": brand.name,
    "alternateName": brand.name.split(" ")[0],
    "foundingDate": brand.founded.toString(),
    "foundingLocation": {
      "@type": "Place",
      "name": "Thành phố Hồ Chí Minh, Việt Nam"
    },
    "taxID": "0312***982",
    "url": `https://${brand.id}.vn`,
    "telephone": "+84 28 3xxx xxxx",
    "industry": brand.industry,
    "numberOfEmployees": brand.agents,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": brand.rating,
      "reviewCount": brand.reviews
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-bg">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="px-7 py-3.5 border-b border-border bg-surface font-sans text-[12px] text-text-2">
        <Link href="/" className="hover:text-text-main transition-colors">Tra cứu</Link>
        <span className="mx-1.5 text-text-3">/</span>
        <span>Thương hiệu</span>
        <span className="mx-1.5 text-text-3">/</span>
        <span className="text-text-main font-semibold">{brand.name}</span>
      </div>

      <div className="px-7 pt-6">
        <div className="bg-surface border border-border rounded-[10px] overflow-hidden">
          {/* Cover Area */}
          <div className="h-[140px] relative" style={{ backgroundColor: brand.cover }}>
            <div className="absolute top-3.5 right-3.5 flex gap-1.5">
              <Badge kind={isPlatform ? "license" : "kyc"}>{isPlatform ? "PLATFORM BRAND" : "Verified merchant"}</Badge>
              <Badge kind="verified">Crawl 4h ago</Badge>
            </div>
            <div 
              className="absolute -bottom-7 left-6 w-20 h-20 rounded-[14px] border-[4px] border-surface flex items-center justify-center text-surface font-sans font-extrabold text-[32px] tracking-tight"
              style={{ backgroundColor: brand.cover }}
            >
              {brand.name.charAt(0)}
            </div>
          </div>

          <div className="px-6 pt-10 pb-5.5 flex gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h1 className="m-0 font-sans text-[26px] font-bold text-text-main tracking-[-0.5px]">{brand.name}</h1>
                <VerifiedDot />
                <span className="font-mono text-[11px] text-text-3 ml-1">thodia.vn/brand/{brand.id}</span>
              </div>
              <div className="font-sans text-[15px] text-text-2 mb-2">
                {brand.tagline}
              </div>
              <div className="flex items-center gap-3.5 font-sans text-[12px] text-text-2">
                <span>Ngành: <span className="text-text-main font-medium">{brand.industry}</span></span>
                <span>·</span>
                <span>Thành lập <span className="text-text-main font-mono">{brand.founded}</span></span>
                <span>·</span>
                <span>HQ <span className="text-text-main">TP. Hồ Chí Minh</span></span>
              </div>
            </div>

            <div className="w-[200px] flex flex-col gap-2 shrink-0">
              <button className="w-full h-10 bg-accent text-surface font-sans text-[13px] font-semibold rounded-md hover:opacity-90 transition-opacity">
                Liên hệ thương hiệu
              </button>
              <button className="w-full h-10 bg-surface text-text-main border border-border-strong font-sans text-[13px] font-medium rounded-md hover:bg-bg transition-colors">
                Theo dõi brand
              </button>
              <button className="w-full h-8 bg-transparent text-text-2 font-sans text-[12px] hover:bg-bg rounded-md transition-colors">
                Chia sẻ · Báo cáo
              </button>
            </div>
          </div>

          {isPlatform && (
            <div className="mx-6 mb-4 p-3.5 bg-brand-purple-soft border border-brand-purple-soft rounded-md flex gap-3">
              <span className="text-[18px]">🏷</span>
              <div className="flex-1">
                <div className="font-sans text-[13px] font-semibold text-brand-purple mb-1">Platform brand · Thodia maintain</div>
                <div className="font-sans text-[12px] text-brand-purple leading-[1.55]">
                  Hệ thống đại diện phân phối sản phẩm/dự án của {brand.name}. Brand profile, schema, lịch sử do Thodia ops team quản lý.
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-6 gap-0 pt-4 px-6 border-t border-border">
            <KPITile label="Đánh giá" value={fmtRating(brand.rating)} subLabel={`${fmtNum(brand.reviews)} reviews`} className="border-none bg-transparent p-0 pb-4 rounded-none border-r border-border pr-4" />
            <KPITile label="Agents" value={String(brand.agents)} subLabel="đã KYC" className="border-none bg-transparent p-0 pb-4 rounded-none border-r border-border px-4" />
            <KPITile label="Chi nhánh" value={String(brand.locations)} subLabel={`${brandLocations.filter(l => l.openNow).length} đang mở`} className="border-none bg-transparent p-0 pb-4 rounded-none border-r border-border px-4" />
            <KPITile label="Sản phẩm" value={fmtNum(brand.products)} subLabel="đang bán" className="border-none bg-transparent p-0 pb-4 rounded-none border-r border-border px-4" />
            <KPITile label="Năm hoạt động" value={String(new Date().getFullYear() - brand.founded)} subLabel={`từ ${brand.founded}`} className="border-none bg-transparent p-0 pb-4 rounded-none border-r border-border px-4" />
            <KPITile label="Schema health" value="100%" subLabel="Local SEO" deltaType="positive" className="border-none bg-transparent p-0 pb-4 rounded-none pl-4" />
          </div>
        </div>
      </div>

      <div className="px-7 pt-5 sticky top-0 bg-bg z-10">
        <div className="flex gap-0 border-b border-border">
          <button className="px-4 py-2.5 font-sans text-[13px] font-semibold text-text-main border-b-2 border-text-main -mb-px">Tổng quan</button>
          <button className="px-4 py-2.5 font-sans text-[13px] font-medium text-text-2 border-b-2 border-transparent hover:text-text-main -mb-px">Agents ({brandAgents.length})</button>
          <button className="px-4 py-2.5 font-sans text-[13px] font-medium text-text-2 border-b-2 border-transparent hover:text-text-main -mb-px">Chi nhánh ({brandLocations.length})</button>
          <button className="px-4 py-2.5 font-sans text-[13px] font-medium text-text-2 border-b-2 border-transparent hover:text-text-main -mb-px">Sản phẩm ({brandProducts.length})</button>
          <button className="px-4 py-2.5 font-sans text-[13px] font-medium text-text-2 border-b-2 border-transparent hover:text-text-main -mb-px">Đánh giá ({fmtNum(brand.reviews)})</button>
          <button className="px-4 py-2.5 font-sans text-[13px] font-medium text-text-2 border-b-2 border-transparent hover:text-text-main -mb-px">Local SEO</button>
        </div>
      </div>

      <div className="px-7 pt-5 grid grid-cols-1 md:grid-cols-[1fr_320px] gap-5 pb-7">
        <div className="flex flex-col gap-4">
          <section className="bg-surface border border-border rounded-lg p-4.5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Giới thiệu</h2>
            <p className="m-0 font-sans text-[14px] text-text-main leading-[1.65]">
              {brand.name} là một trong những thương hiệu hàng đầu ngành <strong>{brand.industry}</strong> tại Việt Nam, hoạt động từ năm {brand.founded}.
              Hiện sở hữu mạng lưới <strong>{brand.locations} chi nhánh</strong> trên toàn quốc với <strong>{brand.agents} agents</strong> đã được KYC và cấp phép hành nghề chính thức.
              Hệ thống dữ liệu công khai 100% theo chuẩn Local SEO của Google.
            </p>
          </section>

          <section className="bg-surface border border-border rounded-lg p-4.5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Top agents tiêu biểu</h2>
            <div className="grid grid-cols-3 gap-2.5">
              {brandAgents.slice(0, 3).map(a => (
                <div key={a.id} className="p-3.5 border border-border rounded-lg cursor-pointer hover:border-border-strong hover:shadow-sm transition-all">
                  <div className="w-11 h-11 rounded-lg text-surface flex items-center justify-center font-sans font-semibold text-[16px] mb-2.5" style={{ backgroundColor: a.avatarColor }}>
                    {a.avatar}
                  </div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="font-sans font-semibold text-[13px] text-text-main truncate">{a.name}</span>
                    {a.verified && <VerifiedDot />}
                  </div>
                  <div className="font-sans text-[11px] text-text-2 mb-2 truncate">{a.title}</div>
                  <div className="flex justify-between items-center font-sans text-[11px]">
                    <span className="flex items-center gap-1">
                      <StarRating rating={a.rating} />
                    </span>
                    <span className="font-mono text-text-3">{a.reviewCount}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-surface border border-border rounded-lg p-4.5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Schema.org Organization · markup tự sinh</h2>
            <p className="font-sans text-[12px] text-text-2 mb-3">
              Brand entity được markup theo schema Organization + tổng hợp aggregateRating từ tất cả entities con.
            </p>
            <div className="flex gap-2 mb-3">
              <Badge kind="verified">Organization JSON-LD Valid</Badge>
              <Badge kind="verified">Knowledge Graph Eligible</Badge>
              <Badge kind="kyc">Tax ID Verified</Badge>
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-3.5 sticky top-20">
          <section className="bg-surface border border-border rounded-lg p-4.5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Liên hệ trụ sở</h2>
            <div className="flex flex-col gap-2.5">
              {[
                ["Hotline", "1900 1234"],
                ["Website", `${brand.id}.vn`],
                ["Email", `hello@${brand.id}.vn`],
                ["HQ", "Q.1, TP.HCM"],
                ["Thuế", "0312***982"]
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between items-center">
                  <div>
                    <div className="font-mono text-[10px] text-text-3 tracking-[0.5px] uppercase">{k}</div>
                    <div className="font-sans text-[13px] text-text-main mt-0.5">{v}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
          
          <section className="bg-surface border border-border rounded-lg p-4.5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Mạng lưới</h2>
            <div className="flex flex-col gap-1.5 font-sans text-[12px]">
              <div className="flex justify-between">
                <span className="text-text-2">TP.HCM</span>
                <span className="font-mono text-text-main font-medium">{Math.round(brandLocations.length * 0.5)} chi nhánh</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-2">Hà Nội</span>
                <span className="font-mono text-text-main font-medium">{Math.round(brandLocations.length * 0.3)} chi nhánh</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
