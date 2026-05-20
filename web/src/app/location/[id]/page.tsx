"use client";

import React, { useState, use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, Star, Clock, Phone, Globe, Mail, MapPin } from "lucide-react";
import { LOCATIONS, BRANDS, AGENTS, PRODUCTS_EXT, REVIEWS, fmtRating, fmtNum } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { KPITile } from "@/components/ui/kpi-tile";
import { StarRating } from "@/components/ui/star-rating";
import { VerifiedDot } from "@/components/ui/verified-dot";
import { AIndustryMenuTab, AIndustryPlansTab, AIndustryPortfolioTab, AIndustryServiceTab } from "@/components/ui/industry-tabs";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default function LocationPage({ params }: Props) {
  const { id } = use(params);
  const loc = LOCATIONS.find((l) => l.id === id);
  if (!loc) notFound();

  const [activeTab, setActiveTab] = useState("overview");

  const brand = loc.brand ? BRANDS[loc.brand] : null;
  const locAgents = AGENTS.filter((a) => a.brand === loc.brand).slice(0, loc.agents);
  const locProducts = PRODUCTS_EXT.filter((p) => p.locationId === loc.id);

  // Filter reviews belonging to agents under this brand
  const locReviews = REVIEWS.filter((r) => {
    const agent = AGENTS.find((a) => a.id === r.agentId);
    return agent && agent.brand === loc.brand;
  });

  const isFood = brand?.industry === "F&B";
  const isInsurance = brand?.industry === "Bảo hiểm";
  const isFinance = brand?.industry === "Tài chính";
  const isSpa = loc.categories.some(
    (c) => c.toLowerCase().includes("spa") || c.toLowerCase().includes("làm đẹp")
  );

  const tabs = [
    { id: "overview", label: "Tổng quan" },
    ...(isFood ? [{ id: "menu", label: "Thực đơn & Đặt bàn" }] : []),
    ...(isInsurance ? [{ id: "plans", label: "Gói sản phẩm" }] : []),
    ...(isFinance ? [{ id: "portfolio", label: "Quỹ & Hiệu suất" }] : []),
    ...(isSpa ? [{ id: "services", label: "Liệu trình & Dịch vụ" }] : []),
    { id: "products", label: `Sản phẩm (${locProducts.length})` },
    { id: "reviews", label: `Đánh giá (${loc.reviewCount})` },
    { id: "agents", label: `Agents (${locAgents.length})` },
    { id: "schema", label: "Local SEO" },
  ];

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
      "latitude": loc.coords.split(",")[0]?.trim(),
      "longitude": loc.coords.split(",")[1]?.trim()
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
    <div className="flex-1 overflow-y-auto bg-bg flex justify-center w-full">
      <div className="w-full max-w-[1130px] bg-bg min-h-full border-x border-border flex flex-col">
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
            <Link href={`/brand/${brand.id}`} className="hover:text-text-main transition-colors">{brand.name}</Link>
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
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="relative bg-cover" style={{ backgroundImage: loc.primaryPhotoBg }}>
              <div className="absolute inset-0 bg-black/15 hover:bg-transparent transition-colors" />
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
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <h1 className="m-0 font-sans text-[26px] font-bold text-text-main tracking-[-0.5px]">{loc.name}</h1>
                {loc.verified && <VerifiedDot />}
                <span className="font-mono text-[11px] text-text-3 ml-1">thodia.vn/location/{loc.id}</span>
              </div>
              <div className="font-sans text-[14px] text-text-2 mb-2.5">
                {loc.type} {brand && <>· <Link href={`/brand/${brand.id}`} className="text-accent font-medium hover:underline decoration-transparent">{brand.name}</Link></>}
              </div>
              <div className="flex gap-1.5 mb-3.5 flex-wrap">
                {loc.badges.includes("business-verified") && <Badge kind="kyc">Business verified</Badge>}
                {loc.badges.includes("google-trusted") && <Badge kind="verified">Google trusted</Badge>}
                {loc.badges.includes("michelin-bib") && <Badge kind="top">Michelin Bib</Badge>}
                {loc.badges.includes("kyc") && <Badge kind="kyc">KYC merchant</Badge>}
              </div>
              <div className="flex gap-4.5 font-sans text-[13px] text-text-2 leading-[1.6] flex-wrap">
                <span>📍 {loc.address}</span>
              </div>
              <div className="flex gap-4.5 font-sans text-[13px] text-text-2 leading-[1.6] mt-1 flex-wrap">
                <span>📞 {loc.phone}</span>
                <span>🌐 {loc.website}</span>
                <span>✉️ {loc.email}</span>
              </div>
            </div>
            
            <div className="w-full md:w-[220px] flex flex-row md:flex-col gap-2 shrink-0">
              <button className="flex-1 md:w-full h-10 bg-accent text-surface font-sans text-[13px] font-semibold rounded-md hover:opacity-90 transition-opacity cursor-pointer">
                Liên hệ ngay
              </button>
              <button onClick={() => { if (isFood) setActiveTab("menu"); else setActiveTab("overview"); }} className="flex-1 md:w-full h-10 bg-surface text-text-main border border-border-strong font-sans text-[13px] font-medium rounded-md hover:bg-bg transition-colors cursor-pointer">
                Đặt bàn / Hẹn lịch
              </button>
            </div>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-y-4 gap-x-0 mt-5.5 pt-4 border-t border-border">
            <KPITile label="Đánh giá" value={fmtRating(loc.rating)} subLabel={`${fmtNum(loc.reviewCount)} reviews`} className="border-none bg-transparent p-0 rounded-none border-r border-border pr-4" />
            <KPITile label="Agents" value={String(loc.agents)} subLabel="đang hoạt động" className="border-none bg-transparent p-0 rounded-none md:border-r border-border px-4" />
            <KPITile label="Năm tại địa chỉ" value={`${loc.yearsAtLocation} năm`} subLabel="từ 2020" className="border-none bg-transparent p-0 rounded-none border-r border-border px-4" />
            <KPITile label="Ảnh" value={fmtNum(loc.photos)} subLabel="đã verify" className="border-none bg-transparent p-0 rounded-none md:border-r border-border px-4" />
            <KPITile label="Trạng thái" value={loc.openNow ? "Mở" : "Đóng"} subLabel="đến 18:00" deltaType={loc.openNow ? "positive" : "negative"} className="border-none bg-transparent p-0 rounded-none border-r border-border px-4" />
            <KPITile label="Schema" value="100%" subLabel="Local SEO ready" deltaType="positive" className="border-none bg-transparent p-0 rounded-none pl-4" />
          </div>
        </div>
      </div>

      {/* Tabs Layout */}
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

      <div className="px-7 pt-5 grid grid-cols-1 md:grid-cols-[1fr_320px] gap-5 pb-7">
        <div className="flex flex-col gap-4">
          
          {/* TAB: OVERVIEW */}
          {activeTab === "overview" && (
            <>
              <section className="bg-surface border border-border rounded-lg p-5">
                <h2 className="font-sans text-[14px] font-semibold text-text-main mb-3.5 tracking-[-0.1px]">Giờ làm việc</h2>
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`w-2 h-2 rounded-full ${loc.openNow ? "bg-success" : "bg-danger"}`} />
                    <span className={`font-sans text-[13px] font-semibold ${loc.openNow ? "text-success" : "text-danger"}`}>
                      {loc.openNow ? "Đang mở cửa" : "Đã đóng cửa"}
                    </span>
                    <span className="font-sans text-[12px] text-text-2">· Giờ mở cửa ổn định</span>
                  </div>
                  {Object.entries(loc.hours).map(([day, time]) => (
                    <div key={day} className="grid grid-cols-[80px_1fr] py-1 border-t border-dashed border-border first:border-none font-sans text-[12px] text-text-2">
                      <span className="capitalize">{day}</span>
                      <span className="font-mono">{time as string}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="bg-surface border border-border rounded-lg p-5">
                <h2 className="font-sans text-[14px] font-semibold text-text-main mb-3.5 tracking-[-0.1px]">Danh mục dịch vụ</h2>
                <div className="flex gap-1.5 flex-wrap">
                  {loc.categories.map((c) => (
                    <span key={c} className="font-sans text-[13px] px-2.5 py-1.5 bg-accent-soft text-accent rounded font-medium">{c}</span>
                  ))}
                </div>
              </section>

              <section className="bg-surface border border-border rounded-lg p-5">
                <h2 className="font-sans text-[14px] font-semibold text-text-main mb-3.5 tracking-[-0.1px]">Thuộc tính & tiện ích</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {loc.attributes.map((a) => (
                    <div key={a} className="flex items-center gap-2 font-sans text-[13px] text-text-main">
                      <span className="text-success"><Check size={13} strokeWidth={3} /></span>{a}
                    </div>
                  ))}
                </div>
              </section>

              <section className="bg-surface border border-border rounded-lg p-5">
                <h2 className="font-sans text-[14px] font-semibold text-text-main mb-3.5 tracking-[-0.1px]">Dịch vụ hỗ trợ</h2>
                <div className="flex flex-col gap-1.5">
                  {loc.services.map((s) => (
                    <div key={s} className="font-sans text-[13px] text-text-main flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-text-3" />
                      {s}
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* TAB: MENU (F&B) */}
          {activeTab === "menu" && isFood && (
            <AIndustryMenuTab locationId={loc.id} />
          )}

          {/* TAB: PLANS (Insurance) */}
          {activeTab === "plans" && isInsurance && (
            <AIndustryPlansTab brandId={brand?.id || ""} />
          )}

          {/* TAB: PORTFOLIO (Finance) */}
          {activeTab === "portfolio" && isFinance && (
            <AIndustryPortfolioTab brandId={brand?.id || ""} />
          )}

          {/* TAB: SERVICES (Spa) */}
          {activeTab === "services" && isSpa && (
            <AIndustryServiceTab locationId={loc.id} />
          )}

          {/* TAB: PRODUCTS */}
          {activeTab === "products" && (
            <section className="bg-surface border border-border rounded-lg p-5">
              <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3.5">
                {locProducts.length} sản phẩm tại chi nhánh này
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
                    {locProducts.map((p) => (
                      <tr key={p.id} className="border-b border-border last:border-0 hover:bg-bg/25 transition-colors">
                        <td className="py-3 px-1.5">
                          <Link href={`/product/${p.id}`} className="font-sans text-[13px] font-semibold text-text-main hover:text-accent decoration-transparent">
                            {p.name}
                          </Link>
                          <div className="font-sans text-[11px] text-text-3 mt-0.5">📍 {p.location}</div>
                        </td>
                        <td className="py-3 px-1.5 font-sans text-[12px] text-text-2">{p.type}</td>
                        <td className="py-3 px-1.5 font-mono text-[12px] text-text-main">{p.area}</td>
                        <td className="py-3 px-1.5 font-mono text-[13px] font-bold text-text-main">{p.price}</td>
                        <td className="py-3 px-1.5">
                          <Badge kind={p.status === "Sẵn sàng" || p.status === "Mới" ? "verified" : "neutral"}>
                            {p.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                    {locProducts.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-8 text-center font-sans text-[13px] text-text-3">
                          Không có sản phẩm nào được chỉ định trực tiếp cho chi nhánh này.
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
                <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3.5">Phân bổ đánh giá chi nhánh</h2>
                <div className="flex gap-6 items-center flex-col md:flex-row">
                  <div className="text-center shrink-0 pr-0 md:pr-6 border-b md:border-b-0 md:border-r border-border pb-4 md:pb-0">
                    <div className="font-sans text-[44px] font-bold text-text-main tracking-tight leading-none">
                      {fmtRating(loc.rating)}
                    </div>
                    <div className="flex justify-center mt-2">
                      <StarRating rating={loc.rating} />
                    </div>
                    <div className="font-mono text-[11px] text-text-3 mt-1.5 font-medium">
                      {loc.reviewCount} đánh giá Local
                    </div>
                  </div>
                  <div className="flex-1 w-full flex flex-col gap-2">
                    {[5, 4, 3, 2, 1].map((stars) => {
                      const count = locReviews.filter((r) => r.rating === stars).length;
                      const pct = locReviews.length ? (count / locReviews.length) * 100 : stars * 18; // mock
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
                            {stars === 5 ? "80%" : stars === 4 ? "15%" : "5%"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              <div className="flex flex-col gap-3">
                {locReviews.map((r) => (
                  <div key={r.id} className="p-4 border border-border rounded-lg bg-surface flex flex-col gap-3">
                    <div className="flex gap-3 items-center">
                      <div className="w-8.5 h-8.5 rounded-full bg-[#E7E5E4] text-text-2 font-bold text-[12px] flex items-center justify-center">
                        {r.authorAvatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex gap-1.5 items-center flex-wrap">
                          <span className="font-sans text-[13px] font-bold text-text-main truncate">{r.author}</span>
                          {r.verified && <Badge kind="verified">Đã mua hàng/Sử dụng DV</Badge>}
                        </div>
                        <div className="flex gap-2 items-center mt-0.5">
                          <StarRating rating={r.rating} />
                          <span className="font-mono text-[10px] text-text-3">{r.date}</span>
                        </div>
                      </div>
                    </div>
                    <p className="font-sans text-[13px] text-text-main m-0 leading-relaxed">{r.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: AGENTS */}
          {activeTab === "agents" && (
            <section className="bg-surface border border-border rounded-lg p-5">
              <h2 className="font-sans text-[14px] font-semibold text-text-main mb-3.5 tracking-[-0.1px]">
                {locAgents.length} agents trực thuộc chi nhánh
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {locAgents.map((a) => (
                  <Link
                    key={a.id}
                    href={`/agent/${a.id}`}
                    className="flex gap-3 p-3 border border-border rounded-lg hover:border-border-strong bg-surface transition-all decoration-transparent items-center"
                  >
                    <div
                      className="w-11 h-11 rounded-lg text-surface flex items-center justify-center font-sans font-bold text-[16px] shrink-0"
                      style={{ backgroundColor: a.avatarColor }}
                    >
                      {a.avatar}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex gap-1.5 items-center">
                        <span className="font-sans text-[13px] font-semibold text-text-main truncate">{a.name}</span>
                        {a.verified && <VerifiedDot />}
                      </div>
                      <div className="font-sans text-[11px] text-text-2 mt-0.5 truncate">{a.title}</div>
                      <div className="flex gap-2 font-mono text-[10px] text-text-3 mt-1.5">
                        <span>★ {fmtRating(a.rating)}</span>
                        <span>·</span>
                        <span>{a.reviewCount} reviews</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* TAB: LOCAL SEO SCHEMA */}
          {activeTab === "schema" && (
            <section className="bg-surface border border-border rounded-lg p-5">
              <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">
                Schema.org LocalBusiness · Structured Data
              </h2>
              <div className="font-sans text-[12.5px] text-text-2 mb-3.5 leading-relaxed">
                Mã dữ liệu cấu trúc LocalBusiness hỗ trợ khai báo vị trí địa lý (geo), thời gian làm việc (openingHours) và pháp nhân sở hữu, đồng bộ với Google Maps & Search.
              </div>
              <div className="border border-border rounded-lg overflow-hidden font-mono text-[11.5px]">
                {[
                  ["@type", `["LocalBusiness", "${loc.type}"]`],
                  ["@id", `https://thodia.vn/location/${loc.id}`],
                  ["name", loc.name],
                  ["parentOrganization.name", brand ? brand.name : "—"],
                  ["address.streetAddress", loc.address.split(",")[0] || ""],
                  ["address.addressLocality", loc.address.split(",").slice(-2, -1)[0]?.trim() || ""],
                  ["address.addressRegion", loc.address.split(",").slice(-1)[0]?.trim() || ""],
                  ["geo.latitude", loc.coords.split(",")[0]?.trim() || ""],
                  ["geo.longitude", loc.coords.split(",")[1]?.trim() || ""],
                  ["telephone", loc.phone],
                  ["email", loc.email],
                  ["url", `https://${loc.website}`],
                  ["aggregateRating.ratingValue", fmtRating(loc.rating)],
                  ["aggregateRating.reviewCount", String(loc.reviewCount)]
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
                <Badge kind="verified">✓ Google Maps Connected</Badge>
                <Badge kind="kyc">Merchant Claimed</Badge>
              </div>
            </section>
          )}

        </div>

        {/* Sticky Sidebar */}
        <div className="flex flex-col gap-3.5 sticky top-20 h-fit">
          <section className="bg-surface border border-border rounded-lg p-5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Đặt lịch nhanh</h2>
            <div className="flex flex-col gap-2.5">
              <select className="w-full h-9 px-2.5 border border-border rounded-[5px] font-sans text-[13px] text-text-main bg-surface outline-none focus:border-accent">
                <option>Hôm nay · 16:00</option>
                <option>Ngày mai · 09:00</option>
                <option>Ngày kia · 14:00</option>
              </select>
              <input placeholder="Số điện thoại của bạn" className="w-full h-9 px-2.5 border border-border rounded-[5px] font-sans text-[13px] text-text-main outline-none focus:border-accent bg-surface" />
              <button className="w-full h-9 bg-accent text-surface font-sans text-[13px] font-semibold rounded-[5px] hover:opacity-90 cursor-pointer">
                Đặt lịch
              </button>
            </div>
          </section>

          <section className="bg-surface border border-border rounded-lg p-5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Định vị & Bản đồ</h2>
            <div className="w-full h-32 bg-[#E7E5E4] rounded-md flex items-center justify-center font-mono text-[11px] text-text-2 text-center p-4">
              🗺 Google Maps static preview<br />{loc.coords}
            </div>
            <div className="mt-3 text-center">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${loc.coords}`}
                target="_blank"
                rel="noreferrer"
                className="font-sans text-[12px] text-accent font-semibold hover:underline decoration-transparent"
              >
                Mở trong Google Maps →
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
);
}
