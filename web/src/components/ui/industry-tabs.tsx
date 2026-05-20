"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Star, ArrowRight } from "lucide-react";
import { PROJECTS, INSURANCE_PLANS, MENU_ITEMS } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/ui/star-rating";

// Utility formatting
const fmtNum = (n: number) => new Intl.NumberFormat("vi-VN").format(n);

interface CardProps {
  title: string;
  children: React.ReactNode;
}

function Card({ title, children }: CardProps) {
  return (
    <div className="bg-surface border border-border rounded-lg p-5">
      <div className="font-sans text-[13px] font-semibold text-text-main mb-3.5 tracking-[-0.1px]">{title}</div>
      {children}
    </div>
  );
}

// ─── BĐS: Projects tab (cho Brand hub Vinhomes-style) ─────────────
interface ProjectsTabProps {
  brandId: string;
}

export function AIndustryProjectsTab({ brandId }: ProjectsTabProps) {
  // Vinhomes brand ID might be "vinhomes"
  const projects = PROJECTS.filter((p) => p.brandId === brandId);

  return (
    <Card title={`${projects.length} dự án đang phân phối`}>
      <div className="font-sans text-[12px] text-text-2 mb-3.5 leading-relaxed">
        Mỗi project là 1 cụm sản phẩm lớn — có lifecycle riêng (khởi công → bàn giao), có agents cross-merchant, có schema RealEstateListing riêng.
      </div>
      <div className="flex flex-col gap-3">
        {projects.map((p) => (
          <Link
            key={p.id}
            href={`/project/${p.id}`}
            className="flex gap-3.5 p-3.5 border border-border rounded-lg hover:border-border-strong hover:shadow-sm transition-all decoration-transparent"
          >
            <div className="w-[100px] h-[80px] rounded bg-cover shrink-0 relative" style={{ backgroundImage: p.cover }}>
              <div className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black/55 text-surface font-mono text-[9px] rounded font-semibold">
                {p.progress}%
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex gap-1.5 items-center mb-1 flex-wrap">
                <span className="font-sans font-bold text-[15px] text-text-main truncate">{p.name}</span>
                <Badge kind="license">{p.status}</Badge>
              </div>
              <div className="font-sans text-[12px] text-text-2 mb-1.5 truncate">
                {p.type} · {p.cityArea} · {p.landArea}
              </div>
              <div className="flex gap-3 font-sans text-[11px] text-text-2 flex-wrap items-center">
                <span>{fmtNum(p.totalUnits)} căn</span>
                <span className="text-text-3">·</span>
                <span>
                  Đã bán <span className="text-success font-semibold">{Math.round((p.soldUnits / p.totalUnits) * 100)}%</span>
                </span>
                <span className="text-text-3">·</span>
                <span>
                  Bàn giao <span className="text-text-main font-medium">{p.handoverTo}</span>
                </span>
                <span className="text-text-3">·</span>
                <span className="ml-auto font-mono text-text-3">{p.agents} agents</span>
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="font-mono text-[16px] font-bold text-accent">
                {p.priceRange.min < 1000 ? p.priceRange.min + "tr" : (p.priceRange.min / 1000).toFixed(1) + " tỷ"}+
              </div>
              <div className="font-sans text-[10px] text-text-3 mt-0.5">Giá khởi điểm</div>
            </div>
          </Link>
        ))}
      </div>
    </Card>
  );
}

// ─── F&B: Menu tab (cho Location profile của nhà hàng) ────────────
interface MenuTabProps {
  locationId: string;
}

