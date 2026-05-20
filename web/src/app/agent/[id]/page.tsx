"use client";

import React, { useState, use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, Star, Mail, Phone, Globe, ShieldCheck } from "lucide-react";
import { AGENTS, BRANDS, LOCATIONS, PRODUCTS, REVIEWS, fmtRating, fmtNum } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { KPITile } from "@/components/ui/kpi-tile";
import { StarRating } from "@/components/ui/star-rating";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default function AgentPage({ params }: Props) {
  const { id } = use(params);
  const agent = AGENTS.find((a) => a.id === id);
  if (!agent) notFound();

  const [activeTab, setActiveTab] = useState("overview");

  const brand = agent.brand ? BRANDS[agent.brand] : null;
  const locations = LOCATIONS.filter((l) => l.brand === agent.brand).slice(0, agent.locationsCount);
  
  // Filter products and reviews for this agent
  const agentProducts = PRODUCTS.filter((p) => p.agentId === agent.id);
  const agentReviews = REVIEWS.filter((r) => r.agentId === agent.id);

  // Tabs layout configuration
  const tabs = [
    { id: "overview", label: "Tổng quan" },
    { id: "products", label: `Sản phẩm (${agentProducts.length})` },
    { id: "reviews", label: `Đánh giá (${agentReviews.length})` },
    { id: "schema", label: "Thông tin Local SEO" },
  ];

  // Generate JSON-LD Schema
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Person", "RealEstateAgent"],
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
    <div className="flex-1 overflow-y-auto bg-bg flex justify-center w-full relative">
      <div className="w-full max-w-[1130px] bg-bg min-h-full border-x border-border flex flex-col pb-[72px] md:pb-0">
      {/* Floating Bottom Action Bar for Mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/90 backdrop-blur-md border-t border-border p-3 flex gap-3 shadow-[0_-4px_12px_rgba(0,0,0,0.06)] animate-slide-up">
        <button className="flex-1 py-3 bg-accent text-surface font-sans text-[14px] font-semibold rounded-lg hover:opacity-90 active-premium flex items-center justify-center gap-1.5 border-none cursor-pointer">
          <Phone size={16} /> Liên hệ ngay
        </button>
        <button className="flex-1 py-3 bg-surface border border-border-strong text-text-main font-sans text-[14px] font-semibold rounded-lg hover:bg-bg active-premium flex items-center justify-center gap-1.5 cursor-pointer">
          🔖 Lưu hồ sơ
        </button>
      </div>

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
            <Link href={`/brand/${brand.id}`} className="hover:text-text-main transition-colors">
              {brand.name}
            </Link>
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
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h1 className="font-sans text-[24px] font-bold text-text-main tracking-tight m-0">
                  {agent.name}
                </h1>
                {agent.verified && (
                  <Badge kind="verified" className="ml-1">VERIFIED</Badge>
                )}
              </div>
              <div className="font-sans text-[14px] text-text-2 mb-3">
                {agent.title} {brand && <>· <Link href={`/brand/${brand.id}`} className="text-accent font-medium hover:underline decoration-transparent">{brand.name}</Link></>}
              </div>
              <p className="font-sans text-[13px] text-text-main leading-relaxed m-0 max-w-[600px]">
                {agent.tagline}
              </p>
            </div>
            
            <div className="flex gap-4 mt-4">
              <button className="px-4 py-2 bg-accent text-surface font-sans text-[14px] font-medium rounded-md hover:opacity-90 cursor-pointer">
                Liên hệ ngay
              </button>
              <button className="px-4 py-2 bg-surface border border-border-strong text-text-main font-sans text-[14px] font-medium rounded-md hover:bg-bg cursor-pointer">
                Lưu hồ sơ
              </button>
            </div>
          </div>
          
          <div className="p-5 border-t md:border-t-0 md:border-l border-border min-w-[200px] flex flex-col justify-center gap-4 bg-[#FAFAF9]">
            <div>
              <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[0.6px] uppercase mb-1">Đánh giá</div>
              <div className="flex items-center gap-1.5">
                <StarRating rating={agent.rating} />
                <span className="font-mono text-[12px] font-bold text-text-main ml-0.5">{fmtRating(agent.rating)}</span>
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

      {/* Tabs */}
      <div className="px-7 pt-5 sticky top-0 bg-bg z-10">
        <div className="flex gap-0 border-b border-border overflow-x-auto scrollbar-none">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-4 py-2.5 font-sans text-[13px] border-b-2 transition-all cursor-pointer whitespace-nowrap -mb-px ${
                activeTab === t.id
                  ? "font-semibold text-text-main border-text-main"
                  : "font-medium text-text-2 border-transparent hover:text-text-main"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="px-7 pt-5 grid grid-cols-1 md:grid-cols-[1fr_320px] gap-5 pb-7">
        <div className="flex flex-col gap-5">
          
          {/* TAB: OVERVIEW */}
          {activeTab === "overview" && (
            <>
              <section className="bg-surface border border-border rounded-lg p-5">
                <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Chuyên môn</h2>
                <div className="flex flex-wrap gap-2">
                  {agent.specialty.map((s) => (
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
                  {locations.map((l) => (
                    <Link key={l.id} href={`/location/${l.id}`} className="flex justify-between p-2.5 border border-border rounded-[5px] hover:border-accent hover:bg-bg/20 transition-all decoration-transparent items-center">
                      <div>
                        <div className="font-sans text-[13px] text-text-main font-medium">{l.name}</div>
                        <div className="font-sans text-[12px] text-text-2 mt-0.5">{l.address}</div>
                      </div>
                      <div className="text-right shrink-0">
                        <Badge kind={l.openNow ? "verified" : "neutral"}>{l.openNow ? "● Đang mở" : "○ Đóng cửa"}</Badge>
                        <div className="font-mono text-[11px] text-text-3 mt-1">{l.hours.mon}</div>
                      </div>
                    </Link>
                  ))}
                  {agent.locationsCount === 0 && (
                    <div className="p-3 bg-warning-soft border border-warning rounded-[5px] font-sans text-[13px] text-[#92400E]">
                      Agent freelance — không cố định địa điểm. Hoạt động linh hoạt trên toàn khu vực.
                    </div>
                  )}
                </div>
              </section>
            </>
          )}

          {/* TAB: PRODUCTS */}
          {activeTab === "products" && (
            <section className="bg-surface border border-border rounded-lg p-5">
              <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3.5">
                {agentProducts.length} sản phẩm đang phụ trách
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-border text-left">
                      {["SẢN PHẨM", "LOẠI", "DIỆN TÍCH", "GIÁ", "TRẠNG THÁI"].map((h) => (
                        <th key={h} className="py-2 px-1.5 font-mono text-[10px] font-semibold text-text-3 tracking-wider">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {agentProducts.map((p) => (
                      <tr key={p.id} className="border-b border-border last:border-0 hover:bg-bg/20 transition-colors">
                        <td className="py-3 px-1.5">
                          <Link href={`/product/${p.id}`} className="font-sans text-[13px] font-semibold text-text-main hover:text-accent decoration-transparent">
                            {p.name}
                          </Link>
                          <div className="font-sans text-[11px] text-text-3 mt-0.5">
                            {p.location} {p.brand ? `· ${BRANDS[p.brand].name}` : "· Chính chủ"}
                          </div>
                        </td>
                        <td className="py-3 px-1.5 font-sans text-[12px] text-text-2">{p.type}</td>
                        <td className="py-3 px-1.5 font-mono text-[12px] text-text-main">{p.area}</td>
                        <td className="py-3 px-1.5 font-mono text-[13px] font-bold text-text-main">{p.price}</td>
                        <td className="py-3 px-1.5">
                          <Badge kind={p.status === "Mới" || p.status === "Sẵn sàng" ? "kyc" : "verified"}>
                            {p.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                    {agentProducts.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-8 text-center font-sans text-[13px] text-text-3">
                          Không có sản phẩm nào đang mở bán.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* TAB: REVIEWS */}
          {activeTab === "reviews" && (
            <div className="flex flex-col gap-4">
              <section className="bg-surface border border-border rounded-lg p-5">
                <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3.5">Tổng quan đánh giá</h2>
                <div className="flex gap-6 items-center flex-col md:flex-row">
                  <div className="text-center shrink-0 pr-0 md:pr-6 border-b md:border-b-0 md:border-r border-border pb-4 md:pb-0">
                    <div className="font-sans text-[44px] font-bold text-text-main tracking-tight leading-none">
                      {fmtRating(agent.rating)}
                    </div>
                    <div className="flex justify-center mt-2">
                      <StarRating rating={agent.rating} />
                    </div>
                    <div className="font-mono text-[11px] text-text-3 mt-1.5 font-medium">
                      {agent.reviewCount} đánh giá từ khách hàng
                    </div>
                  </div>
                  <div className="flex-1 w-full flex flex-col gap-2">
                    {[5, 4, 3, 2, 1].map((stars) => {
                      const count = agentReviews.filter((r) => r.rating === stars).length;
                      const pct = agentReviews.length ? (count / agentReviews.length) * 100 : 0;
                      return (
                        <div key={stars} className="flex items-center gap-3">
                          <span className="font-mono text-[11.5px] text-text-2 w-4 text-right font-medium">{stars}★</span>
                          <div className="flex-1 h-2 bg-[#FAFAF9] border border-border rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                stars >= 4 ? "bg-success" : stars === 3 ? "bg-warning" : "bg-danger"
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="font-mono text-[11.5px] text-text-3 w-8 font-medium">
                            {count} ({Math.round(pct)}%)
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              <div className="flex flex-col gap-3">
                {agentReviews.map((r) => (
                  <div key={r.id} className="p-4 border border-border rounded-lg bg-surface flex flex-col gap-3">
                    <div className="flex gap-3 items-center">
                      <div className="w-8.5 h-8.5 rounded-full bg-[#E7E5E4] text-text-2 font-bold text-[12px] flex items-center justify-center">
                        {r.authorAvatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex gap-1.5 items-center flex-wrap">
                          <span className="font-sans text-[13px] font-bold text-text-main truncate">{r.author}</span>
                          {r.verified && <Badge kind="verified">Đã xác minh giao dịch</Badge>}
                        </div>
                        <div className="flex gap-2 items-center mt-0.5">
                          <StarRating rating={r.rating} />
                          <span className="font-mono text-[10px] text-text-3">{r.date}</span>
                        </div>
                      </div>
                    </div>
                    <p className="font-sans text-[13px] text-text-main m-0 leading-relaxed">{r.content}</p>
                    <div className="font-sans text-[10.5px] text-text-3 font-medium">
                      👍 {r.helpful} người thấy hữu ích
                    </div>
                  </div>
                ))}
                {agentReviews.length === 0 && (
                  <div className="p-8 text-center bg-surface border border-border rounded-lg text-text-3 font-sans text-[13px]">
                    Chưa có đánh giá nào được đăng cho agent này.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB: SCHEMA */}
          {activeTab === "schema" && (
            <section className="bg-surface border border-border rounded-lg p-5">
              <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">
                Schema.org Person · Bảng dữ liệu Local SEO
              </h2>
              <div className="font-sans text-[12.5px] text-text-2 mb-3.5 leading-relaxed">
                Mỗi profile trên Thodia được tự động markup theo schema chuẩn Google Person & Agent, giúp kết quả tìm kiếm Google hiển thị đầy đủ thông tin Rich Snippets.
              </div>
              <div className="border border-border rounded-lg overflow-hidden font-mono text-[11.5px]">
                {[
                  ["@type", "Person · Sales agent"],
                  ["@id", `https://thodia.vn/agent/${agent.id}`],
                  ["name", agent.name],
                  ["jobTitle", agent.title],
                  ["worksFor.@type", "Organization"],
                  ["worksFor.name", brand ? brand.name : "— (independent)"],
                  ["worksFor.@id", brand ? `https://thodia.vn/brand/${brand.id}` : "—"],
                  ["address.@type", "PostalAddress"],
                  ["address.addressLocality", agent.location.split("·")[0].trim()],
                  ["address.addressRegion", agent.location.split("·")[1]?.trim() || ""],
                  ["address.addressCountry", "VN"],
                  ["telephone", "+84 90 xxx xxxx"],
                  ["email", `${agent.id}@thodia.vn`],
                  ["knowsLanguage", agent.languages.join(", ")],
                  ["hasCredential", agent.certs[0] || "—"],
                  ["aggregateRating.ratingValue", fmtRating(agent.rating)],
                  ["aggregateRating.reviewCount", String(agent.reviewCount)],
                  ["aggregateRating.bestRating", "5"]
                ].map(([k, v], idx) => (
                  <div
                    key={k}
                    className={`grid grid-cols-[180px_1fr] border-b border-border last:border-0 ${
                      idx % 2 === 0 ? "bg-[#FAFAF9]" : "bg-surface"
                    }`}
                  >
                    <div className="p-2.5 text-accent font-semibold border-r border-border truncate">{k}</div>
                    <div className="p-2.5 text-text-main truncate">{v}</div>
                  </div>
                ))}
              </div>
              <div className="flex gap-1.5 mt-3.5 flex-wrap">
                <Badge kind="verified">✓ JSON-LD Valid</Badge>
                <Badge kind="verified">✓ Rich Results Eligible</Badge>
                <Badge kind="kyc">KYC Verified</Badge>
              </div>
            </section>
          )}
        </div>

        {/* Sticky Sidebar Contact */}
        <div className="flex flex-col gap-3.5 sticky top-20 h-fit">
          <section className="bg-surface border border-border rounded-lg p-5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Thông tin liên hệ</h2>
            <div className="flex flex-col gap-2.5">
              {(
                [
                  ["Điện thoại", "+84 90 xxx xxxx", true],
                  ["Email", `${agent.id}@thodia.vn`, true],
                  ["Khu vực", agent.location, false],
                  ["Ngôn ngữ", agent.languages.join(", "), false],
                ] as const
              ).map(([k, v, copy]) => (
                <div key={k} className="flex justify-between items-center">
                  <div>
                    <div className="font-mono text-[9.5px] text-text-3 tracking-[0.5px] uppercase font-semibold">{k}</div>
                    <div className="font-sans text-[13px] text-text-main mt-0.5">{v}</div>
                  </div>
                  {copy && (
                    <button className="border border-border text-text-2 font-mono text-[10px] px-2 py-0.5 rounded hover:bg-bg cursor-pointer">
                      COPY
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          {brand && (
            <section className="bg-surface border border-border rounded-lg p-5">
              <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Thuộc thương hiệu</h2>
              <div className="flex gap-2.5 items-center mb-3">
                <div className="w-10 h-10 rounded bg-gradient-to-br from-accent/20 to-accent shrink-0 flex items-center justify-center text-surface font-extrabold text-[18px]" style={{ backgroundColor: brand.color }}>
                  {brand.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <div className="font-sans text-[13.5px] font-bold text-text-main truncate">{brand.name}</div>
                  <div className="font-sans text-[11px] text-text-3 truncate">{brand.tagline}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[12px] font-sans">
                <div>
                  <span className="text-text-3">Đại lý:</span> <span className="font-mono text-text-main font-medium">{brand.agents}</span>
                </div>
                <div>
                  <span className="text-text-3">Chi nhánh:</span> <span className="font-mono text-text-main font-medium">{brand.locations}</span>
                </div>
                <div>
                  <span className="text-text-3">Đánh giá:</span> <span className="font-mono text-text-main font-medium">{fmtRating(brand.rating)}★</span>
                </div>
                <div>
                  <span className="text-text-3">Thành lập:</span> <span className="font-mono text-text-main font-medium">{brand.founded}</span>
                </div>
              </div>
            </section>
          )}

          <section className="bg-surface border border-border rounded-lg p-5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Độ tin cậy & Xác minh</h2>
            <div className="flex flex-col gap-2 font-sans text-[12px]">
              {[
                ["Xác thực danh tính (KYC)", "Đã verify"],
                ["Chứng chỉ hành nghề", "Đầy đủ · Hợp lệ"],
                ["Lần đăng nhập cuối", "2 giờ trước"]
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between items-center py-1 border-b border-dashed border-border last:border-b-0">
                  <span className="text-text-2 flex items-center gap-1.5">
                    <span className="text-success"><Check size={11} strokeWidth={3} /></span>
                    {k}
                  </span>
                  <span className="font-mono text-text-main font-medium">{v}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
);
}
