import React from "react";
import { Search, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";

interface TopNavProps {
  className?: string;
}

export function TopNav({ className }: TopNavProps) {
  return (
    <header
      className={cn(
        "h-14 border-b border-border bg-surface flex items-center px-7 gap-6 shrink-0",
        className
      )}
    >
      <div className="flex items-center gap-2 font-sans font-bold text-[17px] text-text-main tracking-tight">
        <span className="flex w-5.5 h-5.5 rounded bg-text-main text-surface items-center justify-center font-mono font-bold text-[13px] leading-none">
          T
        </span>
        thodia
        <span className="font-mono font-medium text-[10px] text-text-3 ml-0.5 tracking-normal">
          /registry
        </span>
      </div>

      <nav className="flex items-center gap-1 ml-2">
        {/* Mock navigation items */}
        {["Tra cứu", "Merchant", "Hồ sơ tôi"].map((lbl, i) => (
          <button
            key={lbl}
            className={cn(
              "px-3 py-1.5 rounded-md font-sans text-[13px] transition-colors",
              i === 0
                ? "bg-bg text-text-main font-semibold"
                : "bg-transparent text-text-2 font-medium hover:bg-bg hover:text-text-main"
            )}
          >
            {lbl}
          </button>
        ))}
      </nav>

      <div className="flex-1 relative max-w-[480px]">
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-text-3"
        />
        <input
          placeholder="Tìm agent, location, brand hoặc danh mục..."
          className="w-full h-8.5 pl-8 pr-3 bg-bg border border-border rounded-md font-sans text-[13px] text-text-main outline-none focus:border-accent focus:ring-1 focus:ring-accent"
        />
        <span className="absolute right-2 top-1/2 -translate-y-1/2 font-mono text-[10px] text-text-3 bg-surface border border-border px-1.5 py-px rounded-[3px]">
          ⌘K
        </span>
      </div>

      <div className="flex-1" />

      <div className="flex items-center gap-3">
        <button className="px-3 py-1.5 border border-border bg-surface text-text-2 font-sans text-xs font-medium rounded-md hover:bg-bg">
          Đăng ký merchant
        </button>
        <button className="px-3 py-1.5 border border-border bg-surface text-text-2 font-sans text-xs font-medium rounded-md hover:bg-bg">
          Đăng ký agent
        </button>
        <button className="px-2 py-1.5 text-text-2 font-sans text-xs font-medium hover:bg-bg rounded-md">
          Blog
        </button>
        
        <button className="relative flex items-center justify-center w-9 h-9 border border-border bg-surface rounded-md hover:bg-bg">
          <ShoppingCart size={14} className="text-text-main" />
        </button>

        <div className="flex items-center gap-2 ml-1">
          <span className="font-sans text-[13px] text-text-main font-medium">Quân</span>
          <div className="w-7 h-7 rounded-full bg-accent text-surface flex items-center justify-center font-sans text-[11px] font-semibold">
            Q
          </div>
        </div>
      </div>
    </header>
  );
}
