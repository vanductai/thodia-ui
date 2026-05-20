"use client";

import React, { Suspense } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { CATEGORIES, CITIES, BRANDS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Layers, Building2, ShieldCheck, Utensils, Wallet, GraduationCap, Sparkles, Car } from "lucide-react";

const CAT_ICONS: Record<string, React.ComponentType<any>> = {
  all: Layers,
  bds: Building2,
  baohiem: ShieldCheck,
  fnb: Utensils,
  taichinh: Wallet,
  education: GraduationCap,
  beauty: Sparkles,
  xeco: Car,
};

function FilterSidebarContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read current parameters from URL
  const activeCat = searchParams.get("cat") || "all";
  const activeCity = searchParams.get("city") || "Tất cả";
  const minRating = parseFloat(searchParams.get("rating") || "0");
  const verified = searchParams.get("verified") === "true";
  const brandFilter = searchParams.get("brands") ? searchParams.get("brands")!.split(",") : [];
  const showFilters = searchParams.get("show_filters") === "true";

  const updateFilters = (newParams: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      if (value === null || value === "" || value === "all" || value === "Tất cả" || value === "0") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleCatSelect = (catId: string) => {
    updateFilters({ cat: catId });
  };

  const handleCityChange = (city: string) => {
    updateFilters({ city: city });
  };

  const handleRatingSelect = (rating: number) => {
    updateFilters({ rating: rating.toString() });
  };

  const handleVerifiedChange = (checked: boolean) => {
    updateFilters({ verified: checked ? "true" : "false" });
  };

  const toggleBrand = (brandId: string) => {
    const nextBrands = brandFilter.includes(brandId)
      ? brandFilter.filter((x) => x !== brandId)
      : [...brandFilter, brandId];
    updateFilters({ brands: nextBrands.length ? nextBrands.join(",") : null });
  };

  const closeFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("show_filters");
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <>
      {/* Backdrop overlay for mobile drawer */}
      {showFilters && (
        <div
          onClick={closeFilters}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden transition-opacity duration-200"
        />
      )}

      <aside
        className={cn(
          "bg-surface px-[18px] py-4 pb-6 shrink-0 overflow-y-auto h-full border-r border-border",
          showFilters
            ? "fixed inset-y-0 left-0 z-50 w-[275px] shadow-premium block"
            : "hidden lg:block lg:w-[248px] lg:relative lg:z-0"
        )}
      >
        {/* Mobile Header */}
        {showFilters && (
          <div className="flex justify-between items-center mb-5 pb-3 border-b border-border lg:hidden">
            <span className="font-display text-[15px] font-bold text-text-main tracking-tight">
              Bộ lọc tìm kiếm
            </span>
            <button
              onClick={closeFilters}
              className="w-7 h-7 rounded-full flex items-center justify-center bg-bg hover:bg-border transition-colors cursor-pointer text-text-2 active-premium"
            >
              ✕
            </button>
          </div>
        )}

        {/* Categories */}
        <div className="font-mono text-[10px] text-text-3 font-bold tracking-[1px] mb-2.5 uppercase">
          Danh mục
        </div>
        <div className="flex flex-col gap-px mb-5.5">
          <button
            onClick={() => handleCatSelect("all")}
            className={cn(
              "flex justify-between items-center px-2.5 py-1.5 rounded-[5px] font-sans text-[13px] text-left transition-colors cursor-pointer w-full active-premium",
              activeCat === "all"
                ? "bg-accent-soft text-accent font-semibold"
                : "bg-transparent text-text-main font-medium hover:bg-bg"
            )}
          >
            <span className="flex items-center gap-2">
              <Layers size={14} className={activeCat === "all" ? "text-accent" : "text-text-3"} />
              <span>Tất cả</span>
            </span>
          </button>
          {CATEGORIES.map((cat) => {
            const IconComponent = CAT_ICONS[cat.id];
            return (
              <button
                key={cat.id}
                onClick={() => handleCatSelect(cat.id)}
                className={cn(
                  "flex justify-between items-center px-2.5 py-1.5 rounded-[5px] font-sans text-[13px] text-left transition-colors cursor-pointer w-full active-premium",
                  activeCat === cat.id
                    ? "bg-accent-soft text-accent font-semibold"
                    : "bg-transparent text-text-main font-medium hover:bg-bg"
                )}
              >
                <span className="flex items-center gap-2">
                  {IconComponent && <IconComponent size={14} className={activeCat === cat.id ? "text-accent" : "text-text-3"} />}
                  <span>{cat.label}</span>
                </span>
                <span
                  className={cn(
                    "font-mono text-[11px]",
                    activeCat === cat.id ? "text-accent" : "text-text-3"
                  )}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* City */}
        <div className="font-mono text-[10px] text-text-3 font-bold tracking-[1px] mb-2.5 uppercase">
          Thành phố
        </div>
        <select
          value={activeCity}
          onChange={(e) => handleCityChange(e.target.value)}
          className="w-full h-8 px-2 mb-5.5 border border-border rounded-[5px] bg-surface font-sans text-[13px] text-text-main outline-none focus:border-accent focus:ring-1 focus:ring-accent cursor-pointer"
        >
          {CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Min Rating */}
        <div className="font-mono text-[10px] text-text-3 font-bold tracking-[1px] mb-2.5 uppercase">
          Đánh giá tối thiểu
        </div>
        <div className="flex gap-1 mb-5.5">
          {[0, 3, 4, 4.5].map((v) => (
            <button
              key={v}
              onClick={() => handleRatingSelect(v)}
              className={cn(
                "flex-1 h-[30px] rounded-[5px] font-mono text-[11px] font-semibold transition-colors border cursor-pointer active-premium",
                minRating === v
                  ? "bg-accent-soft text-accent border-accent"
                  : "bg-surface text-text-main border-border hover:bg-bg"
              )}
            >
              {v === 0 ? "Tất cả" : `≥ ${v}`}
            </button>
          ))}
        </div>

        {/* Verification */}
        <div className="font-mono text-[10px] text-text-3 font-bold tracking-[1px] mb-2.5 uppercase">
          Xác thực
        </div>
        <label className="flex items-center gap-2 px-1 py-1.5 cursor-pointer hover:bg-bg rounded">
          <input
            type="checkbox"
            checked={verified}
            onChange={(e) => handleVerifiedChange(e.target.checked)}
            className="accent-accent cursor-pointer"
          />
          <span className="font-sans text-[13px] text-text-main">
            Đã KYC & License
          </span>
        </label>
        <label className="flex items-center gap-2 px-1 py-1.5 cursor-pointer hover:bg-bg rounded">
          <input type="checkbox" defaultChecked className="accent-accent cursor-pointer" />
          <span className="font-sans text-[13px] text-text-main">
            Liên kết thương hiệu
          </span>
        </label>

        {/* Brands */}
        <div className="font-mono text-[10px] text-text-3 font-bold tracking-[1px] mt-5.5 mb-2.5 uppercase">
          Thương hiệu
        </div>
        <div className="flex flex-col gap-1">
          {Object.values(BRANDS).map((b) => (
            <label
              key={b.id}
              className="flex items-center gap-2 px-1 py-1 cursor-pointer hover:bg-bg rounded"
            >
              <input
                type="checkbox"
                checked={brandFilter.includes(b.id)}
                onChange={() => toggleBrand(b.id)}
                className="accent-accent shrink-0 cursor-pointer"
              />
              <span
                className="w-2.5 h-2.5 rounded-sm shrink-0"
                style={{ backgroundColor: b.color }}
              />
              <span className="font-sans text-[12px] text-text-main flex-1 truncate">
                {b.name}
              </span>
              <span className="font-mono text-[10px] text-text-3">{b.agents}</span>
            </label>
          ))}
          <label className="flex items-center gap-2 px-1 py-1 cursor-pointer hover:bg-bg rounded">
            <input
              type="checkbox"
              checked={brandFilter.includes("__none")}
              onChange={() => toggleBrand("__none")}
              className="accent-accent shrink-0 cursor-pointer"
            />
            <span className="w-2.5 h-2.5 rounded-sm border border-dashed border-text-3 shrink-0" />
            <span className="font-sans text-[12px] text-text-2 italic flex-1 truncate">
              Chưa thuộc brand
            </span>
            <span className="font-mono text-[10px] text-text-3">fr</span>
          </label>
          {brandFilter.length > 0 && (
            <button
              onClick={() => updateFilters({ brands: null })}
              className="mt-1 px-1.5 py-1 text-left bg-transparent text-accent font-sans text-[11px] font-medium rounded hover:bg-accent-soft w-fit cursor-pointer active-premium"
            >
              Xóa {brandFilter.length} lựa chọn
            </button>
          )}
        </div>

        <div className="mt-7 p-3 bg-bg border border-border rounded-md">
          <div className="font-mono text-[10px] text-text-3 font-bold tracking-[1px] mb-1.5 uppercase">
            Schema Compliance
          </div>
          <div className="font-sans text-[12px] text-text-main leading-relaxed">
            100% records tuân thủ schema{" "}
            <span className="font-mono text-accent">LocalBusiness</span> ·{" "}
            <span className="font-mono text-accent">Person</span> theo chuẩn Google Local SEO.
          </div>
        </div>
      </aside>
    </>
  );
}

export function FilterSidebar() {
  return (
    <Suspense fallback={
      <aside className="w-[248px] border-r border-border bg-surface px-[18px] py-4 shrink-0 opacity-50">
        <div className="text-[12px] text-text-3">Đang tải bộ lọc...</div>
      </aside>
    }>
      <FilterSidebarContent />
    </Suspense>
  );
}
