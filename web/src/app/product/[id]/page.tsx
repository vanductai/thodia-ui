import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import { PRODUCTS_EXT, BRANDS, AGENTS, LOCATIONS, fmtRating, fmtNum } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/ui/star-rating";
import { VerifiedDot } from "@/components/ui/verified-dot";
import { AgentCard } from "@/components/ui/agent-card";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = PRODUCTS_EXT.find((p) => p.id === id);
  if (!product) notFound();

  const brand = product.brand ? BRANDS[product.brand] : null;
  const agent = product.agentId ? AGENTS.find(a => a.id === product.agentId) : null;
  const location = product.locationId ? LOCATIONS.find(l => l.id === product.locationId) : null;
  
  const isPhysical = ["F&B", "Bảo hiểm"].includes(product.category);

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
    <div className="flex-1 overflow-y-auto bg-bg">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="px-7 py-3.5 border-b border-border bg-surface font-sans text-[12px] text-text-2">
        <Link href="/" className="hover:text-text-main transition-colors">Tra cứu</Link>
        <span className="mx-1.5 text-text-3">/</span>
        <span>Sản phẩm</span>
        <span className="mx-1.5 text-text-3">/</span>
        <span>{product.category}</span>
        {brand && (
          <>
            <span className="mx-1.5 text-text-3">/</span>
            <span className="hover:text-text-main transition-colors">{brand.name}</span>
          </>
        )}
        <span className="mx-1.5 text-text-3">/</span>
        <span className="text-text-main font-semibold">{product.name}</span>
      </div>

      <div className="px-7 pt-6">
        <div className="grid grid-cols-[1.4fr_1fr] gap-5">
          {/* Gallery Area */}
          <div>
            <div className="aspect-[16/10] rounded-[10px] relative overflow-hidden" style={{ background: brand ? brand.cover : "linear-gradient(135deg, #d6d3d1, #a8a29e)" }}>
              <div className="absolute top-3.5 left-3.5 flex gap-1.5">
                <Badge kind={product.status === "Hot" || product.status === "Bestseller" ? "top" : product.status === "Mới" ? "kyc" : "verified"}>{product.status}</Badge>
                <Badge kind="kyc">{product.type}</Badge>
              </div>
              <div className="absolute bottom-3.5 right-3.5 px-[11px] py-[5px] bg-black/50 text-surface font-mono text-[11px] rounded-[3px]">
                1 / 12 ảnh
              </div>
            </div>
            <div className="grid grid-cols-5 gap-1.5 mt-2">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="aspect-square rounded-[5px] cursor-pointer" style={{ background: `linear-gradient(${i * 60}deg, var(--border-strong), #FAFAF9)` }} />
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
                  <div key={k} className={`pl-${i === 0 ? '0' : '3'} ${i < 2 ? 'border-r border-border' : ''}`}>
                    <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[0.6px] uppercase">{k}</div>
                    <div className="font-sans text-[13px] text-text-main font-semibold mt-0.5">{v}</div>
                  </div>
                ))}
              </div>

              {isPhysical ? (
                <>
                  <div className="flex gap-2 mb-2">
                    <button className="flex-1 h-[42px] bg-surface text-text-main border border-text-main rounded-md font-sans text-[14px] font-semibold hover:bg-bg transition-colors flex items-center justify-center gap-2">
                      🛒 Thêm vào giỏ
                    </button>
                    <button className="flex-1 h-[42px] bg-accent text-surface rounded-md font-sans text-[14px] font-semibold hover:opacity-90 transition-opacity">
                      Mua ngay →
                    </button>
                  </div>
                  <button className="w-full h-9 bg-transparent text-text-2 border border-border rounded-md font-sans text-[12px] font-medium hover:bg-bg transition-colors">
                    💬 Chat với agent trước khi đặt
                  </button>
                </>
              ) : (
                <>
                  <button className="w-full h-[42px] bg-accent text-surface rounded-md font-sans text-[14px] font-semibold mb-2 hover:opacity-90 transition-opacity">
                    Đặt hẹn xem · qua agent
                  </button>
                  <button className="w-full h-[38px] bg-surface text-text-main border border-border-strong rounded-md font-sans text-[13px] font-medium hover:bg-bg transition-colors">
                    Gửi yêu cầu báo giá chi tiết
                  </button>
                </>
              )}
              
              <div className="flex justify-center gap-3.5 mt-2.5 font-sans text-[11px] text-text-2">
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
                <div className="flex gap-3 items-center mb-3">
                  <div className="w-12 h-12 rounded-lg text-surface flex items-center justify-center font-sans font-semibold text-[17px]" style={{ backgroundColor: agent.avatarColor }}>
                    {agent.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="font-sans font-semibold text-[13px] text-text-main">{agent.name}</span>
                      {agent.verified && <VerifiedDot />}
                    </div>
                    <div className="font-sans text-[12px] text-text-2 mt-[1px]">{agent.title}</div>
                    <div className="flex items-center gap-1.5 mt-0.5 font-sans text-[11px]">
                      <StarRating rating={agent.rating} />
                      <span className="text-text-3">({agent.reviewCount})</span>
                      <span className="text-success font-semibold ml-auto">· {agent.responseTime}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <button className="flex-1 h-8 bg-bg text-text-main border border-border rounded-[5px] font-sans text-[12px] font-medium">📞 Gọi</button>
                  <button className="flex-1 h-8 bg-bg text-text-main border border-border rounded-[5px] font-sans text-[12px] font-medium">💬 Chat</button>
                  <button className="flex-1 h-8 bg-bg text-text-main border border-border rounded-[5px] font-sans text-[12px] font-medium">💼 Hồ sơ</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="px-7 pt-6 sticky top-0 bg-bg z-10">
        <div className="flex gap-0 border-b border-border">
          <button className="px-4 py-2.5 font-sans text-[13px] font-semibold text-text-main border-b-2 border-text-main -mb-px">Mô tả & đặc điểm</button>
          <button className="px-4 py-2.5 font-sans text-[13px] font-medium text-text-2 border-b-2 border-transparent hover:text-text-main -mb-px">Brand & địa điểm</button>
          <button className="px-4 py-2.5 font-sans text-[13px] font-medium text-text-2 border-b-2 border-transparent hover:text-text-main -mb-px">Sản phẩm tương tự</button>
          <button className="px-4 py-2.5 font-sans text-[13px] font-medium text-text-2 border-b-2 border-transparent hover:text-text-main -mb-px">Schema</button>
        </div>
      </div>

      <div className="px-7 pt-5 pb-7 grid grid-cols-[1fr_320px] gap-5 items-start">
        <div className="flex flex-col gap-4">
          <section className="bg-surface border border-border rounded-lg p-4.5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Mô tả</h2>
            <p className="m-0 font-sans text-[14px] text-text-main leading-[1.7]">
              <strong>{product.name}</strong> nằm tại {product.location}, đây là sản phẩm thuộc phân khúc {product.type.toLowerCase()} với diện tích {product.area || "—"}.
              Vị trí thuận lợi gần các tiện ích tiêu biểu của khu vực. Sản phẩm phù hợp với khách hàng đang tìm kiếm cơ hội đầu tư hoặc an cư.
            </p>
            <p className="m-0 mt-3 font-sans text-[14px] text-text-main leading-[1.7]">
              Đã được agent xác minh pháp lý đầy đủ trước khi niêm yết. Báo giá chi tiết và tư vấn pháp lý miễn phí khi liên hệ trực tiếp agent phụ trách.
            </p>
          </section>

          <section className="bg-surface border border-border rounded-lg p-4.5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Đặc điểm chi tiết</h2>
            <div className="grid grid-cols-2 border border-border rounded-md overflow-hidden">
              {[
                ["Tình trạng", product.status],
                ["Loại", product.type],
                ["Diện tích", product.area || "—"],
                ["Khu vực", product.location],
                ["Hướng", "Đông Nam"],
                ["Số phòng ngủ", "2"],
                ["Số WC", "2"],
                ["Pháp lý", "Sổ hồng riêng"],
                ["Bàn giao", "Hoàn thiện cao cấp"],
                ["Sở hữu", "Lâu dài"],
              ].map(([k, v], i) => (
                <div key={k} className={`flex px-3 py-2.5 ${i < 8 ? 'border-b border-border' : ''} ${i % 2 === 0 ? 'border-r border-border' : ''} ${i % 4 === 0 || i % 4 === 3 ? 'bg-bg' : 'bg-surface'}`}>
                  <span className="font-sans text-[12px] text-text-2 w-[110px]">{k}</span>
                  <span className="font-sans text-[12px] text-text-main font-medium">{v}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-3.5 sticky top-20">
          <section className="bg-surface border border-border rounded-lg p-4.5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Form liên hệ nhanh</h2>
            <input placeholder="Họ tên" className="w-full h-9 px-2.5 border border-border rounded-[5px] font-sans text-[13px] text-text-main outline-none mb-2 focus:border-accent" />
            <input placeholder="Số điện thoại" className="w-full h-9 px-2.5 border border-border rounded-[5px] font-sans text-[13px] text-text-main outline-none mb-2 focus:border-accent" />
            <textarea placeholder="Lời nhắn cho agent" defaultValue="Tôi quan tâm đến sản phẩm này, vui lòng liên hệ tư vấn." className="w-full min-h-[64px] p-2.5 border border-border rounded-[5px] font-sans text-[13px] text-text-main outline-none resize-y mb-2 focus:border-accent" />
            <button className="w-full h-[38px] bg-accent text-surface rounded-[5px] font-sans text-[13px] font-semibold">Gửi yêu cầu</button>
            <div className="mt-2 font-sans text-[11px] text-text-3 text-center">Thodia sẽ chuyển lead tới agent · {product.leads} người đã liên hệ</div>
          </section>

          <section className="bg-surface border border-border rounded-lg p-4.5">
            <h2 className="font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px] mb-3">Trust signal</h2>
            <div className="flex flex-col gap-2">
              {[
                "Sản phẩm đã verify pháp lý bởi agent",
                "Agent KYC + license hành nghề",
                "Brand verified merchant",
                "Giá niêm yết công khai, không phụ phí ẩn",
                "Hỗ trợ pháp lý miễn phí qua Thodia",
              ].map(t => (
                <div key={t} className="flex gap-2 font-sans text-[12px] text-text-main">
                  <span className="text-success shrink-0"><Check size={14} /></span>
                  {t}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