export function AIndustryMenuTab({ locationId }: MenuTabProps) {
  // We can filter menu items by locationId. If none matches, fall back to hardcoded.
  // In thodia-data-v2, it targets "huongviet-hk"
  const items = MENU_ITEMS.filter((m) => m.locationId === locationId || m.locationId === "huongviet-hk");
  const categories = [...new Set(items.map((i) => i.category))];
  const [activeCat, setActiveCat] = useState(categories[0] || "Phở");
  const displayItems = items.filter((i) => i.category === activeCat);

  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => setBookingSuccess(false), 5000);
  };

  return (
    <div className="flex flex-col gap-4">
      <Card title={`Menu món ăn · ${items.length} món`}>
        <div className="flex gap-1.5 mb-3.5 overflow-x-auto scrollbar-none pb-1">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCat(c)}
              className={`flex-shrink-0 px-3.5 py-1.5 rounded-full border text-[12px] font-semibold transition-colors cursor-pointer ${
                activeCat === c
                  ? "bg-text-main border-text-main text-surface"
                  : "bg-surface border-border text-text-main hover:bg-bg"
              }`}
            >
              {c}{" "}
              <span className={`font-mono text-[10px] ml-0.5 ${activeCat === c ? "opacity-80" : "text-text-3"}`}>
                {items.filter((i) => i.category === c).length}
              </span>
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {displayItems.map((item) => (
            <div key={item.id} className="flex gap-3 p-3 border border-border rounded-lg bg-surface items-center">
              <div
                className="w-16 h-16 rounded bg-cover shrink-0"
                style={{ backgroundImage: item.image }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex gap-1 items-center mb-1 flex-wrap">
                  <span className="font-sans text-[13px] font-semibold text-text-main truncate">{item.name}</span>
                  {item.popular && <Badge kind="top">Phổ biến</Badge>}
                </div>
                <div className="font-mono text-[14px] font-bold text-text-main">{item.price}.000 ₫</div>
              </div>
              <button className="w-7 h-7 rounded-full border border-border-strong bg-surface text-text-main font-sans text-[14px] font-bold flex items-center justify-center hover:bg-bg cursor-pointer">
                +
              </button>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Đặt bàn trực tuyến">
        <form onSubmit={handleBooking} className="flex flex-col gap-3">
          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <div className="font-sans text-[11px] font-semibold text-text-main mb-1.5">Số khách</div>
              <select className="w-full h-9 px-2.5 border border-border rounded-md font-sans text-[13px] text-text-main bg-surface outline-none">
                <option>2 người</option>
                <option>4 người</option>
                <option>6 người</option>
                <option>8+ người</option>
              </select>
            </div>
            <div>
              <div className="font-sans text-[11px] font-semibold text-text-main mb-1.5">Ngày</div>
              <input
                type="date"
                defaultValue="2026-05-21"
                className="w-full h-9 px-2.5 border border-border rounded-md font-sans text-[13px] text-text-main bg-surface outline-none"
              />
            </div>
            <div>
              <div className="font-sans text-[11px] font-semibold text-text-main mb-1.5">Giờ</div>
              <select className="w-full h-9 px-2.5 border border-border rounded-md font-sans text-[13px] text-text-main bg-surface outline-none">
                <option>11:30</option>
                <option>12:00</option>
                <option>12:30</option>
                <option>18:30</option>
                <option>19:00</option>
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <input
              placeholder="Số điện thoại nhận SMS xác nhận"
              required
              className="flex-1 h-9 px-2.5 border border-border rounded-md font-sans text-[13px] text-text-main bg-surface outline-none focus:border-accent"
            />
            <button
              type="submit"
              className="px-4.5 h-9 bg-accent text-surface font-sans text-[13px] font-semibold rounded-md hover:opacity-90 cursor-pointer"
            >
              Đặt bàn
            </button>
          </div>
          {bookingSuccess && (
            <div className="p-2.5 bg-success-soft border border-success/30 rounded text-success text-[12px] font-sans">
              ✓ Đã ghi nhận thông tin! Nhà hàng sẽ confirm qua SMS trong 15 phút.
            </div>
          )}
        </form>
      </Card>
    </div>
  );
}

// ─── Bảo hiểm: Plans comparison tab ───────────────────────────────
interface PlansTabProps {
  brandId: string;
}

export function AIndustryPlansTab({ brandId }: PlansTabProps) {
  // Target brandId e.g. "baoan"
  const plans = INSURANCE_PLANS.filter((p) => p.brand === brandId || p.brand === "baoan");
  const categories = [...new Set(plans.map((p) => p.category))];
  const [cat, setCat] = useState(categories[0] || "Bảo hiểm nhân thọ");
  const displayPlans = plans.filter((p) => p.category === cat);

  return (
    <div className="flex flex-col gap-4">
      <Card title={`${plans.length} gói sản phẩm bảo hiểm`}>
        <div className="flex gap-1.5 mb-4">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3 py-1.5 rounded text-[12px] font-semibold border cursor-pointer transition-colors ${
                cat === c
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-border bg-surface text-text-main hover:bg-bg"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Comparison table */}
        <div className="grid border border-border rounded-lg overflow-hidden" style={{ gridTemplateColumns: `200px repeat(${displayPlans.length}, 1fr)` }}>
          {/* Header row */}
          <div className="p-3.5 bg-[#FAFAF9] border-r border-border flex items-center">
            <div className="font-mono text-[10px] text-text-3 font-semibold tracking-wider">SO SÁNH</div>
          </div>
          {displayPlans.map((p) => (
            <div
              key={p.id}
              className={`p-3.5 border-r border-border last:border-r-0 flex flex-col justify-end relative ${
                p.popular ? "bg-accent-soft" : "bg-[#FAFAF9]"
              }`}
            >
              {p.popular && (
                <div className="absolute top-0 left-0 right-0 bg-accent text-surface font-mono text-[9px] font-bold tracking-wider py-0.5 text-center">
                  ★ PHỔ BIẾN NHẤT
                </div>
              )}
              <div className={`font-sans text-[13px] font-bold text-text-main ${p.popular ? "mt-4" : ""}`}>
                {p.name.includes("—") ? p.name.split("—")[1].trim() : p.name}
              </div>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="font-sans text-[24px] font-bold text-text-main tracking-tight">{p.monthlyPrice}M</span>
                <span className="font-sans text-[11px] text-text-2">/ tháng</span>
              </div>
              <div className="font-sans text-[11px] text-text-3 mt-0.5">{p.term}</div>
            </div>
          ))}

          {/* Feature rows */}
          {[
            ["Quyền lợi bảo vệ tử vong", "deathBenefit"],
            ["Bảo hiểm sức khỏe", "health"],
            ["Bảo hiểm tai nạn", "accident"],
            ["Bệnh hiểm nghèo", "critical"],
            ["Chi phí nằm viện/ngày", "hospital"],
            ["Tích lũy đầu tư", "savings"],
          ].map(([label, key], i) => (
            <React.Fragment key={key}>
              <div
                className={`p-3 border-t border-r border-border font-sans text-[12px] text-text-2 flex items-center ${
                  i % 2 === 0 ? "bg-[#FAFAF9]" : "bg-surface"
                }`}
              >
                {label}
              </div>
              {displayPlans.map((p) => {
                const v = p.features[key];
                const isBool = typeof v === "boolean";
                const display = isBool ? (
                  v ? (
                    <span className="text-success inline-flex justify-center">
                      <Check size={14} strokeWidth={3} />
                    </span>
                  ) : (
                    <span className="text-text-3">—</span>
                  )
                ) : v ? (
                  `${v}tr`
                ) : (
                  "—"
                );
                return (
                  <div
                    key={p.id}
                    className={`p-3 border-t border-r border-border last:border-r-0 font-sans text-[12px] text-text-main font-semibold text-center flex items-center justify-center ${
                      i % 2 === 0 ? "bg-[#FAFAF9]" : "bg-surface"
                    }`}
                  >
                    {display}
                  </div>
                );
              })}
            </React.Fragment>
          ))}

          {/* CTA row */}
          <div className="p-3.5 border-t border-r border-border bg-surface" />
          {displayPlans.map((p) => (
            <div key={p.id} className="p-3.5 border-t border-r border-border last:border-r-0 bg-surface">
              <button
                className={`w-full py-1.5 rounded text-[12px] font-semibold border transition-all cursor-pointer ${
                  p.popular
                    ? "bg-accent border-accent text-surface hover:opacity-90"
                    : "bg-surface border-border-strong text-text-main hover:bg-bg"
                }`}
              >
                Chọn gói này
              </button>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Tính phí bảo hiểm tương đối">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {[
            ["Tuổi", "32"],
            ["Giới tính", "Nam"],
            ["Nghề nghiệp", "Văn phòng"],
            ["Số người được bảo vệ", "1"],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="font-sans text-[11px] text-text-3 mb-1">{k}</div>
              <input
                defaultValue={v}
                className="w-full h-8.5 px-2 border border-border rounded font-sans text-[12px] text-text-main bg-surface outline-none"
              />
            </div>
          ))}
        </div>
        <button className="mt-3.5 px-4.5 py-2 bg-accent text-surface font-sans text-[12px] font-semibold rounded-md hover:opacity-90 cursor-pointer">
          Tính phí với tôi →
        </button>
      </Card>
    </div>
  );
}

// ─── Tài chính: Portfolio & Performance ──────────────────────────
interface PortfolioTabProps {
  brandId: string;
}

export function AIndustryPortfolioTab({ brandId }: PortfolioTabProps) {
  const funds = [
    { id: "f1", name: "An Phú Tăng Trưởng", category: "Quỹ mở cổ phiếu", aum: 1840, ytd: 18.4, oneYear: 24.2, threeYear: 14.8, risk: "Cao" },
    { id: "f2", name: "An Phú Cân Bằng", category: "Quỹ mở hỗn hợp", aum: 924, ytd: 11.2, oneYear: 15.8, threeYear: 10.4, risk: "Trung bình" },
    { id: "f3", name: "An Phú Trái Phiếu", category: "Quỹ trái phiếu", aum: 1240, ytd: 7.8, oneYear: 9.4, threeYear: 8.2, risk: "Thấp" },
    { id: "f4", name: "An Phú Hưu Trí", category: "Quỹ hưu trí", aum: 480, ytd: 9.2, oneYear: 12.4, threeYear: 11.8, risk: "Thấp" },
  ];

  const totalAum = funds.reduce((sum, f) => sum + f.aum, 0);

  return (
    <div className="flex flex-col gap-4">
      <Card title={`${funds.length} quỹ đầu tư · ₫${fmtNum(totalAum)}B AUM`}>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-border text-left">
                {["QUỸ", "LOẠI", "AUM", "YTD", "1 NĂM", "3 NĂM", "RỦI RO", ""].map((h) => (
                  <th key={h} className="py-2.5 px-2 font-mono text-[10px] font-semibold text-text-3 tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {funds.map((f) => (
                <tr key={f.id} className="border-b border-border hover:bg-bg/25 transition-colors">
                  <td className="py-3.5 px-2 font-sans text-[13px] font-semibold text-text-main">{f.name}</td>
                  <td className="py-3.5 px-2 font-sans text-[11px] text-text-2">{f.category}</td>
                  <td className="py-3.5 px-2 font-mono text-[12px] text-text-main">₫{fmtNum(f.aum)}B</td>
                  <td className="py-3.5 px-2 font-mono text-[13px] font-bold text-success">+{f.ytd}%</td>
                  <td className="py-3.5 px-2 font-mono text-[12px] text-success font-semibold">+{f.oneYear}%</td>
                  <td className="py-3.5 px-2 font-mono text-[12px] text-success font-semibold">+{f.threeYear}%</td>
                  <td className="py-3.5 px-2">
                    <Badge kind={f.risk === "Cao" ? "top" : f.risk === "Thấp" ? "verified" : "kyc"}>
                      {f.risk}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-2">
                    <button className="px-2.5 py-1 bg-accent text-surface font-sans text-[11px] font-semibold rounded hover:opacity-90 cursor-pointer">
                      Đầu tư
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="Hiệu suất · 12 tháng gần nhất (Lợi nhuận lũy kế)">
        <div className="flex flex-col gap-4">
          {funds.slice(0, 2).map((f, idx) => (
            <div key={f.id}>
              <div className="flex justify-between mb-2 items-baseline">
                <span className="font-sans text-[12px] font-semibold text-text-main">{f.name}</span>
                <span className="font-mono text-[12px] font-bold text-success">+{f.oneYear}%</span>
              </div>
              {/* Sparkline · 12 monthly bars simulating positive performance curve */}
              <div className="flex gap-1 h-[50px] items-end">
                {Array.from({ length: 12 }).map((_, i) => {
                  const seed = (idx * 11 + i * 7) % 13;
                  const h = 18 + seed * 2 + i * 1.8;
                  return (
                    <div
                      key={i}
                      className="flex-1 rounded-sm opacity-60 hover:opacity-100 transition-opacity"
                      style={{
                        height: `${h}px`,
                        backgroundColor: idx === 0 ? "#1E40AF" : "#15803D",
                      }}
                    />
                  );
                })}
              </div>
              <div className="flex justify-between mt-1.5 font-mono text-[9px] text-text-3">
                <span>T6/25</span>
                <span>T9/25</span>
                <span>T12/25</span>
                <span>T3/26</span>
                <span>T5/26</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Tính toán lợi nhuận đầu tư thử nghiệm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <div className="font-sans text-[12px] font-semibold text-text-main mb-1.5">Số tiền đầu tư</div>
            <input
              defaultValue="100"
              className="w-full h-9 px-2.5 border border-border rounded-md font-mono text-[13px] text-text-main bg-surface outline-none"
            />
            <div className="font-mono text-[10px] text-text-3 mt-1">triệu VND</div>
          </div>
          <div>
            <div className="font-sans text-[12px] font-semibold text-text-main mb-1.5">Thời gian</div>
            <select className="w-full h-9 px-2.5 border border-border rounded-md font-sans text-[13px] text-text-main bg-surface outline-none">
              <option>1 năm</option>
              <option>3 năm</option>
              <option>5 năm</option>
              <option>10 năm</option>
            </select>
          </div>
          <div>
            <div className="font-sans text-[12px] font-semibold text-text-main mb-1.5">Lợi nhuận dự kiến (quá khứ)</div>
            <div className="h-9 px-3.5 border border-[#BBF7D0] bg-success-soft rounded-md flex items-center justify-between">
              <span className="font-mono text-[15px] font-bold text-success">₫24.2tr</span>
              <span className="font-mono text-[11px] text-success font-medium">+24.2%</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ─── Spa/Beauty: Service menu (cho Location) ─────────────────────
interface ServiceTabProps {
  locationId: string;
}

export function AIndustryServiceTab({ locationId }: ServiceTabProps) {
  const services = [
    { id: "s1", category: "Mặt", name: "Chăm sóc da chuyên sâu", duration: 75, price: 480 },
    { id: "s2", category: "Mặt", name: "HydraFacial premium", duration: 60, price: 1200, popular: true },
    { id: "s3", category: "Mặt", name: "Trị mụn công nghệ cao", duration: 90, price: 880 },
    { id: "s4", category: "Body", name: "Massage Thái cổ truyền", duration: 90, price: 680, popular: true },
    { id: "s5", category: "Body", name: "Tắm trắng cao cấp", duration: 120, price: 1480 },
    { id: "s6", category: "Body", name: "Hot stone therapy", duration: 75, price: 980 },
    { id: "s7", category: "Tóc", name: "Cắt + Tạo kiểu (Senior)", duration: 60, price: 350 },
    { id: "s8", category: "Tóc", name: "Nhuộm + Highlight", duration: 180, price: 1880 },
    { id: "s9", category: "Nail", name: "Manicure cơ bản", duration: 45, price: 280 },
    { id: "s10", category: "Nail", name: "Gel + Nail art", duration: 90, price: 580 },
  ];

  const categories = [...new Set(services.map((s) => s.category))];
  const [cat, setCat] = useState(categories[0] || "Mặt");
  const displayServices = services.filter((s) => s.category === cat);

  return (
    <div className="flex flex-col gap-4">
      <Card title={`Bảng dịch vụ liệu trình · ${services.length} dịch vụ`}>
        <div className="flex gap-1.5 mb-3.5 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`flex-shrink-0 px-3.5 py-1.5 rounded-full border text-[12px] font-semibold transition-colors cursor-pointer ${
                cat === c
                  ? "bg-text-main border-text-main text-surface"
                  : "bg-surface border-border text-text-main hover:bg-bg"
              }`}
            >
              {c}{" "}
              <span className={`font-mono text-[10px] ml-0.5 ${cat === c ? "opacity-80" : "text-text-3"}`}>
                {services.filter((s) => s.category === c).length}
              </span>
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-2.5">
          {displayServices.map((s) => (
            <div key={s.id} className="flex gap-3.5 p-3.5 border border-border rounded-lg items-center bg-surface">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#f5d4d4] to-[#e7c7d6] shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex gap-1.5 items-center mb-1 flex-wrap">
                  <span className="font-sans text-[14px] font-semibold text-text-main truncate">{s.name}</span>
                  {s.popular && <Badge kind="top">Hot</Badge>}
                </div>
                <div className="font-sans text-[12px] text-text-2">⏱ {s.duration} phút · Kèm tư vấn miễn phí</div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-mono text-[16px] font-bold text-text-main">{s.price}k</div>
                <button className="mt-1.5 px-3 py-1 bg-accent text-surface font-sans text-[11px] font-semibold rounded hover:opacity-90 cursor-pointer">
                  Đặt lịch
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Gói Combo liệu trình dài hạn">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {[
            ["Combo 5 buổi · HydraFacial", 5400, 18, "Tiết kiệm ₫1.2tr"],
            ["Trọn gói 10 lần massage", 5800, 14, "Tặng đá nóng + xông hơi"],
            ["VIP membership · 3 tháng", 8800, 25, "Không giới hạn dịch vụ tóc/nail"],
          ].map(([name, price, discount, bonus]) => (
            <div key={name as string} className="p-3.5 border border-accent/25 bg-accent-soft rounded-lg flex flex-col justify-between">
              <div>
                <div className="font-sans text-[13px] font-bold text-text-main">{name as string}</div>
                <div className="font-sans text-[11px] text-text-2 mt-1">{bonus as string}</div>
              </div>
              <div className="flex items-baseline gap-2 mt-4.5">
                <span className="font-mono text-[20px] font-bold text-accent">{price as number}k</span>
                <span className="font-mono text-[11px] text-success font-semibold">-{discount as number}%</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─── Giáo dục: Course catalog ────────────────────────────────────
interface CoursesTabProps {
  brandId: string;
}

export function AIndustryCoursesTab({ brandId }: CoursesTabProps) {
  const courses = [
    { id: "c1", level: "Beginner", category: "IELTS", name: "IELTS Foundation · 4.0 → 5.5", duration: "12 tuần", sessions: 36, price: 4800, instructor: "Trần Hà · 8 năm KN", students: 124, rating: 4.9 },
    { id: "c2", level: "Intermediate", category: "IELTS", name: "IELTS 5.5 → 7.0", duration: "16 tuần", sessions: 48, price: 6800, instructor: "Lê Minh · ex-IDP", students: 218, rating: 4.8, popular: true },
    { id: "c3", level: "Advanced", category: "IELTS", name: "IELTS 7.0+ Boost", duration: "8 tuần", sessions: 24, price: 5800, instructor: "Mai Tâm · 9.0 overall", students: 62, rating: 4.9 },
    { id: "c4", level: "Beginner", category: "Tiếng Trung", name: "HSK 1-2 Khởi đầu", duration: "10 tuần", sessions: 30, price: 3800, instructor: "Wang Li · Bản xứ", students: 84, rating: 4.7 },
    { id: "c5", level: "Children", category: "Tiếng Anh", name: "Kids Conversation 6-10t", duration: "12 tuần", sessions: 24, price: 3200, instructor: "Sarah · Anh Quốc", students: 140, rating: 4.8 },
  ];

  return (
    <Card title={`${courses.length} khóa học đang mở`}>
      <div className="flex flex-col gap-3">
        {courses.map((c) => (
          <div key={c.id} className="flex gap-4.5 p-4 border border-border rounded-lg bg-surface">
            <div className="w-20 h-20 rounded bg-gradient-to-br from-[#1E40AF] to-[#5B21B6] text-surface flex flex-col items-center justify-center shrink-0">
              <span className="font-mono text-[9px] font-semibold tracking-wider opacity-85">{c.category}</span>
              <span className="font-sans text-[15px] font-extrabold mt-1">{c.level.charAt(0)}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex gap-1.5 items-center mb-1 flex-wrap">
                <span className="font-sans text-[14px] font-bold text-text-main truncate">{c.name}</span>
                {c.popular && <Badge kind="top">Bestseller</Badge>}
                <Badge kind="neutral">{c.level}</Badge>
              </div>
              <div className="font-sans text-[12px] text-text-2 mb-1.5">👤 Giảng viên: {c.instructor}</div>
              <div className="flex gap-3.5 font-sans text-[11px] text-text-2 flex-wrap items-center">
                <span>⏱ {c.duration} · {c.sessions} buổi</span>
                <span className="text-text-3">·</span>
                <span>👥 {c.students} học viên</span>
                <span className="text-text-3">·</span>
                <span className="inline-flex gap-1 items-center">
                  <Star size={10} className="fill-[#F59E0B] stroke-[#F59E0B]" />
                  <span className="font-semibold text-text-main">{c.rating}</span>
                </span>
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="font-mono text-[18px] font-bold text-text-main">{fmtNum(c.price)}k</div>
              <div className="font-sans text-[10px] text-text-3 mt-0.5">≈ ₫{Math.round(c.price / c.sessions)}k/buổi</div>
              <button className="mt-2.5 px-3 py-1.5 bg-accent text-surface font-sans text-[11px] font-semibold rounded hover:opacity-90 cursor-pointer">
                Học thử miễn phí
              </button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

// ─── Xe cộ: Vehicles fleet/showroom catalog ────────────────────────
interface VehiclesTabProps {
  brandId: string;
}

export function AIndustryVehiclesTab({ brandId }: VehiclesTabProps) {
  const vehicles = [
    { id: "v1", name: "VinFast VF9 Plus", type: "SUV Điện Cỡ Lớn", engine: "Động cơ Điện kép (Dual Motor)", power: "402 mã lực", range: "438 km (WLTP)", price: "₫1.87 tỷ", tag: "Còn hàng", spec: "Pin 92 kWh, Ghế cơ trưởng massage" },
    { id: "v2", name: "Tesla Model Y Standard 2024", type: "Crossover Điện", engine: "Động cơ Điện đơn RWD", power: "295 mã lực", range: "455 km (WLTP)", price: "₫2.1 tỷ", tag: "Bestseller", spec: "Autopilot bản quyền, Mái kính toàn cảnh" },
    { id: "v3", name: "Hyundai SantaFe 2.0T HTRAC", type: "SUV 7 Chỗ Đa Dụng", engine: "Turbo 2.0L Xăng", power: "281 mã lực", range: "Xăng tiêu hao ~8.2L/100km", price: "₫1.37 tỷ", tag: "Đang về", spec: "Hệ dẫn động HTRAC 4WD, SmartSense" },
    { id: "v4", name: "Mercedes-Benz C300 AMG", type: "Sedan Hạng Sang", engine: "2.0L Mild-Hybrid", power: "258 mã lực", range: "Xăng tiêu hao ~6.5L/100km", price: "₫2.19 tỷ", tag: "Còn hàng", spec: "Bodykit AMG thể thao, MBUX thế hệ mới" }
  ];

  return (
    <Card title="Showroom & Bảng thông số xe lái thử">
      <div className="flex flex-col gap-3.5">
        {vehicles.map((v) => (
          <div key={v.id} className="p-4 border border-border rounded-lg bg-surface flex flex-col md:flex-row gap-4.5 items-start md:items-center hover:border-border-strong hover:shadow-sm transition-all">
            <div className="w-12 h-12 rounded-lg bg-bg border border-border flex items-center justify-center font-sans font-bold text-text-main text-[22px] shrink-0">
              🚗
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex gap-2 items-center mb-1 flex-wrap">
                <span className="font-sans text-[14.5px] font-bold text-text-main truncate">{v.name}</span>
                <Badge kind={v.tag === "Còn hàng" || v.tag === "Bestseller" ? "verified" : "neutral"}>
                  {v.tag}
                </Badge>
              </div>
              <div className="font-sans text-[12px] text-text-2 mb-1">{v.type} — <span className="font-medium text-accent">{v.engine}</span></div>
              <div className="font-sans text-[11.5px] text-text-3 mb-1.5">{v.spec}</div>
              <div className="flex gap-3.5 font-sans text-[11px] text-text-2 flex-wrap">
                <span>⚡ Công suất: {v.power}</span>
                <span className="text-text-3">·</span>
                <span>🛣️ Tầm vận hành: {v.range}</span>
              </div>
            </div>
            <div className="text-left md:text-right shrink-0 w-full md:w-auto border-t md:border-t-0 border-border pt-3.5 md:pt-0 flex md:flex-col justify-between md:justify-center items-center md:items-end">
              <div>
                <div className="font-mono text-[17px] font-bold text-text-main">{v.price}</div>
                <div className="font-sans text-[10px] text-text-3 mt-0.5">Giá niêm yết VAT</div>
              </div>
              <Link href="/cart" className="mt-0 md:mt-2.5 px-3.5 py-1.5 bg-accent text-surface font-sans text-[11.5px] font-semibold rounded hover:opacity-90 cursor-pointer decoration-transparent">
                Đăng ký lái thử
              </Link>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
