"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ORDERS, AGENTS, ORDER_STATUS } from "@/lib/mock-data";
import { useWorkspace } from "@/lib/workspace-context";

export default function MerchantOrdersPage() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const { workspace, setSidebarOpen } = useWorkspace();

  const orders = ORDERS.filter(o => {
    if (filter !== "all" && o.status !== filter) return false;
    if (search && !(o.customer + o.id + o.product).toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const stats = {
    total: ORDERS.length,
    completed: ORDERS.filter(o => o.status === "completed").length,
    pending: ORDERS.filter(o => o.status === "pending").length,
    revenue: ORDERS.filter(o => o.status === "completed").reduce((s, o) => s + (o.amountNum || 0), 0),
  };

  return (
    <div className="flex flex-col h-full bg-bg">
      {/* Top Bar */}
      <div className="h-11 border-b border-border bg-surface flex items-center px-4 md:px-4.5 gap-2 shrink-0">
        <button 
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden w-7 h-7 flex items-center justify-center bg-bg hover:bg-border text-text-main rounded cursor-pointer mr-1 active-premium font-sans border-none"
        >
          ☰
        </button>
        <div 
          className="w-4 h-4 rounded-[3px] text-white flex items-center justify-center font-sans text-[9px] font-bold shrink-0" 
          style={{ backgroundColor: workspace.color }}
        >
          {workspace.icon}
        </div>
        <span className="font-sans text-[12px] text-text-2">{workspace.name}</span>
        <span className="text-text-3">/</span>
        <span className="font-sans text-[12px] text-text-main font-semibold">Đơn hàng</span>
        <div className="flex-1" />
        <button className="px-2.5 py-1 border border-border bg-surface text-text-2 font-sans text-[11px] font-medium rounded hover:bg-bg transition-colors active-premium">+ New</button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-5 md:p-7">
        {/* KPI Tiles */}
        <div className="grid grid-cols-4 gap-3 mb-4">
          <KpiTile label="Tổng đơn" value={String(stats.total)} sub="30 ngày qua" />
          <KpiTile label="Hoàn thành" value={String(stats.completed)} sub={`${Math.round(stats.completed / stats.total * 100)}% conversion`} color="text-success" />
          <KpiTile label="Chờ xử lý" value={String(stats.pending)} sub="cần action" color="text-warning" />
          <KpiTile label="Doanh thu" value={`₫${(stats.revenue / 1e9).toFixed(1)} tỷ`} sub="đã hoàn thành" />
        </div>

        {/* Orders Table Area */}
        <div className="bg-surface border border-border rounded-lg p-3.5">
          <div className="flex gap-2.5 items-center mb-3">
            <input 
              value={search} 
              onChange={e => setSearch(e.target.value)} 
              placeholder="Tìm theo mã đơn, khách hàng, sản phẩm..." 
              className="flex-1 h-8 px-2.5 border border-border rounded-md font-sans text-[12px] text-text-main outline-none focus:border-accent" 
            />
            <div className="flex gap-1">
              {[
                ["all", "Tất cả"], 
                ["completed", "Hoàn thành"], 
                ["pending", "Chờ"], 
                ["negotiating", "Đàm phán"], 
                ["cancelled", "Hủy"]
              ].map(([k, l]) => (
                <button 
                  key={k} 
                  onClick={() => setFilter(k)} 
                  className={`px-2.5 py-1 font-sans text-[11px] font-medium rounded transition-colors
                    ${filter === k ? "bg-text-main text-white border-transparent" : "bg-surface text-text-2 border border-border hover:bg-bg"}
                  `}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border bg-bg/50">
                  {["MÃ ĐƠN", "NGÀY", "KHÁCH HÀNG", "SẢN PHẨM", "AGENT", "KÊNH", "SỐ TIỀN", "TRẠNG THÁI"].map(h => (
                    <th key={h} className="text-left py-2 px-2 font-mono text-[10px] font-semibold text-text-3 tracking-[0.6px] whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map(o => {
                  const agent = o.agentId ? AGENTS.find(a => a.id === o.agentId) : null;
                  const st = (ORDER_STATUS as any)[o.status];
                  return (
                    <tr key={o.id} className="border-b border-border cursor-pointer hover:bg-bg transition-colors">
                      <td className="py-2.5 px-2 font-mono text-[11px] text-accent font-medium">
                        <Link href={`/order/${o.id}`} className="hover:underline decoration-transparent">
                          {o.id}
                        </Link>
                      </td>
                      <td className="py-2.5 px-2">
                        <div className="font-sans text-[12px] text-text-main">{o.date}</div>
                        <div className="font-mono text-[10px] text-text-3">{o.time}</div>
                      </td>
                      <td className="py-2.5 px-2">
                        <div className="font-sans text-[12px] font-medium text-text-main">{o.customer}</div>
                        <div className="font-mono text-[10px] text-text-3">{o.customerPhone}</div>
                      </td>
                      <td className="py-2.5 px-2 font-sans text-[12px] text-text-main max-w-[200px] truncate" title={o.product}>
                        {o.productId ? (
                          <Link href={`/product/${o.productId}`} className="hover:text-accent hover:underline decoration-transparent">
                            {o.product}
                          </Link>
                        ) : (
                          o.product
                        )}
                      </td>
                      <td className="py-2.5 px-2">
                        {agent ? (
                          <Link href={`/agent/${agent.id}`} className="flex gap-1.5 items-center hover:opacity-85 transition-opacity decoration-transparent">
                            <div className="w-5 h-5 rounded-full text-white flex items-center justify-center font-sans text-[9px] font-semibold" style={{ backgroundColor: agent.avatarColor }}>
                              {agent.avatar}
                            </div>
                            <span className="font-sans text-[11px] text-text-2 hover:text-accent">{agent.name.split(" ").slice(-1)[0]}</span>
                          </Link>
                        ) : null}
                      </td>
                      <td className="py-2.5 px-2 font-sans text-[11px] text-text-2">{o.channel}</td>
                      <td className="py-2.5 px-2 font-mono text-[12px] text-text-main font-semibold whitespace-nowrap">{o.amount}</td>
                      <td className="py-2.5 px-2">
                        <span className="inline-block px-2 py-0.5 rounded font-sans text-[11px] font-semibold" style={{ backgroundColor: st?.bg || '#f1f5f9', color: st?.fg || '#475569' }}>
                          {st?.label || o.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            
            {orders.length === 0 && (
              <div className="p-8 text-center text-text-3 font-sans text-[13px]">
                Không có đơn hàng khớp filter.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiTile({ label, value, sub, color = "text-text-main" }: { label: string, value: string, sub: string, color?: string }) {
  return (
    <div className="p-3.5 bg-surface border border-border rounded-lg">
      <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[0.6px] uppercase">{label}</div>
      <div className={`font-sans text-[22px] font-bold tracking-[-0.4px] mt-1.5 ${color}`}>{value}</div>
      <div className="font-sans text-[11px] text-text-3 mt-0.5">{sub}</div>
    </div>
  );
}
