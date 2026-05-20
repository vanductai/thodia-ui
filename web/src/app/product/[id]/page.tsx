"use client";

import React, { useState, use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, Star, Eye, MessageSquare, Bookmark, Share2 } from "lucide-react";
import { PRODUCTS_EXT, BRANDS, AGENTS, LOCATIONS, fmtRating, fmtNum } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/ui/star-rating";
import { VerifiedDot } from "@/components/ui/verified-dot";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default function ProductPage({ params }: Props) {
  const { id } = use(params);
  const product = PRODUCTS_EXT.find((p) => p.id === id);
  if (!product) notFound();

  const [activeTab, setActiveTab] = useState("description");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const brand = product.brand ? BRANDS[product.brand] : null;
  const agent = product.agentId ? AGENTS.find((a) => a.id === product.agentId) : null;
  const location = product.locationId ? LOCATIONS.find((l) => l.id === product.locationId) : null;
  
  const isPhysical = ["F&B", "Bảo hiểm"].includes(product.category);

  // Filter similar products
  const similarProducts = PRODUCTS_EXT.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const tabs = [
    { id: "description", label: "Mô tả & Đặc điểm" },
    { id: "brand", label: "Brand & Địa điểm" },
    { id: "similar", label: `Sản phẩm tương tự (${similarProducts.length})` },
    { id: "schema", label: "Dữ liệu Local SEO" },
  ];

  const handleContactForm = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": ["Product", "Offer"],
    "@id": `https://thodia.vn/product/${product.id}`,
    "name": product.name,
    "category": product.category,
    "brand": brand ? {
      "@type": "Brand",
      "name": brand.name
    } : undefined,
    "offers": {
      "@type": "Offer",
      "price": product.priceNum,
      "priceCurrency": "VND",
      "availability": "https://schema.org/InStock",
      "seller": agent ? {
        "@type": "Person",
        "name": agent.name,
        "@id": `https://thodia.vn/agent/${agent.id}`
      } : undefined
    },
    "areaServed": product.location,
    "additionalProperty": [
      { "@type": "PropertyValue", "name": "area", "value": product.area || "—" },
      { "@type": "PropertyValue", "name": "type", "value": product.type }
    ],
    "aggregateRating": agent ? {
      "@type": "AggregateRating",
      "ratingValue": agent.rating,
      "reviewCount": agent.reviewCount
    } : undefined,
    "image": ["https://dummyimage.com/800x600"]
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
        <span>Sản phẩm</span>
        <span className="mx-1.5 text-text-3">/</span>
        <span>{product.category}</span>
        {brand && (
          <>
            <span className="mx-1.5 text-text-3">/</span>
            <Link href={`/brand/${brand.id}`} className="hover:text-text-main transition-colors">{brand.name}</Link>
          </>
        )}
        <span className="mx-1.5 text-text-3">/</span>
        <span className="text-text-main font-semibold">{product.name}</span>
      </div>

      <div className="px-7 pt-6">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-5">
          {/* Gallery Area */}
          <div>
            <div
              className="aspect-[16/10] rounded-[10px] relative overflow-hidden flex items-center justify-center text-surface font-sans font-bold text-[24px]"
              style={{ background: brand ? brand.color : "linear-gradient(135deg, #d6d3d1, #a8a29e)" }}
            >
              <div className="absolute top-3.5 left-3.5 flex gap-1.5">
                <Badge kind={product.status === "Hot" || product.status === "Bestseller" ? "top" : product.status === "Mới" ? "kyc" : "verified"}>{product.status}</Badge>
                <Badge kind="kyc">{product.type}</Badge>
              </div>
              <div className="absolute bottom-3.5 right-3.5 px-[11px] py-[5px] bg-black/50 text-surface font-mono text-[11px] rounded-[3px]">
                1 / 5 ảnh
              </div>
              📸 {product.name}
            </div>
            <div className="grid grid-cols-5 gap-1.5 mt-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="aspect-square rounded-[5px] cursor-pointer hover:opacity-85 transition-opacity"
                  style={{ background: `linear-gradient(${i * 60}deg, var(--border-strong), #FAFAF9)` }}
                />
              ))}
            </div>
          </div>

          {/* Right Column: Info & CTA */}
          <div className="flex flex-col gap-3.5">
            <div className="bg-surface border border-border rounded-[10px] p-5">
              <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1px] mb-1.5 uppercase">
                {product.id} · {product.category}
              </div>
              <h1 className="m-0 mb-2.5 font-sans text-[22px] font-bold text-text-main tracking-[-0.4px] leading-[1.25]">
                {product.name}
              </h1>
              <div className="flex items-baseline gap-2.5 mb-3.5">
                <span className="font-sans text-[32px] font-bold text-text-main tracking-[-0.8px]">{product.price}</span>
                <span className="font-sans text-[12px] text-text-2">{product.type}</span>
              </div>
              
              <div className="grid grid-cols-3 gap-0 py-3 border-y border-border mb-3.5">
                {[
                  ["Loại", product.type],
                  ["Diện tích", product.area || "—"],
                  ["Khu vực", product.location]
                ].map(([k, v], i) => (
                  <div key={k} className={`pl-${i === 0 ? "0" : "3"} ${i < 2 ? "border-r border-border" : ""}`}>
                    <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[0.6px] uppercase">{k}</div>
                    <div className="font-sans text-[13px] text-text-main font-semibold mt-0.5">{v}</div>
                  </div>
                ))}
              </div>

              {isPhysical ? (
                <>
                  <div className="flex gap-2 mb-2">
                    <button className="flex-1 h-[42px] bg-surface text-text-main border border-text-main rounded-md font-sans text-[14px] font-semibold hover:bg-bg transition-colors flex items-center justify-center gap-2 cursor-pointer">
                      🛒 Thêm vào giỏ
                    </button>
                    <button className="flex-1 h-[42px] bg-accent text-surface rounded-md font-sans text-[14px] font-semibold hover:opacity-90 transition-opacity cursor-pointer">
                      Mua ngay →
                    </button>
                  </div>
                  <button className="w-full h-9 bg-transparent text-text-2 border border-border rounded-md font-sans text-[12px] font-medium hover:bg-bg transition-colors cursor-pointer">
                    💬 Chat với agent trước khi đặt
                  </button>
                </>
              ) : (
                <>
                  <button className="w-full h-[42px] bg-accent text-surface rounded-md font-sans text-[14px] font-semibold mb-2 hover:opacity-90 transition-opacity cursor-pointer">
                    Đặt hẹn xem · qua agent
                  </button>
                  <button className="w-full h-[38px] bg-surface text-text-main border border-border-strong rounded-md font-sans text-[13px] font-medium hover:bg-bg transition-colors cursor-pointer">
                    Gửi yêu cầu báo giá chi tiết
                  </button>
                </>
              )}
              
              <div className="flex justify-center gap-3.5 mt-3 font-sans text-[11px] text-text-2">
                <span>👁 {fmtNum(product.views)} views</span>
                <span>·</span>
                <span>📨 {product.leads} leads</span>
                <span>·</span>
                <span>🔖 1.2K saves</span>
              </div>
            </div>

            {agent && (
              <div className="bg-surface border border-border rounded-[10px] p-4">
                <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[0.6px] mb-2.5 uppercase">AGENT PHỤ TRÁCH</div>
                <Link href={`/agent/${agent.id}`} className="flex gap-3 items-center mb-3 hover:opacity-85 transition-opacity decoration-transparent block">
                  <div
                    className="w-12 h-12 rounded-lg text-surface flex items-center justify-center font-sans font-semibold text-[17px] shrink-0"
                    style={{ backgroundColor: agent.avatarColor }}
                  >
                    {agent.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-sans font-semibold text-[13px] text-text-main truncate">{agent.name}</span>
                      {agent.verified && <VerifiedDot />}
                    </div>
                    <div className="font-sans text-[12px] text-text-2 mt-[1px] truncate">{agent.title}</div>
                    <div className="flex items-center gap-1.5 mt-0.5 font-sans text-[11px]">
                      <StarRating rating={agent.rating} />
                      <span className="text-text-3">({agent.reviewCount})</span>
                      <span className="text-success font-semibold ml-auto">· {agent.responseTime}</span>
                    </div>
                  </div>
                </Link>
                <div className="flex gap-1.5">
                  <button className="flex-1 h-8 bg-bg text-text-main border border-border rounded-[5px] font-sans text-[12px] font-medium hover:bg-border/25 cursor-pointer">📞 Gọi</button>
                  <button className="flex-1 h-8 bg-bg text-text-main border border-border rounded-[5px] font-sans text-[12px] font-medium hover:bg-border/25 cursor-pointer">💬 Chat</button>
                  <Link href={`/agent/${agent.id}`} className="flex-1 h-8 bg-bg text-text-main border border-border rounded-[5px] font-sans text-[12px] font-medium flex items-center justify-center decoration-transparent hover:bg-border/35 transition-colors">💼 Hồ sơ</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="px-7 pt-6 sticky top-0 bg-bg z-10">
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

      {/* Dynamic Tab Panels */}
      <div className="px-7 pt-5 pb-7 grid grid-cols-1 md:grid-cols-[1fr_320px] gap-5 items-start">
        <div className="flex flex-col gap-4">
          
          {/* TAB: DESCRIPTION */}
          {activeTab === "description" && (
            <>
              <section className="bg-surface border border-border rounded-lg p-5">
                <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Mô tả sản phẩm</h2>
                <p className="m-0 font-sans text-[13.5px] text-text-main leading-[1.7]">
                  <strong>{product.name}</strong> nằm tại {product.location}, đây là sản phẩm thuộc phân khúc {product.type.toLowerCase()} với diện tích {product.area || "—"}.
                  Vị trí thuận lợi gần các tiện ích tiêu biểu của khu vực. Sản phẩm phù hợp với khách hàng đang tìm kiếm cơ hội đầu tư hoặc an cư.
                </p>
                <p className="m-0 mt-3 font-sans text-[13.5px] text-text-main leading-[1.7]">
                  Đã được agent xác minh pháp lý đầy đủ trước khi niêm yết. Báo giá chi tiết và tư vấn pháp lý miễn phí khi liên hệ trực tiếp agent phụ trách.
                </p>
              </section>

              <section className="bg-surface border border-border rounded-lg p-5">
                <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Đặc điểm chi tiết</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 border border-border rounded-md overflow-hidden">
                  {[
                    ["Tình trạng", product.status],
                    ["Loại hình", product.type],
                    ["Diện tích", product.area || "—"],
                    ["Khu vực", product.location],
                    ["Hướng", "Đông Nam"],
                    ["Số phòng ngủ", "2"],
                    ["Số WC", "2"],
                    ["Pháp lý", "Sổ hồng riêng/Hợp đồng"],
                    ["Bàn giao", "Hoàn thiện cơ bản"],
                    ["Quyền sở hữu", "Lâu dài"],
                  ].map(([k, v], i) => (
                    <div
                      key={k}
                      className={`flex px-3.5 py-2.5 border-b border-border last:border-b-0 md:last:border-b-0 font-sans text-[12.5px] ${
                        i % 2 === 0 ? "border-r border-border" : ""
                      } ${i % 4 === 0 || i % 4 === 3 ? "bg-[#FAFAF9]" : "bg-surface"}`}
                    >
                      <span className="text-text-2 w-[120px] font-medium">{k}</span>
                      <span className="text-text-main font-semibold">{v}</span>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* TAB: BRAND & LOCATION */}
          {activeTab === "brand" && (
            <div className="flex flex-col gap-4">
              {brand && (
                <section className="bg-surface border border-border rounded-lg p-5">
                  <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3.5">Thương hiệu sở hữu / Quản lý</h2>
                  <div className="flex gap-4 items-center">
                    <div
                      className="w-14 h-14 rounded-lg text-surface flex items-center justify-center font-sans font-extrabold text-[24px] shrink-0"
                      style={{ backgroundColor: brand.color }}
                    >
                      {brand.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-sans font-bold text-[16px] text-text-main truncate">{brand.name}</span>
                        <VerifiedDot />
                      </div>
                      <div className="font-sans text-[13px] text-text-2 mt-0.5">{brand.tagline}</div>
                      <div className="font-sans text-[12px] text-text-3 mt-1">
                        Ngành: {brand.industry} · Thành lập: {brand.founded} · {brand.locations} chi nhánh
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 text-left">
                    <Link href={`/brand/${brand.id}`} className="font-sans text-[13px] text-accent font-semibold hover:underline decoration-transparent">
                      Xem profile thương hiệu chi tiết →
                    </Link>
                  </div>
                </section>
              )}

              {location && (
                <section className="bg-surface border border-border rounded-lg p-5">
                  <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3.5">Phân phối tại chi nhánh</h2>
                  <div className="flex gap-4 items-start">
                    <div className="w-12 h-12 rounded-lg bg-[#E0E7FF] text-accent shrink-0 flex items-center justify-center text-[18px]">
                      📍
                    </div>
                    <div className="flex-1 min-w-0 font-sans text-[13px]">
                      <div className="font-bold text-text-main text-[14px] mb-1">{location.name}</div>
                      <div className="text-text-2 mb-1.5">Địa chỉ: {location.address}</div>
                      <div className="text-text-3">Hotline: {location.phone} · Giờ mở cửa: {location.hours.mon}</div>
                    </div>
                  </div>
                  <div className="mt-4 text-left">
                    <Link href={`/location/${location.id}`} className="font-sans text-[13px] text-accent font-semibold hover:underline decoration-transparent">
                      Xem trang chi tiết chi nhánh →
                    </Link>
                  </div>
                </section>
              )}
            </div>
          )}

          {/* TAB: SIMILAR PRODUCTS */}
          {activeTab === "similar" && (
            <section className="bg-surface border border-border rounded-lg p-5">
              <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3.5">Sản phẩm tương tự đề xuất</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {similarProducts.map((p) => (
                  <Link
                    key={p.id}
                    href={`/product/${p.id}`}
                    className="p-3.5 border border-border rounded-lg hover:border-border-strong hover:shadow-sm bg-surface transition-all decoration-transparent flex flex-col justify-between"
                  >
                    <div>
                      <div className="font-mono text-[9px] text-text-3 font-semibold uppercase">{p.category}</div>
                      <div className="font-sans text-[13.5px] font-bold text-text-main mt-1 leading-snug line-clamp-1">{p.name}</div>
                      <div className="font-sans text-[11.5px] text-text-2 mt-0.5">📍 {p.location} · {p.area || "—"}</div>
                    </div>
                    <div className="flex justify-between items-baseline mt-4 border-t border-border/50 pt-2">
                      <span className="font-sans text-[14px] font-bold text-accent">{p.price}</span>
                      <Badge kind="neutral">{p.status}</Badge>
                    </div>
                  </Link>
                ))}
                {similarProducts.length === 0 && (
                  <div className="p-8 text-center text-text-3 font-sans text-[13px] w-full">
                    Không tìm thấy sản phẩm tương tự trong danh mục.
                  </div>
                )}
              </div>
            </section>
          )}

          {/* TAB: LOCAL SEO SCHEMA */}
          {activeTab === "schema" && (
            <section className="bg-surface border border-border rounded-lg p-5">
              <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">
                Structured Data Product & Offer
              </h2>
              <div className="font-sans text-[12.5px] text-text-2 mb-3.5 leading-relaxed">
                Metadata khai báo chuẩn schema.org cho phép robot của Google hiểu rõ về mức giá (price), đơn vị tiền tệ (currency), trạng thái còn hàng (availability), và thông tin người bán (seller).
              </div>
              <div className="border border-border rounded-lg overflow-hidden font-mono text-[11.5px]">
                {[
                  ["@type", `["Product", "Offer"]`],
                  ["@id", `https://thodia.vn/product/${product.id}`],
                  ["name", product.name],
                  ["category", product.category],
                  ["offers.price", String(product.priceNum)],
                  ["offers.priceCurrency", "VND"],
                  ["offers.availability", "https://schema.org/InStock"],
                  ["offers.seller.name", agent ? agent.name : "—"],
                  ["offers.seller.jobTitle", agent ? agent.title : "—"],
                  ["areaServed", product.location],
                  ["additionalProperty[area]", product.area || "—"],
                  ["additionalProperty[type]", product.type]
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
                <Badge kind="verified">✓ Offer JSON-LD Valid</Badge>
                <Badge kind="verified">✓ Merchant Integration Eligible</Badge>
                <Badge kind="kyc">Listing Active</Badge>
              </div>
            </section>
          )}

        </div>

        {/* Sticky Sidebar Form */}
        <div className="flex flex-col gap-3.5 sticky top-20 h-fit">
          <section className="bg-surface border border-border rounded-lg p-5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Form liên hệ nhanh</h2>
            <form onSubmit={handleContactForm}>
              <input required placeholder="Họ tên của bạn" className="w-full h-9 px-2.5 border border-border rounded-[5px] font-sans text-[13px] text-text-main outline-none mb-2 bg-surface focus:border-accent" />
              <input required type="tel" placeholder="Số điện thoại" className="w-full h-9 px-2.5 border border-border rounded-[5px] font-sans text-[13px] text-text-main outline-none mb-2 bg-surface focus:border-accent" />
              <textarea placeholder="Lời nhắn cho agent" defaultValue="Tôi quan tâm đến sản phẩm này, vui lòng liên hệ tư vấn." className="w-full min-h-[64px] p-2.5 border border-border rounded-[5px] font-sans text-[13px] text-text-main outline-none resize-y mb-2.5 bg-surface focus:border-accent" />
              <button type="submit" className="w-full h-[38px] bg-accent text-surface rounded-[5px] font-sans text-[13px] font-semibold hover:opacity-90 cursor-pointer">
                Gửi yêu cầu
              </button>
            </form>
            {formSubmitted && (
              <div className="mt-3 p-2.5 bg-success-soft border border-success/30 rounded text-success text-[12px] font-sans">
                ✓ Đã gửi thông tin thành công! Agent sẽ liên hệ lại sớm nhất.
              </div>
            )}
            <div className="mt-2.5 font-sans text-[11px] text-text-3 text-center">Thodia sẽ chuyển lead tới agent · {product.leads} người đã liên hệ</div>
          </section>

          <section className="bg-surface border border-border rounded-lg p-5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Cam kết bảo mật & xác minh</h2>
            <div className="flex flex-col gap-2.5">
              {[
                "Sản phẩm đã verify pháp lý bởi agent",
                "Agent KYC + license hành nghề",
                "Brand verified merchant",
                "Giá niêm yết công khai, không phụ phí ẩn",
                "Hỗ trợ pháp lý miễn phí qua Thodia",
              ].map((t) => (
                <div key={t} className="flex gap-2 font-sans text-[12px] text-text-main">
                  <span className="text-success shrink-0"><Check size={14} strokeWidth={3} /></span>
                  {t}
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
