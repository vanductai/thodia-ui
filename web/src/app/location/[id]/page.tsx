import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import { LOCATIONS, BRANDS, AGENTS, PRODUCTS_EXT, REVIEWS, fmtRating, fmtNum } from "@/lib/mock-data";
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

export default async function LocationPage({ params }: Props) {
  const { id } = await params;
  const loc = LOCATIONS.find((l) => l.id === id);
  if (!loc) notFound();

  const brand = loc.brand ? BRANDS[loc.brand] : null;
  const locAgents = AGENTS.filter(a => a.brand === loc.brand).slice(0, loc.agents);
  const locProducts = PRODUCTS_EXT.filter(p => p.locationId === loc.id);

  // Schema Generation
  const schema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", loc.type],
    "@id": `https://thodia.vn/location/${loc.id}`,
    "name": loc.name,
    "parentOrganization": brand ? {
      "@type": "Organization",
      "name": brand.name
    } : undefined,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": loc.address.split(",")[0],
      "addressLocality": loc.address.split(",").slice(-2, -1)[0]?.trim(),
      "addressRegion": loc.address.split(",").slice(-1)[0]?.trim(),
      "postalCode": "70000",
      "addressCountry": "VN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": loc.coords.split(",")[0].trim(),
      "longitude": loc.coords.split(",")[1].trim()
    },
    "telephone": loc.phone,
    "email": loc.email,
    "url": `https://${loc.website}`,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": loc.rating,
      "reviewCount": loc.reviewCount
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-bg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Breadcrumb */}
      <div className="px-7 py-3.5 border-b border-border bg-surface font-sans text-[12px] text-text-2">
        <Link href="/" className="hover:text-text-main transition-colors">Tra cứu</Link>
        <span className="mx-1.5 text-text-3">/</span>
        <span>Địa điểm</span>
        {brand && (
          <>
            <span className="mx-1.5 text-text-3">/</span>
            <span className="hover:text-text-main transition-colors">{brand.name}</span>
          </>
        )}
        <span className="mx-1.5 text-text-3">/</span>
        <span className="text-text-main font-semibold">{loc.name.split("·").slice(-1)[0].trim()}</span>
      </div>

      <div className="px-7 pt-6">
        {/* Photo Strip */}
        <div className="grid grid-cols-[2fr_1fr_1fr] grid-rows-2 gap-1 rounded-lg overflow-hidden h-[240px]">
          <div className="row-span-2 relative" style={{ backgroundColor: loc.primaryPhotoBg }}>
            <div className="absolute bottom-2.5 left-2.5 font-mono text-[10px] text-surface bg-black/40 px-2 py-1 rounded-[3px] tracking-[0.4px]">PHOTO · CHÍNH</div>
          </div>
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="relative" style={{ background: `linear-gradient(${i * 60}deg, var(--border-strong), #FAFAF9)` }}>
              {i === 4 && (
                <div className="absolute inset-0 bg-black/45 flex items-center justify-center text-surface font-sans font-semibold text-[14px]">
                  +{loc.photos - 4} ảnh
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Hero Card */}
        <div className="mt-4 bg-surface border border-border rounded-[10px] p-6">
          <div className="flex gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <h1 className="m-0 font-sans text-[26px] font-bold text-text-main tracking-[-0.5px]">{loc.name}</h1>
                {loc.verified && <VerifiedDot />}
                <span className="font-mono text-[11px] text-text-3 ml-1">thodia.vn/location/{loc.id}</span>
              </div>
              <div className="font-sans text-[14px] text-text-2 mb-2.5">
                {loc.type} {brand && <>· <span className="text-accent font-medium">{brand.name}</span></>}
              </div>
              <div className="flex gap-1.5 mb-3.5 flex-wrap">
                {loc.badges.includes("business-verified") && <Badge kind="kyc">Business verified</Badge>}
                {loc.badges.includes("google-trusted") && <Badge kind="verified">Google trusted</Badge>}
                {loc.badges.includes("michelin-bib") && <Badge kind="top">Michelin Bib Gourmand</Badge>}
                {loc.badges.includes("kyc") && <Badge kind="kyc">KYC merchant</Badge>}
              </div>
              <div className="flex gap-4.5 font-sans text-[13px] text-text-2 leading-[1.6]">
                <span>📍 {loc.address}</span>
              </div>
              <div className="flex gap-4.5 font-sans text-[13px] text-text-2 leading-[1.6] mt-1">
                <span>📞 {loc.phone}</span>
                <span>🌐 {loc.website}</span>
                <span>✉️ {loc.email}</span>
              </div>
            </div>
            
            <div className="w-[220px] flex flex-col gap-2 shrink-0">
              <button className="w-full h-10 bg-accent text-surface font-sans text-[13px] font-semibold rounded-md hover:opacity-90 transition-opacity">
                Liên hệ ngay
              </button>
              <button className="w-full h-10 bg-surface text-text-main border border-border-strong font-sans text-[13px] font-medium rounded-md hover:bg-bg transition-colors">
                Đặt lịch hẹn
              </button>
              <button className="w-full h-9 bg-transparent text-text-2 font-sans text-[12px] hover:bg-bg rounded-md transition-colors">
                Chỉ đường · Lưu · Chia sẻ
              </button>
            </div>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-6 gap-0 mt-5.5 pt-4 border-t border-border">
            <KPITile label="Đánh giá" value={fmtRating(loc.rating)} subLabel={`${fmtNum(loc.reviewCount)} reviews`} className="border-none bg-transparent p-0 rounded-none border-r border-border pr-4" />
            <KPITile label="Agents" value={String(loc.agents)} subLabel="đang hoạt động" className="border-none bg-transparent p-0 rounded-none border-r border-border px-4" />
            <KPITile label="Năm tại địa chỉ" value={`${loc.yearsAtLocation} năm`} subLabel="từ 2020" className="border-none bg-transparent p-0 rounded-none border-r border-border px-4" />
            <KPITile label="Ảnh" value={fmtNum(loc.photos)} subLabel="đã verify" className="border-none bg-transparent p-0 rounded-none border-r border-border px-4" />
            <KPITile label="Trạng thái" value={loc.openNow ? "Mở" : "Đóng"} subLabel="đến 18:00" deltaType={loc.openNow ? "positive" : "negative"} className="border-none bg-transparent p-0 rounded-none border-r border-border px-4" />
            <KPITile label="Schema" value="100%" subLabel="Local SEO ready" deltaType="positive" className="border-none bg-transparent p-0 rounded-none pl-4" />
          </div>
        </div>
      </div>

      {/* Tabs Layout Skeleton */}
      <div className="px-7 pt-5 sticky top-0 bg-bg z-10">
        <div className="flex gap-0 border-b border-border">
          <button className="px-4 py-2.5 font-sans text-[13px] font-semibold text-text-main border-b-2 border-text-main -mb-px">Tổng quan</button>
          <button className="px-4 py-2.5 font-sans text-[13px] font-medium text-text-2 border-b-2 border-transparent hover:text-text-main -mb-px">Sản phẩm ({locProducts.length})</button>
          <button className="px-4 py-2.5 font-sans text-[13px] font-medium text-text-2 border-b-2 border-transparent hover:text-text-main -mb-px">Đánh giá ({REVIEWS.length})</button>
          <button className="px-4 py-2.5 font-sans text-[13px] font-medium text-text-2 border-b-2 border-transparent hover:text-text-main -mb-px">Agents ({locAgents.length})</button>
          <button className="px-4 py-2.5 font-sans text-[13px] font-medium text-text-2 border-b-2 border-transparent hover:text-text-main -mb-px">Thông tin Local SEO</button>
        </div>
      </div>

      <div className="px-7 pt-5 grid grid-cols-1 md:grid-cols-[1fr_320px] gap-5 pb-7">
        <div className="flex flex-col gap-4">
          <section className="bg-surface border border-border rounded-lg p-4.5">
            <h2 className="font-sans text-[13px] font-semibold text-text-main mb-3.5 tracking-[-0.1px]">Giờ làm việc</h2>
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-2 mb-2">
                <span className={`w-2 h-2 rounded-full ${loc.openNow ? "bg-success" : "bg-danger"}`} />
                <span className={`font-sans text-[13px] font-semibold ${loc.openNow ? "text-success" : "text-danger"}`}>
                  {loc.openNow ? "Đang mở cửa" : "Đã đóng cửa"}
                </span>
                <span className="font-sans text-[12px] text-text-2">· Đóng cửa lúc 18:00</span>
              </div>
              {Object.entries(loc.hours).map(([day, time]) => (
                <div key={day} className="grid grid-cols-[80px_1fr] py-1 border-t border-dashed border-border first:border-none font-sans text-[12px] text-text-2">
                  <span className="capitalize">{day}</span>
                  <span className="font-mono">{time as string}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-surface border border-border rounded-lg p-4.5">
            <h2 className="font-sans text-[13px] font-semibold text-text-main mb-3.5 tracking-[-0.1px]">Danh mục dịch vụ</h2>
            <div className="flex gap-1.5 flex-wrap">
              {loc.categories.map(c => (
                <span key={c} className="font-sans text-[13px] px-[11px] py-[5px] bg-accent-soft text-accent rounded font-medium">{c}</span>
              ))}
            </div>
          </section>

          <section className="bg-surface border border-border rounded-lg p-4.5">
            <h2 className="font-sans text-[13px] font-semibold text-text-main mb-3.5 tracking-[-0.1px]">Thuộc tính & tiện ích</h2>
            <div className="grid grid-cols-2 gap-2.5">
              {loc.attributes.map(a => (
                <div key={a} className="flex items-center gap-2 font-sans text-[13px] text-text-main">
                  <span className="text-success"><Check size={13} /></span>{a}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-3.5 sticky top-20">
          <section className="bg-surface border border-border rounded-lg p-4.5">
            <h2 className="font-sans text-[13px] font-semibold text-text-main mb-3.5 tracking-[-0.1px]">Đặt lịch nhanh</h2>
            <div className="flex flex-col gap-2.5">
              <select className="w-full h-9 px-2.5 border border-border rounded-[5px] font-sans text-[13px] bg-surface outline-none focus:border-accent">
                <option>Hôm nay · 16:00</option>
                <option>Ngày mai · 09:00</option>
              </select>
              <input placeholder="Số điện thoại của bạn" className="w-full h-9 px-2.5 border border-border rounded-[5px] font-sans text-[13px] text-text-main outline-none focus:border-accent" />
              <button className="w-full h-9 bg-accent text-surface font-sans text-[13px] font-semibold rounded-[5px]">
                Đặt lịch
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
