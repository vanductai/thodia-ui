import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import { AGENTS, BRANDS, LOCATIONS, PRODUCTS, REVIEWS, fmtRating } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { KPITile } from "@/components/ui/kpi-tile";
import { StarRating } from "@/components/ui/star-rating";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function AgentPage({ params }: Props) {
  const { id } = await params;
  const agent = AGENTS.find((a) => a.id === id);
  if (!agent) notFound();

  const brand = agent.brand ? BRANDS[agent.brand] : null;
  const locations = LOCATIONS.filter(l => l.brand === agent.brand).slice(0, agent.locationsCount);

  // Generate JSON-LD Schema
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Person", "RealEstateAgent"], // Assuming RealEstateAgent as default, adjust based on category in real app
    "@id": `https://thodia.vn/agent/${agent.id}`,
    "name": agent.name,
    "jobTitle": agent.title,
    "worksFor": brand ? {
      "@type": "Organization",
      "@id": `https://thodia.vn/brand/${brand.id}`,
      "name": brand.name
    } : undefined,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": agent.location.split("·")[0].trim(),
      "addressRegion": agent.location.split("·")[1]?.trim(),
      "addressCountry": "VN"
    },
    "telephone": "+84 90 xxx xxxx",
    "email": `${agent.id}@thodia.vn`,
    "knowsLanguage": agent.languages.join(", "),
    "hasCredential": {
      "@type": "EducationalOccupationalCredential",
      "name": agent.certs[0]
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": agent.rating,
      "reviewCount": agent.reviewCount,
      "bestRating": 5
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-bg">
      {/* JSON-LD Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Breadcrumb */}
      <div className="px-7 py-3.5 border-b border-border bg-surface font-sans text-[12px] text-text-2">
        <Link href="/" className="hover:text-text-main transition-colors">Tra cứu</Link>
        <span className="mx-1.5 text-text-3">/</span>
        {brand && (
          <>
            <span className="text-text-main font-medium">{brand.name}</span>
            <span className="mx-1.5 text-text-3">/</span>
          </>
        )}
        <span className="text-text-main font-semibold">{agent.name}</span>
      </div>

      {/* Hero Section */}
      <div className="px-7 pt-6">
        <div className="bg-surface border border-border rounded-lg overflow-hidden flex flex-col md:flex-row">
          <div
            className="w-full md:w-[180px] h-[180px] flex items-center justify-center font-sans font-bold text-5xl text-surface shrink-0"
            style={{ backgroundColor: agent.avatarColor }}
          >
            {agent.avatar}
          </div>
          <div className="p-5 flex flex-col justify-between flex-1">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="font-sans text-[24px] font-bold text-text-main tracking-tight m-0">
                  {agent.name}
                </h1>
                {agent.verified && (
                  <Badge kind="verified" className="ml-1">VERIFIED</Badge>
                )}
              </div>
              <div className="font-sans text-[14px] text-text-2 mb-3">
                {agent.title} {brand && <>· <span className="text-accent font-medium">{brand.name}</span></>}
              </div>
              <p className="font-sans text-[13px] text-text-main leading-relaxed m-0 max-w-[600px]">
                {agent.tagline}
              </p>
            </div>
            
            <div className="flex gap-4 mt-4">
              <button className="px-4 py-2 bg-accent text-surface font-sans text-[14px] font-medium rounded-md hover:opacity-90">
                Liên hệ ngay
              </button>
              <button className="px-4 py-2 bg-surface border border-border-strong text-text-main font-sans text-[14px] font-medium rounded-md hover:bg-bg">
                Lưu hồ sơ
              </button>
            </div>
          </div>
          
          <div className="p-5 border-t md:border-t-0 md:border-l border-border min-w-[200px] flex flex-col justify-center gap-4 bg-[#FAFAF9]">
            <div>
              <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[0.6px] uppercase mb-1">Đánh giá</div>
              <div className="flex items-center gap-1.5">
                <StarRating rating={agent.rating} />
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[0.6px] uppercase mb-1">Tỷ lệ phản hồi</div>
              <div className="font-sans text-[15px] font-semibold text-success">
                {agent.responseRate}% · {agent.responseTime}
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[0.6px] uppercase mb-1">Doanh số YTD</div>
              <div className="font-sans text-[15px] font-semibold text-text-main">
                {agent.salesYTD}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="px-7 pt-5 grid grid-cols-1 md:grid-cols-[1fr_320px] gap-5 pb-7">
        <div className="flex flex-col gap-5">
          {/* Overview Tab Content */}
          <section className="bg-surface border border-border rounded-lg p-5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Chuyên môn</h2>
            <div className="flex flex-wrap gap-2">
              {agent.specialty.map(s => (
                <span key={s} className="font-sans text-[13px] px-2.5 py-1.5 bg-accent-soft text-accent rounded font-medium">
                  {s}
                </span>
              ))}
            </div>
          </section>

          <section className="bg-surface border border-border rounded-lg p-5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Chứng chỉ & giấy phép hành nghề</h2>
            <div className="flex flex-col gap-2.5">
              {agent.certs.map((c, i) => (
                <div key={i} className="flex gap-2.5 items-start p-2.5 bg-[#FAFAF9] border border-border rounded-[5px]">
                  <span className="w-6 h-6 rounded flex items-center justify-center bg-success text-surface shrink-0">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <div>
                    <div className="font-sans text-[13px] text-text-main font-medium">{c}</div>
                    <div className="font-mono text-[10px] text-text-3 mt-0.5">Đã xác minh qua API cơ quan cấp</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-surface border border-border rounded-lg p-5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Hoạt động trên các địa điểm</h2>
            <div className="flex flex-col gap-2">
              {locations.map(l => (
                <div key={l.id} className="flex justify-between p-2.5 border border-border rounded-[5px]">
                  <div>
                    <div className="font-sans text-[13px] text-text-main font-medium">{l.name}</div>
                    <div className="font-sans text-[12px] text-text-2 mt-0.5">{l.address}</div>
                  </div>
                  <div className="text-right">
                    <Badge kind={l.openNow ? "verified" : "neutral"}>{l.openNow ? "● Đang mở" : "○ Đóng cửa"}</Badge>
                    <div className="font-mono text-[11px] text-text-3 mt-1">{l.hours.mon}</div>
                  </div>
                </div>
              ))}
              {agent.locationsCount === 0 && (
                <div className="p-3 bg-warning-soft border border-warning rounded-[5px] font-sans text-[13px] text-[#92400E]">
                  Agent freelance — không cố định địa điểm. Hoạt động linh hoạt.
                </div>
              )}
            </div>
          </section>

          {/* Local SEO Schema Info Box */}
          <section className="bg-surface border border-border rounded-lg p-5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-1">
              Schema.org Person · markup tự sinh
            </h2>
            <p className="font-sans text-[12px] text-text-2 mb-3">
              Mỗi profile trên Thodia được tự động markup theo schema chuẩn Google.
            </p>
            <div className="flex gap-2 mb-3">
              <Badge kind="verified">JSON-LD Valid</Badge>
              <Badge kind="verified">Rich Results Eligible</Badge>
            </div>
          </section>
        </div>

        {/* Sticky Sidebar Contact */}
        <div className="flex flex-col gap-3.5 sticky top-5">
          <section className="bg-surface border border-border rounded-lg p-5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Thông tin liên hệ</h2>
            <div className="flex flex-col gap-2.5">
              {[
                ["Điện thoại", "+84 90 xxx xxxx"],
                ["Email", `${agent.id}@thodia.vn`],
                ["Khu vực", agent.location],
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
        </div>
      </div>
    </div>
  );
}
