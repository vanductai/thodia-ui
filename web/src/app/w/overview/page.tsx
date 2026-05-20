"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AGENTS, AGENT_PROFILES, WORKSPACES } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { useWorkspace } from "@/lib/workspace-context";

export default function WorkspaceOverviewPage() {
  const { workspace, setSidebarOpen } = useWorkspace();
  const [inviteEmail, setInviteEmail] = useState("");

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
        <span className="font-sans text-[12px] text-text-main font-semibold">Tổng quan & Cài đặt</span>
        <div className="flex-1" />
        <button className="px-2.5 py-1 border border-border bg-surface text-text-2 font-sans text-[11px] font-medium rounded hover:bg-bg transition-colors active-premium">+ New</button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 md:p-7">
        <div className="mb-4.5">
          <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1px] uppercase">
            WORKSPACE SETTINGS · {workspace.name.toUpperCase()}
          </div>
          <h1 className="m-0 mt-1 font-sans text-[22px] font-bold text-text-main tracking-[-0.4px]">
            Thành viên & quyền
          </h1>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <KpiTile label="Tổng thành viên" value={String(workspace.members)} sub="trên workspace" />
          <KpiTile label="Đang chờ join" value="3" sub="invite gửi 7d qua" color="text-warning" />
        </div>

        <Card title="Mời thành viên mới">
          <div className="flex gap-2">
            <input 
              value={inviteEmail}
              onChange={e => setInviteEmail(e.target.value)}
              placeholder="email@cong-ty.vn (ngăn cách bởi dấu phẩy nếu nhiều)" 
              className="flex-1 h-9 px-2.5 border border-border rounded-md font-sans text-[13px] text-text-main outline-none focus:border-accent" 
            />
            <select className="w-[140px] h-9 px-2 border border-border rounded-md font-sans text-[12px] bg-surface outline-none focus:border-accent">
              <option>Agent</option>
              <option>Admin</option>
              <option>Owner</option>
            </select>
            <button className="px-4.5 h-9 border-none bg-accent text-white font-sans text-[13px] font-semibold rounded-md cursor-pointer hover:opacity-90">
              Gửi mời
            </button>
          </div>
          <div className="mt-2 font-sans text-[11px] text-text-3">Người nhận sẽ thấy invite trong workspace switcher và email.</div>
        </Card>

        <div className="h-3.5" />

        <Card title={`${workspace.members} thành viên hiện tại`}>
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-border">
                {["THÀNH VIÊN", "EMAIL", "VAI TRÒ", "AGENT PROFILES", "LẦN HOẠT ĐỘNG"].map(h => (
                  <th key={h} className="text-left py-2 px-1.5 font-mono text-[10px] font-semibold text-text-3 tracking-[0.6px] whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {AGENTS.filter(a => a.brand === workspace.merchantId).slice(0, 6).map(a => (
                <tr key={a.id} className="border-b border-border hover:bg-bg transition-colors">
                  <td className="py-2.5 px-1.5">
                    <Link href={`/agent/${a.id}`} className="flex gap-2 items-center hover:opacity-85 transition-opacity decoration-transparent">
                      <div className="w-[26px] h-[26px] rounded-[5px] text-white flex items-center justify-center font-sans text-[10px] font-semibold shrink-0" style={{ backgroundColor: a.avatarColor }}>
                        {a.avatar}
                      </div>
                      <span className="font-sans text-[12px] text-text-main font-medium hover:text-accent transition-colors">{a.name}</span>
                    </Link>
                  </td>
                  <td className="py-2.5 px-1.5 font-mono text-[11px] text-text-2">{a.id}@thodia.vn</td>
                  <td className="py-2.5 px-1.5">
                    <Badge kind={a.id === "minhanh" ? "license" : "neutral"}>{a.id === "minhanh" ? "ADMIN" : "AGENT"}</Badge>
                  </td>
                  <td className="py-2.5 px-1.5 font-mono text-[12px] text-text-main">{a.id === "minhanh" ? 2 : 1}</td>
                  <td className="py-2.5 px-1.5 font-sans text-[11px] text-text-2">{a.responseTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <div className="h-3.5" />

        <Card title="Agent profiles của Phạm Quân (tại workspace này)">
          <div className="font-sans text-[12px] text-text-2 mb-3">
            1 user có thể có nhiều agent profile cùng 1 workspace. Vd: profile chính + profile chuyên 1 mảng.
          </div>
          <div className="flex flex-col gap-2">
            {AGENT_PROFILES.filter(p => p.workspaceId === workspace.id).map(p => (
              <div key={p.id} className="flex gap-3 p-3 border border-border rounded-md items-center">
                <div className="w-9 h-9 rounded-md text-white flex items-center justify-center font-sans font-semibold text-[13px] shrink-0" style={{ backgroundColor: workspace.color }}>
                  MA
                </div>
                <div className="flex-1">
                  <div className="font-sans text-[13px] font-semibold text-text-main">{p.role}</div>
                  <div className="font-mono text-[11px] text-text-3 mt-0.5">
                    {p.id} · {p.customLabel || (p.isPrimary ? "Profile chính" : "Profile phụ")}
                  </div>
                </div>
                {p.isPrimary && <Badge kind="kyc">Mặc định</Badge>}
                <button className="px-2.5 py-1.5 border border-border bg-surface font-sans text-[11px] text-text-main rounded-[4px] cursor-pointer hover:bg-bg">
                  Sửa
                </button>
              </div>
            ))}
            <button className="p-2.5 border-[1.5px] border-dashed border-border-strong bg-bg text-text-main font-sans text-[12px] font-semibold rounded-md cursor-pointer hover:border-accent hover:text-accent transition-colors">
              + Thêm agent profile (vd: chuyên Cho thuê dài hạn)
            </button>
          </div>
        </Card>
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

function Card({ title, children, className = "" }: { title: string, children: React.ReactNode, className?: string }) {
  return (
    <div className={`bg-surface border border-border rounded-lg p-4.5 ${className}`}>
      <h3 className="m-0 mb-3 font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px]">{title}</h3>
      {children}
    </div>
  );
}
