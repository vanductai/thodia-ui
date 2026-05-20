"use client";

import React, { useState, use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, Star, Mail, Phone, Globe, Building, ShieldCheck, MapPin } from "lucide-react";
import { BRANDS, AGENTS, LOCATIONS, PRODUCTS_EXT, REVIEWS, BLOG_POSTS, fmtRating, fmtNum } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { KPITile } from "@/components/ui/kpi-tile";
import { StarRating } from "@/components/ui/star-rating";
import { VerifiedDot } from "@/components/ui/verified-dot";
import { AIndustryProjectsTab, AIndustryPlansTab, AIndustryPortfolioTab, AIndustryCoursesTab, AIndustryVehiclesTab } from "@/components/ui/industry-tabs";

interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

function Card({ title, children, className = "" }: CardProps) {
  return (
    <section className={`bg-surface border border-border rounded-lg p-5 ${className}`}>
      {title && (
        <h2 className="font-sans text-[14px] font-semibold text-text-main mb-3.5 tracking-[-0.1px]">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default function BrandPage({ params }: Props) {
  const { id } = use(params);
  const brand = BRANDS[id];
  if (!brand) notFound();

  const [activeTab, setActiveTab] = useState("overview");

  const brandAgents = AGENTS.filter((a) => a.brand === brand.id);
  const brandLocations = LOCATIONS.filter((l) => l.brand === brand.id);
  const brandProducts = PRODUCTS_EXT.filter((p) => p.brand === brand.id);
  
  // Get reviews of agents belonging to this brand
  const brandReviews = REVIEWS.filter((r) => {
    const agent = AGENTS.find((a) => a.id === r.agentId);
    return agent && agent.brand === brand.id;
  });

  // Get blog posts belonging to this brand
  const brandPosts = BLOG_POSTS.filter((post) => post.ownerId === brand.id);

  const isPlatform = brand.id === "nhatot";
  const isRealEstate = brand.industry === "Bất động sản";
  const isInsurance = brand.industry === "Bảo hiểm";
  const isFinance = brand.industry === "Tài chính";
  const isEducation = brand.industry === "Giáo dục";
  const isXeCo = brand.industry === "Xe cộ";

  // Dynamic tabs configuration
  const tabs = [
    { id: "overview", label: "Tổng quan" },
    ...(isRealEstate ? [{ id: "projects", label: "Dự án" }] : []),
    ...(isInsurance ? [{ id: "plans", label: "Gói sản phẩm" }] : []),
    ...(isFinance ? [{ id: "portfolio", label: "Quỹ & Hiệu suất" }] : []),
    ...(isEducation ? [{ id: "courses", label: "Khoá học & Đào tạo" }] : []),
    ...(isXeCo ? [{ id: "vehicles", label: "Danh mục Xe" }] : []),
    { id: "agents", label: `Agents (${brandAgents.length})` },
    { id: "locations", label: `Chi nhánh (${brandLocations.length})` },
    { id: "products", label: `Sản phẩm (${brandProducts.length})` },
    { id: "reviews", label: `Đánh giá (${fmtNum(brand.reviews)})` },
    { id: "schema", label: "Local SEO" },
  ];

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
    <div className="flex-1 overflow-y-auto bg-bg flex justify-center w-full">
      <div className="w-full max-w-[1130px] bg-bg min-h-full border-x border-border flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Breadcrumb */}
      <div className="px-7 py-3.5 border-b border-border bg-surface font-sans text-[12px] text-text-2">
        <Link href="/" className="hover:text-text-main transition-colors">Tra cứu</Link>
        <span className="mx-1.5 text-text-3">/</span>
        <span>Thương hiệu</span>
        <span className="mx-1.5 text-text-3">/</span>
        <span className="text-text-main font-semibold">{brand.name}</span>
      </div>

      {/* Hero Section */}
      <div className="px-7 pt-6">
        <div className="bg-surface border border-border rounded-[10px] overflow-hidden">
          {/* Cover Area */}
          <div className="h-[140px] relative" style={{ backgroundColor: brand.color }}>
            <div className="absolute top-3.5 right-3.5 flex gap-1.5 z-1">
              <Badge kind={isPlatform ? "license" : "kyc"}>{isPlatform ? "PLATFORM BRAND" : "Verified merchant"}</Badge>
              <Badge kind="verified">Crawl 4h ago</Badge>
            </div>
            <div 
              className="absolute -bottom-7 left-6 w-20 h-20 rounded-[14px] border-[4px] border-surface flex items-center justify-center text-surface font-sans font-extrabold text-[32px] tracking-tight shadow-sm"
              style={{ backgroundColor: brand.color }}
            >
              {brand.name.charAt(0)}
            </div>
          </div>

          <div className="px-6 pt-10 pb-5.5 flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h1 className="m-0 font-sans text-[26px] font-bold text-text-main tracking-[-0.5px]">{brand.name}</h1>
                <VerifiedDot />
                <span className="font-mono text-[11px] text-text-3 ml-1">thodia.vn/brand/{brand.id}</span>
              </div>
              <div className="font-sans text-[15px] text-text-2 mb-3">
                {brand.tagline}
              </div>
              <div className="flex items-center gap-3.5 font-sans text-[12px] text-text-2 flex-wrap">
                <span>Ngành: <span className="text-text-main font-medium">{brand.industry}</span></span>
                <span>·</span>
                <span>Thành lập <span className="text-text-main font-mono">{brand.founded}</span></span>
                <span>·</span>
                <span>HQ <span className="text-text-main">TP. Hồ Chí Minh</span></span>
              </div>
            </div>

            <div className="w-full md:w-[200px] flex flex-row md:flex-col gap-2 shrink-0">
              <button className="flex-1 md:w-full h-10 bg-accent text-surface font-sans text-[13px] font-semibold rounded-md hover:opacity-90 transition-opacity cursor-pointer">
                Liên hệ thương hiệu
              </button>
              <button className="flex-1 md:w-full h-10 bg-surface text-text-main border border-border-strong font-sans text-[13px] font-medium rounded-md hover:bg-bg transition-colors cursor-pointer">
                Theo dõi brand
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

          <div className="grid grid-cols-2 md:grid-cols-6 gap-y-4 gap-x-0 pt-4 px-6 border-t border-border">
            <KPITile label="Đánh giá" value={fmtRating(brand.rating)} subLabel={`${fmtNum(brand.reviews)} reviews`} className="border-none bg-transparent p-0 pb-4 rounded-none border-r border-border pr-4" />
            <KPITile label="Agents" value={String(brand.agents)} subLabel="đã KYC" className="border-none bg-transparent p-0 pb-4 rounded-none md:border-r border-border px-4" />
            <KPITile label="Chi nhánh" value={String(brand.locations)} subLabel={`${brandLocations.filter((l) => l.openNow).length} đang mở`} className="border-none bg-transparent p-0 pb-4 rounded-none border-r border-border px-4" />
            <KPITile label="Sản phẩm" value={fmtNum(brand.products)} subLabel="đang bán" className="border-none bg-transparent p-0 pb-4 rounded-none md:border-r border-border px-4" />
            <KPITile label="Năm hoạt động" value={String(new Date().getFullYear() - brand.founded)} subLabel={`từ ${brand.founded}`} className="border-none bg-transparent p-0 pb-4 rounded-none border-r border-border px-4" />
            <KPITile label="Schema health" value="100%" subLabel="Local SEO" deltaType="positive" className="border-none bg-transparent p-0 pb-4 rounded-none pl-4" />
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

      {/* Tab Panels */}
      <div className="px-7 pt-5 grid grid-cols-1 md:grid-cols-[1fr_320px] gap-5 pb-7">
        <div className="flex flex-col gap-4">
          
          {/* TAB: OVERVIEW */}
          {activeTab === "overview" && (
            <>
              <section className="bg-surface border border-border rounded-lg p-5">
                <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Giới thiệu</h2>
                <p className="m-0 font-sans text-[13.5px] text-text-main leading-[1.65]">
                  {brand.name} là một trong những thương hiệu hàng đầu ngành <strong>{brand.industry}</strong> tại Việt Nam, hoạt động từ năm {brand.founded}.
                  Hiện sở hữu mạng lưới <strong>{brand.locations} chi nhánh</strong> trên toàn quốc với <strong>{brand.agents} agents</strong> đã được KYC và cấp phép hành nghề chính thức.
                  Hệ thống dữ liệu công khai 100% theo chuẩn Local SEO của Google.
                </p>
              </section>

              <section className="bg-surface border border-border rounded-lg p-5">
                <div className="flex justify-between items-center mb-3.5">
                  <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] m-0">Top agents tiêu biểu</h2>
                  <button onClick={() => setActiveTab("agents")} className="text-[12px] text-accent font-semibold hover:underline cursor-pointer">
                    Xem tất cả ({brandAgents.length})
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {brandAgents.slice(0, 3).map((a) => (
                    <Link
                      key={a.id}
                      href={`/agent/${a.id}`}
                      className="p-3.5 border border-border rounded-lg cursor-pointer hover:border-border-strong hover:shadow-sm transition-all decoration-transparent block bg-surface"
                    >
                      <div
                        className="w-11 h-11 rounded-lg text-surface flex items-center justify-center font-sans font-semibold text-[16px] mb-2.5"
                        style={{ backgroundColor: a.avatarColor }}
                      >
                        {a.avatar}
                      </div>
                      <div className="flex items-center gap-1.5 mb-0.5 min-w-0">
                        <span className="font-sans font-semibold text-[13px] text-text-main truncate">{a.name}</span>
                        {a.verified && <VerifiedDot />}
                      </div>
                      <div className="font-sans text-[11px] text-text-2 mb-2.5 truncate">{a.title}</div>
                      <div className="flex justify-between items-center font-sans text-[11px]">
                        <span className="flex items-center gap-1">
                          <StarRating rating={a.rating} />
                        </span>
                        <span className="font-mono text-text-3 font-medium">{a.reviewCount} reviews</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

              <section className="bg-surface border border-border rounded-lg p-5">
                <div className="flex justify-between items-center mb-3.5">
                  <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] m-0">Chi nhánh nổi bật</h2>
                  <button onClick={() => setActiveTab("locations")} className="text-[12px] text-accent font-semibold hover:underline cursor-pointer">
                    Xem tất cả ({brandLocations.length})
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  {brandLocations.slice(0, 3).map((l) => (
                    <Link
                      key={l.id}
                      href={`/location/${l.id}`}
                      className="flex justify-between p-3 border border-border rounded-lg hover:border-border-strong bg-surface transition-all decoration-transparent items-center"
                    >
                      <div className="min-w-0">
                        <div className="font-sans text-[13px] text-text-main font-semibold truncate">{l.name}</div>
                        <div className="font-sans text-[12px] text-text-2 mt-0.5 truncate">{l.address}</div>
                      </div>
                      <div className="text-right shrink-0">
                        <Badge kind={l.openNow ? "verified" : "neutral"}>
                          {l.openNow ? "● Đang mở" : "○ Đóng cửa"}
                        </Badge>
                        <div className="font-mono text-[11px] text-text-3 mt-1">{l.hours.mon}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

              {brandPosts.length > 0 && (
                <section className="bg-surface border border-border rounded-lg p-5">
                  <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3.5">Hoạt động & Tin tức thương hiệu</h2>
                  <div className="flex flex-col gap-3">
                    {brandPosts.map((post) => (
                      <div key={post.id} className="flex gap-3.5 p-3 border border-border rounded-lg bg-surface">
                        <div className="w-16 h-16 rounded bg-cover shrink-0" style={{ backgroundImage: post.cover }} />
                        <div>
                          <span className="font-mono text-[9px] uppercase font-bold text-accent">{post.category}</span>
                          <h3 className="font-sans text-[13px] font-semibold text-text-main mt-0.5 mb-1 hover:text-accent cursor-pointer leading-tight">
                            {post.title}
                          </h3>
                          <p className="font-sans text-[11.5px] text-text-2 line-clamp-1 m-0">{post.excerpt}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}

          {/* TAB: INDUSTRY-SPECIFIC TAB */}
          {activeTab === "projects" && isRealEstate && (
            <AIndustryProjectsTab brandId={brand.id} />
          )}

          {activeTab === "plans" && isInsurance && (
            <AIndustryPlansTab brandId={brand.id} />
          )}

          {activeTab === "portfolio" && isFinance && (
            <AIndustryPortfolioTab brandId={brand.id} />
          )}

          {activeTab === "courses" && isEducation && (
            <AIndustryCoursesTab brandId={brand.id} />
          )}

          {activeTab === "vehicles" && isXeCo && (
            <AIndustryVehiclesTab brandId={brand.id} />
          )}

          {/* TAB: AGENTS */}
          {activeTab === "agents" && (
            <Card title={`Tất cả agents thuộc thương hiệu (${brandAgents.length})`}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {brandAgents.map((a) => (
                  <Link
                    key={a.id}
                    href={`/agent/${a.id}`}
                    className="flex gap-3.5 p-3.5 border border-border rounded-lg hover:border-border-strong hover:shadow-sm transition-all decoration-transparent bg-surface"
                  >
                    <div
                      className="w-12 h-12 rounded-lg text-surface flex items-center justify-center font-sans font-bold text-[18px] shrink-0"
                      style={{ backgroundColor: a.avatarColor }}
                    >
                      {a.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="font-sans font-bold text-[14px] text-text-main truncate">{a.name}</span>
                        {a.verified && <VerifiedDot />}
                      </div>
                      <div className="font-sans text-[12px] text-text-2 mb-2 truncate">{a.title}</div>
                      <div className="flex gap-3.5 font-sans text-[11px] text-text-2 flex-wrap items-center">
                        <span className="flex items-center gap-0.5">
                          <Star size={11} className="fill-[#F59E0B] stroke-[#F59E0B]" />
                          <span className="font-semibold text-text-main">{fmtRating(a.rating)}</span>
                        </span>
                        <span>{a.reviewCount} reviews</span>
                        <span className="font-mono text-text-3">| EXP {a.yearsExp} năm</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </Card>
          )}

          {/* TAB: LOCATIONS */}
          {activeTab === "locations" && (
            <Card title={`Danh sách chi nhánh hoạt động (${brandLocations.length})`}>
              <div className="flex flex-col gap-3">
                {brandLocations.map((l) => (
                  <Link
                    key={l.id}
                    href={`/location/${l.id}`}
                    className="flex gap-4 p-4 border border-border rounded-lg bg-surface hover:border-border-strong hover:shadow-sm transition-all decoration-transparent"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#e0e7ff] to-[#c7d2fe] shrink-0 flex items-center justify-center text-accent text-[18px] font-bold">
                      📍
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex gap-2 items-center mb-1 flex-wrap">
                        <span className="font-sans text-[14px] font-bold text-text-main truncate">{l.name}</span>
                        {l.verified && <Badge kind="verified">Đã xác minh</Badge>}
                      </div>
                      <div className="font-sans text-[12.5px] text-text-2 mb-1.5">{l.address}</div>
                      <div className="flex gap-4 font-sans text-[11.5px] text-text-2 flex-wrap">
                        <span>📞 {l.phone}</span>
                        <span>⏱ {l.hours.mon}</span>
                        <span className="font-mono text-text-3">ID: {l.id.toUpperCase()}</span>
                      </div>
                    </div>
                    <div className="shrink-0 flex flex-col justify-center items-end">
                      <Badge kind={l.openNow ? "verified" : "neutral"}>
                        {l.openNow ? "Đang mở cửa" : "Đóng cửa"}
                      </Badge>
                    </div>
                  </Link>
                ))}
              </div>
            </Card>
          )}

          {/* TAB: PRODUCTS */}
          {activeTab === "products" && (
            <Card title={`Danh mục sản phẩm đang phân phối (${brandProducts.length})`}>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-border text-left">
                      {["SẢN PHẨM / ĐỊA CHỈ", "PHÂN LOẠI", "DIỆN TÍCH", "MỨC GIÁ", "TRẠNG THÁI"].map((h) => (
                        <th key={h} className="py-2.5 px-2.5 font-mono text-[10px] font-semibold text-text-3 tracking-wider">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {brandProducts.map((p) => (
                      <tr key={p.id} className="border-b border-border hover:bg-bg/25 transition-colors">
                        <td className="py-3 px-2.5">
                          <Link href={`/product/${p.id}`} className="font-sans text-[13px] font-semibold text-text-main hover:text-accent decoration-transparent">
                            {p.name}
                          </Link>
                          <div className="font-sans text-[11px] text-text-3 mt-0.5">📍 {p.location}</div>
                        </td>
                        <td className="py-3 px-2.5 font-sans text-[12px] text-text-2">{p.type}</td>
                        <td className="py-3 px-2.5 font-mono text-[12px] text-text-main">{p.area}</td>
                        <td className="py-3 px-2.5 font-mono text-[13px] text-text-main font-bold">{p.price}</td>
                        <td className="py-3 px-2.5">
                          <Badge kind={p.status === "Sẵn sàng" || p.status === "Mới" ? "verified" : "neutral"}>
                            {p.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {/* TAB: REVIEWS */}
          {activeTab === "reviews" && (
            <div className="flex flex-col gap-4">
              <Card title="Phân bổ đánh giá khách hàng">
                <div className="flex gap-6 items-center flex-col md:flex-row">
                  <div className="text-center shrink-0 pr-0 md:pr-6 border-b md:border-b-0 md:border-r border-border pb-4 md:pb-0">
                    <div className="font-sans text-[44px] font-bold text-text-main tracking-tight leading-none">
                      {fmtRating(brand.rating)}
                    </div>
                    <div className="flex justify-center mt-2">
                      <StarRating rating={brand.rating} />
                    </div>
                    <div className="font-mono text-[11px] text-text-3 mt-1.5 font-medium">
                      {fmtNum(brand.reviews)} đánh giá tổng hợp
                    </div>
                  </div>
                  <div className="flex-1 w-full flex flex-col gap-2">
                    {[5, 4, 3, 2, 1].map((stars) => {
                      const count = brandReviews.filter((r) => r.rating === stars).length;
                      const pct = brandReviews.length ? (count / brandReviews.length) * 100 : stars * 18; // fallback mock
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
                            {stars === 5 ? "85%" : stars === 4 ? "12%" : "3%"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Card>

              <div className="flex flex-col gap-3">
                {brandReviews.map((r) => (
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
                      👍 {r.helpful} khách hàng thấy hữu ích
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: SCHEMA.ORG SEO */}
          {activeTab === "schema" && (
            <Card title="Schema.org Organization · Bảng dữ liệu Local SEO">
              <div className="font-sans text-[12.5px] text-text-2 mb-3.5 leading-relaxed">
                Metadata thực thể thương hiệu được tự động sinh và nạp trực tiếp vào thẻ Header của tài liệu, giúp các robot tìm kiếm Google hiển thị Knowledge Graph chính xác.
              </div>
              <div className="border border-border rounded-lg overflow-hidden font-mono text-[11.5px]">
                {[
                  ["@context", "https://schema.org"],
                  ["@type", "Organization"],
                  ["@id", `https://thodia.vn/brand/${brand.id}`],
                  ["name", brand.name],
                  ["legalName", brand.name],
                  ["url", `https://${brand.id}.vn`],
                  ["foundingDate", brand.founded.toString()],
                  ["taxID", "0312***982"],
                  ["industry", brand.industry],
                  ["employeeCount", String(brand.agents)],
                  ["aggregateRating.ratingValue", fmtRating(brand.rating)],
                  ["aggregateRating.reviewCount", String(brand.reviews)],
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
                <Badge kind="verified">✓ Knowledge Graph Eligible</Badge>
                <Badge kind="kyc">Aggregate Rating Sync</Badge>
              </div>
            </Card>
          )}

        </div>

        {/* Sidebar Info */}
        <div className="flex flex-col gap-3.5 sticky top-20 h-fit">
          <section className="bg-surface border border-border rounded-lg p-5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Liên hệ trụ sở</h2>
            <div className="flex flex-col gap-2.5">
              {[
                ["Hotline", "1900 1234"],
                ["Website", `${brand.id}.vn`],
                ["Email", `hello@${brand.id}.vn`],
                ["HQ", "Q.1, TP.HCM"],
                ["Mã số thuế", "0312***982"]
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between items-center">
                  <div>
                    <div className="font-mono text-[9.5px] text-text-3 tracking-[0.5px] uppercase font-semibold">{k}</div>
                    <div className="font-sans text-[13px] text-text-main mt-0.5">{v}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
          
          <section className="bg-surface border border-border rounded-lg p-5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Mạng lưới chi nhánh</h2>
            <div className="flex flex-col gap-1.5 font-sans text-[12px]">
              <div className="flex justify-between">
                <span className="text-text-2">TP. Hồ Chí Minh</span>
                <span className="font-mono text-text-main font-semibold">{Math.max(1, Math.round(brandLocations.length * 0.6))} chi nhánh</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-2">Hà Nội</span>
                <span className="font-mono text-text-main font-semibold">{Math.max(1, Math.round(brandLocations.length * 0.3))} chi nhánh</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-2">Đà Nẵng & Khác</span>
                <span className="font-mono text-text-main font-semibold">{Math.max(0, Math.round(brandLocations.length * 0.1))} chi nhánh</span>
              </div>
            </div>
          </section>

          <section className="bg-surface border border-border rounded-lg p-5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Chất lượng kiểm duyệt</h2>
            <div className="flex flex-col gap-2 font-sans text-[12px]">
              {[
                ["Giấy đăng ký KD", "Đã KYC hợp lệ"],
                ["Tổng số Agents", `${brand.agents} nhân viên`],
                ["Giấy phép hoạt động", "Mã số DV-2026/03"],
                ["Lần cập nhật cuối", "Hôm nay · 04:00"]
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
