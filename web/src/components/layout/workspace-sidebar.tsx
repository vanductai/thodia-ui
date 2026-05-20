"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WORKSPACES } from "@/lib/mock-data";
import {
  Check,
  Search,
  User,
  MapPin,
  Tag,
  MessageSquare,
  Star,
  Bell,
  Contact,
  Lock,
  Briefcase,
  BarChart3,
  FileText,
  Inbox,
  HelpCircle,
  Megaphone,
  Users,
  Home,
  Building,
  Shield,
  HeartPulse,
  CreditCard,
  ClipboardList,
  AlertOctagon,
  BookOpen,
  Building2,
  TrendingUp,
  History,
  Settings
} from "lucide-react";
import { useWorkspace } from "@/lib/workspace-context";
import { cn } from "@/lib/utils";

const EMOJI_ICON_MAP: Record<string, React.ComponentType<any>> = {
  "🔍": Search,
  "👤": User,
  "📍": MapPin,
  "🏷": Tag,
  "💬": MessageSquare,
  "⭐": Star,
  "🔔": Bell,
  "🪪": Contact,
  "🔒": Lock,
  "💼": Briefcase,
  "📊": BarChart3,
  "🧾": FileText,
  "📥": Inbox,
  "❓": HelpCircle,
  "📢": Megaphone,
  "👥": Users,
  "🏠": Home,
  "🏗": Building,
  "🛡": Shield,
  "🩺": HeartPulse,
  "💳": CreditCard,
  "📋": ClipboardList,
  "🚨": AlertOctagon,
  "📚": BookOpen,
  "🏢": Building2,
  "📈": TrendingUp,
  "📜": History,
};

const SIDEBAR_NAV: Record<string, any[]> = {
  personal: [
    { section: "Khám phá", items: [
      { id: "search", label: "Tra cứu", icon: "🔍", href: "/" },
      { id: "saved-agents", label: "Agents đã lưu", icon: "👤", count: 2 },
      { id: "saved-locations", label: "Địa điểm đã lưu", icon: "📍", count: 5 },
      { id: "saved-brands", label: "Brands theo dõi", icon: "🏷", count: 3 },
    ]},
    { section: "Hoạt động", items: [
      { id: "history", label: "Lịch sử contact", icon: "💬", count: 7 },
      { id: "my-reviews", label: "Đánh giá của tôi", icon: "⭐", count: 3 },
      { id: "alerts", label: "Cảnh báo & gợi ý", icon: "🔔", badge: "4" },
    ]},
    { section: "Tài khoản", items: [
      { id: "profile", label: "Hồ sơ cá nhân", icon: "🪪" },
      { id: "privacy", label: "Quyền riêng tư", icon: "🔒" },
      { id: "agent-profiles", label: "Agent profiles của tôi", icon: "💼", count: 3 },
    ]},
  ],
  merchant: [
    { section: "Workspace", items: [
      { id: "overview", label: "Tổng quan", icon: "📊", href: "/w/overview" },
      { id: "orders", label: "Đơn hàng", icon: "🧾", count: 8, href: "/w/orders" },
      { id: "inbox", label: "Inbox / Leads", icon: "📥", badge: "4", href: "/w/inbox" },
    ]},
    { section: "Hồ sơ public", items: [
      { id: "reviews-mod", label: "Reviews moderation", icon: "⭐", badge: "2" },
      { id: "qa", label: "Q&A", icon: "❓", count: 1 },
      { id: "posts", label: "Posts / Updates", icon: "📢", count: 3 },
    ]},
    { section: "Mạng lưới", items: [
      { id: "agents", label: "Agents", icon: "👥", count: 6 },
      { id: "locations", label: "Locations", icon: "📍", count: 3 },
      { id: "products", label: "Sản phẩm", icon: "🏠", count: 14 },
      { id: "projects", label: "Dự án (BĐS)", icon: "🏗", count: 2 },
      { id: "brands-mgmt", label: "Brands quản lý", icon: "🏷", count: 1 },
    ]},
    { section: "Cài đặt", items: [
      { id: "members", label: "Thành viên & quyền", icon: "🛡" },
      { id: "schema-health", label: "Schema health", icon: "🩺" },
      { id: "billing", label: "Gói & thanh toán", icon: "💳" },
    ]},
  ],
  platform: [
    { section: "Vận hành Thodia", items: [
      { id: "applications", label: "Đơn đăng ký", icon: "📋", badge: "12" },
      { id: "kyc-queue", label: "KYC review", icon: "🪪", badge: "28" },
      { id: "fraud", label: "Fraud detection", icon: "🚨", badge: "7" },
    ]},
    { section: "Catalog", items: [
      { id: "platform-brands", label: "Platform brands", icon: "🏷", count: 3 },
      { id: "industry-tax", label: "Phân loại ngành", icon: "📚" },
    ]},
    { section: "Quản trị", items: [
      { id: "merchants", label: "Tất cả merchants", icon: "🏢", count: 184 },
      { id: "schema-mon", label: "Schema monitoring", icon: "🩺" },
      { id: "metrics", label: "Platform metrics", icon: "📈" },
      { id: "audit", label: "Audit log", icon: "📜" },
    ]},
  ],
};

