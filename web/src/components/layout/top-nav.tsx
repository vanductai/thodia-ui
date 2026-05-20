"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";

interface TopNavProps {
  className?: string;
}

export function TopNav({ className }: TopNavProps) {
  const pathname = usePathname();

  const navItems = [
    { label: "Tra cứu", href: "/" },
    { label: "Merchant", href: "/w/overview" },
    { label: "Hồ sơ tôi", href: "/onboarding" },
  ];

  const isItemActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname?.startsWith(href);
  };

  return (
    <header
      className={cn(
        "h-14 border-b border-border bg-surface shrink-0 z-50 w-full flex items-center justify-center",
        className
      )}
    >
      <div className="max-w-[1130px] w-full mx-auto px-7 flex items-center gap-6 h-full">
        <Link href="/" className="flex items-center gap-2 font-sans font-bold text-[17px] text-text-main tracking-tight hover:opacity-85 transition-opacity decoration-transparent shrink-0">
          <span className="flex w-5.5 h-5.5 rounded bg-text-main text-surface items-center justify-center font-mono font-bold text-[13px] leading-none">
            T
          </span>
          thodia
          <span className="font-mono font-medium text-[10px] text-text-3 ml-0.5 tracking-normal">
            /registry
          </span>
        </Link>

        <nav className="flex items-center gap-1 ml-2 shrink-0">
          {navItems.map((item) => {
            const isActive = isItemActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-1.5 rounded-md font-sans text-[13px] transition-colors decoration-transparent",
                  isActive
                    ? "bg-bg text-text-main font-semibold"
                    : "bg-transparent text-text-2 font-medium hover:bg-bg hover:text-text-main"
                )}
              >
                {item.label}
              </Link>
            );
          })}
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

        <div className="flex items-center gap-3 shrink-0">
          <Link href="/auth" className="px-3 py-1.5 border border-border bg-surface text-text-2 font-sans text-xs font-medium rounded-md hover:bg-bg hover:text-text-main transition-colors decoration-transparent">
            Đăng ký merchant
          </Link>
          <Link href="/onboarding" className="px-3 py-1.5 border border-border bg-surface text-text-2 font-sans text-xs font-medium rounded-md hover:bg-bg hover:text-text-main transition-colors decoration-transparent">
            Đăng ký agent
          </Link>
          <Link href="/blog" className="px-2 py-1.5 text-text-2 font-sans text-xs font-medium hover:bg-bg rounded-md hover:text-text-main transition-colors decoration-transparent">
            Blog
          </Link>
          
          <Link href="/cart" className="relative flex items-center justify-center w-9 h-9 border border-border bg-surface rounded-md hover:bg-bg transition-colors">
            <ShoppingCart size={14} className="text-text-main" />
          </Link>

          <Link href="/onboarding" className="flex items-center gap-2 ml-1 hover:opacity-85 transition-opacity decoration-transparent">
            <span className="font-sans text-[13px] text-text-main font-medium">Quân</span>
            <div className="w-7 h-7 rounded-full bg-accent text-surface flex items-center justify-center font-sans text-[11px] font-semibold">
              Q
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
