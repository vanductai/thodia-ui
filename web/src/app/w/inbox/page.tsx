"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CONTACTS, AGENTS, BRANDS, PRODUCTS_EXT, LEAD_STATUS } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

export default function MerchantInboxPage() {
  const [selected, setSelected] = useState(CONTACTS[0].id);
  const [filter, setFilter] = useState("all");
  
  const visible = CONTACTS.filter(c => filter === "all" || c.status === filter);
  const lead = CONTACTS.find(c => c.id === selected) || CONTACTS[0];
  const agent = lead.agentId ? AGENTS.find(a => a.id === lead.agentId) : null;

  return (
    <div className="flex h-full bg-bg overflow-hidden">
      {/* Left Sidebar: List */}
      <div className="w-[360px] border-r border-border bg-surface flex flex-col shrink-0 h-full">
        <div className="p-4 pb-2.5 border-b border-border">
          <div className="flex items-baseline gap-2.5 mb-2.5">
            <h2 className="m-0 font-sans text-[18px] font-bold text-text-main tracking-[-0.3px]">Inbox</h2>
            <span className="font-mono text-[11px] text-text-3">
              {CONTACTS.length} leads · {CONTACTS.filter(c => c.status === "new").length} mới
            </span>
          </div>
          <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-hide">
            {[
              ["all", "Tất cả"], 
              ["new", "Mới"], 
              ["in-progress", "Xử lý"], 
              ["responded", "Đã reply"], 
              ["won", "Chốt"]
            ].map(([k, l]) => (
              <button 
                key={k} 
                onClick={() => setFilter(k)} 
                className={`px-2 py-1 border font-sans text-[11px] font-medium rounded transition-colors whitespace-nowrap
                  ${filter === k ? "bg-text-main text-white border-text-main" : "bg-transparent text-text-2 border-border hover:bg-bg"}
                `}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {visible.map(c => {
            const st = (LEAD_STATUS as any)[c.status];
            const active = c.id === selected;
            return (
              <div 
                key={c.id} 
                onClick={() => setSelected(c.id)} 
                className={`p-3 border-b border-border cursor-pointer transition-colors border-l-[3px]
                  ${active ? "bg-accent-soft border-l-accent" : "bg-transparent border-l-transparent hover:bg-bg/50"}
                `}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-sans text-[13px] font-semibold text-text-main flex-1 truncate">{c.name}</span>
                  {c.priority === "high" && <span className="w-1.5 h-1.5 rounded-full bg-error shrink-0" title="Cao" />}
                  <span className="inline-block px-1.5 py-0.5 rounded-[3px] font-sans text-[10px] font-semibold shrink-0" style={{ backgroundColor: st?.bg || '#f1f5f9', color: st?.fg || '#475569' }}>
                    {st?.label || c.status}
                  </span>
                </div>
                <div className="font-sans text-[11px] text-text-2 mb-1">{c.source}</div>
                <div className="font-sans text-[12px] text-text-2 leading-[1.4] line-clamp-2 mb-1">{c.message}</div>
                <div className="font-mono text-[10px] text-text-3 mt-1">
                  {c.time} · {c.id}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Detail Pane */}
      <div className="flex-1 overflow-y-auto p-5 md:p-6 bg-bg h-full">
        {/* Top Header */}
        <div className="flex justify-between items-start mb-3">
          <div>
            <div className="font-mono text-[10px] text-text-3 tracking-[1px] mb-1 uppercase">
              {lead.id} · {lead.time}
            </div>
            <h2 className="m-0 font-sans text-[22px] font-bold text-text-main tracking-[-0.4px]">{lead.name}</h2>
            <div className="font-sans text-[13px] text-text-2 mt-1">
              {lead.phone} · {lead.email}
            </div>
          </div>
          <div className="flex gap-1.5">
            <button className="px-3.5 py-2 border-none bg-accent text-white font-sans text-[12px] font-semibold rounded-md cursor-pointer hover:opacity-90 transition-opacity">
              Gọi ngay
            </button>
            <button className="px-3.5 py-2 border border-border bg-surface text-text-main font-sans text-[12px] font-semibold rounded-md cursor-pointer hover:bg-bg transition-colors">
              Phân bổ agent
            </button>
            <button className="px-3 py-2 border border-border bg-surface text-text-2 font-sans text-[12px] font-medium rounded-md cursor-pointer hover:bg-bg transition-colors">
              ⋯
            </button>
          </div>
        </div>

        {/* Badges */}
        <div className="flex gap-1.5 mb-4">
          <Badge kind={lead.priority === "high" ? "top" : "neutral"}>
            Ưu tiên {lead.priority === "high" ? "cao" : lead.priority === "medium" ? "trung bình" : "thấp"}
          </Badge>
          <Badge kind="kyc">{lead.source}</Badge>
          {lead.productId && <Badge kind="verified">Có gắn sản phẩm</Badge>}
        </div>

        {/* Message Card */}
        <Card title="Nội dung tin nhắn">
          <p className="m-0 font-sans text-[14px] text-text-main leading-[1.65]">{lead.message}</p>
        </Card>

        {/* Context Card */}
        <Card title="Bối cảnh" className="mt-3.5">
          <div className="grid grid-cols-[120px_1fr] gap-y-2 gap-x-3 font-sans text-[13px]">
            <span className="text-text-2">Nguồn lead</span>
            <span className="text-text-main">{lead.source}</span>
            
            <span className="text-text-2">Brand</span>
            <span className="text-text-main">
              {lead.brand && BRANDS[lead.brand] ? (
                <Link href={`/brand/${lead.brand}`} className="text-accent hover:underline decoration-transparent">
                  {BRANDS[lead.brand].name}
                </Link>
              ) : (
                "—"
              )}
            </span>
            
            <span className="text-text-2">Agent gắn</span>
            <span className="text-text-main">
              {agent ? (
                <Link href={`/agent/${agent.id}`} className="text-accent hover:underline decoration-transparent">
                  {agent.name}
                </Link>
              ) : (
                "Chưa phân bổ"
              )}
              {agent && ` · ${agent.title}`}
            </span>
            
            <span className="text-text-2">Sản phẩm quan tâm</span>
            <span className="text-text-main">
              {lead.productId ? (
                (() => {
                  const prod = PRODUCTS_EXT.find(p => p.id === lead.productId);
                  return prod ? (
                    <Link href={`/product/${prod.id}`} className="text-accent hover:underline decoration-transparent">
                      {prod.name}
                    </Link>
                  ) : "—";
                })()
              ) : (
                "—"
              )}
            </span>
            
            <span className="text-text-2">UTM source</span>
            <span className="font-mono text-text-main">google / cpc / vinhomes-2pn</span>
            
            <span className="text-text-2">Thiết bị</span>
            <span className="font-mono text-text-main">iPhone 15 · Safari · TP.HCM</span>
          </div>
        </Card>

        {/* Quick Reply Card */}
        <Card title="Trả lời nhanh" className="mt-3.5">
          <textarea 
            placeholder="Soạn tin trả lời cho khách..." 
            className="w-full box-border min-h-[80px] p-3 border border-border rounded-md font-sans text-[13px] text-text-main outline-none resize-y focus:border-accent" 
          />
          <div className="flex gap-1.5 mt-2">
            <button className="px-3 py-1.5 border-none bg-accent text-white font-sans text-[12px] font-semibold rounded-[4px] cursor-pointer hover:opacity-90">
              Gửi tin
            </button>
            <button className="px-3 py-1.5 border border-border bg-surface text-text-2 font-sans text-[12px] rounded-[4px] cursor-pointer hover:bg-bg">
              Template: hẹn xem nhà
            </button>
            <button className="px-3 py-1.5 border border-border bg-surface text-text-2 font-sans text-[12px] rounded-[4px] cursor-pointer hover:bg-bg">
              Template: gửi báo giá
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Card({ title, children, className = "" }: { title: string, children: React.ReactNode, className?: string }) {
  return (
    <div className={`bg-surface border border-border rounded-lg p-4.5 ${className}`}>
      <h3 className="m-0 mb-3 font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px]">{title}</h3>
      {children}
    </div>
  );
}