function WorkspaceSwitcher({ workspace, onChange }: { workspace: any, onChange: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative z-50">
      <button 
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center gap-2.5 p-2 rounded-md border-none text-left cursor-pointer transition-colors active-premium ${open ? "bg-bg" : "bg-transparent hover:bg-bg"}`}
      >
        <div className="w-[26px] h-[26px] rounded-md text-white flex items-center justify-center font-sans font-bold text-[11px] shrink-0 animate-pulse" style={{ backgroundColor: workspace.color }}>
          {workspace.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-sans text-[13px] font-semibold text-text-main truncate">{workspace.name}</div>
          <div className="font-sans text-[10px] text-text-3 mt-px">
            {workspace.type === "personal" ? "Cá nhân" : workspace.type === "platform" ? "Platform" : "Merchant"} · {workspace.role}
          </div>
        </div>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={`text-text-3 transition-transform ${open ? "rotate-180" : ""}`}>
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute top-11 left-0 right-0 bg-surface border border-border-strong rounded-md p-1.5 shadow-premium z-50">
            <div className="font-mono text-[9px] text-text-3 font-semibold tracking-[1px] px-2 pt-1.5 pb-1 uppercase">WORKSPACES</div>
            {WORKSPACES.map(w => (
              <button 
                key={w.id} 
                onClick={() => { onChange(w.id); setOpen(false); }}
                className={`w-full flex items-center gap-2.5 p-2 rounded-md border-none text-left cursor-pointer transition-colors active-premium ${w.id === workspace.id ? "bg-accent-soft" : "bg-transparent hover:bg-bg"}`}
              >
                <div className="w-6 h-6 rounded-md text-white flex items-center justify-center font-sans font-bold text-[10px]" style={{ backgroundColor: w.color }}>
                  {w.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-sans text-[12px] font-semibold text-text-main">{w.name}</div>
                  <div className="font-sans text-[10px] text-text-2">{w.role} · {w.members} thành viên</div>
                </div>
                {w.id === workspace.id && <span className="text-accent"><Check size={12} /></span>}
              </button>
            ))}
            <div className="h-px bg-border mx-1 my-1.5" />
            <button className="w-full flex items-center gap-2 p-2 bg-transparent text-text-2 font-sans text-[12px] text-left border-none rounded-md cursor-pointer hover:bg-bg active-premium">
              <span className="w-[22px] h-[22px] rounded border border-dashed border-text-3 flex items-center justify-center text-text-3 text-[14px] leading-none">+</span>
              Tạo workspace mới
            </button>
            <button className="w-full px-2.5 py-1.5 mt-1 bg-transparent text-text-2 font-sans text-[12px] text-left border-none rounded-md cursor-pointer hover:bg-bg active-premium">
              Quản lý tài khoản · Đăng xuất
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export function WorkspaceSidebar() {
  const { activeWsId, setActiveWsId, workspace, sidebarOpen, setSidebarOpen } = useWorkspace();
  const pathname = usePathname();
  const nav = SIDEBAR_NAV[workspace.type] || [];

  return (
    <>
      {/* Backdrop overlay for mobile */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden transition-opacity duration-200"
        />
      )}

      <aside 
        className={cn(
          "bg-surface flex flex-col shrink-0 overflow-hidden h-screen border-r border-border",
          sidebarOpen
            ? "fixed inset-y-0 left-0 z-50 w-[240px] shadow-premium block"
            : "hidden lg:flex lg:w-[240px] lg:sticky lg:top-0 lg:z-0"
        )}
      >
        {/* Mobile Sidebar Close Button */}
        {sidebarOpen && (
          <div className="px-3 pt-3 pb-1 flex justify-between items-center border-b border-border lg:hidden">
            <span className="font-mono text-[9px] text-text-3 font-semibold tracking-[1px] uppercase">Menu</span>
            <button 
              onClick={() => setSidebarOpen(false)}
              className="w-6 h-6 rounded-full flex items-center justify-center bg-bg hover:bg-border transition-colors cursor-pointer text-text-2 active-premium font-sans"
            >
              ✕
            </button>
          </div>
        )}

        <div className="px-2.5 pt-3 pb-1.5 border-b border-border">
          <WorkspaceSwitcher workspace={workspace} onChange={(id) => { setActiveWsId(id); setSidebarOpen(false); }} />
        </div>

        <div className="p-2.5 pt-3">
          <div className="relative">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-3">
              <circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3" strokeLinecap="round"/>
            </svg>
            <input 
              placeholder="Tìm..." 
              className="w-full box-border h-[30px] pl-6 pr-2 bg-bg border border-border rounded-md font-sans text-[12px] text-text-main outline-none focus:border-accent" 
            />
            <span className="absolute right-2 top-1/2 -translate-y-1/2 font-mono text-[9px] text-text-3 bg-surface px-1 py-0.5 rounded-[3px] border border-border">
              ⌘K
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2 pb-3">
          {nav.map(group => (
            <div key={group.section} className="mt-2.5">
              <div className="font-mono text-[9px] text-text-3 font-semibold tracking-[1px] px-2.5 pt-1.5 pb-1 uppercase">{group.section}</div>
              {group.items.map((item: any) => {
                // For demonstration, map href to item ID if not present
                const href = item.href || `/w/${item.id}`;
                const isActive = pathname === href;
                
                return (
                  <Link 
                    key={item.id} 
                    href={href} 
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-2.5 px-2.5 py-1.5 w-full rounded-md transition-colors group active-premium",
                      isActive 
                        ? "bg-accent-soft border-l-[3px] border-accent" 
                        : "bg-transparent border-l-[3px] border-transparent hover:bg-bg"
                    )}
                  >
                    <span className="flex items-center justify-center w-[18px] shrink-0">
                      {(() => {
                        const IconComponent = EMOJI_ICON_MAP[item.icon];
                        return IconComponent ? (
                          <IconComponent size={14} className={isActive ? "text-accent" : "text-text-3 group-hover:text-text-2"} />
                        ) : (
                          <span className="text-[14px] leading-none">{item.icon}</span>
                        );
                      })()}
                    </span>
                    <span className={cn(
                      "flex-1 font-sans text-[13px] truncate",
                      isActive ? "font-semibold text-accent" : "font-medium text-text-main"
                    )}>
                      {item.label}
                    </span>
                    {item.count !== undefined && <span className="font-mono text-[10px] text-text-3">{item.count}</span>}
                    {item.badge && <span className="px-1.5 py-0.5 rounded-full bg-accent text-white font-sans text-[10px] font-bold">{item.badge}</span>}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        <div className="p-3 border-t border-border flex items-center gap-2 mt-auto">
          <div className="w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center font-sans font-semibold text-[10px] shrink-0">Q</div>
          <div className="flex-1 min-w-0">
            <div className="font-sans text-[12px] font-semibold text-text-main">Phạm Quân</div>
            <div className="font-sans text-[10px] text-text-3 truncate">quan.pham@gmail.com</div>
          </div>
          <button className="w-6 h-6 p-0 border-none bg-transparent cursor-pointer text-text-2 hover:text-text-main flex items-center justify-center active-premium">
            <Settings size={14} />
          </button>
        </div>
      </aside>
    </>
  );
}
