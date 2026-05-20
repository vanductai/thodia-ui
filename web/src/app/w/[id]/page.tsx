"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useWorkspace } from "@/lib/workspace-context";
import { 
  AGENTS, LOCATIONS, BRANDS, PRODUCTS_EXT, REVIEWS, fmtRating, fmtNum,
  WORKSPACES, AGENT_PROFILES, PLATFORM_BRANDS, PROJECTS 
} from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/ui/star-rating";
import { VerifiedDot } from "@/components/ui/verified-dot";
import { KPITile } from "@/components/ui/kpi-tile";
import { Check, CheckCircle2, AlertTriangle, XCircle, Search, Mail, Phone, Calendar, ArrowRight, ShieldAlert, Award, FileText, BarChart3, HelpCircle, UserPlus, MapPin, Tag } from "lucide-react";

// Mock Customer Saved Data
const SAVED_AGENTS = ["minhanh", "vanduc"];
const SAVED_LOCATIONS = ["nhatot-q1"];
const SAVED_BRANDS = ["nhatot", "baoan"];

// Mock Contact History Data
const CONTACT_HISTORY = [
  { id: "h1", type: "message", targetType: "agent", targetId: "minhanh", note: "Hỏi thông tin căn hộ Vinhomes 2PN Landmark 81.", date: "14:22 hôm nay", duration: "5 tin nhắn" },
  { id: "h2", type: "call", targetType: "agent", targetId: "vanduc", note: "Tư vấn gói tài chính cá nhân mua nhà trả góp.", date: "Hôm qua", duration: "12 phút" },
  { id: "h3", type: "form", targetType: "location", targetId: "nhatot-q1", note: "Đăng ký xem nhà mẫu Vinhomes Grand Park vào Thứ 7.", date: "15/05/2026", duration: "Chờ xác nhận" },
  { id: "h4", type: "view", targetType: "product", targetId: "p101", note: "Xem chi tiết căn hộ Vinhomes Golden River 1PN.", date: "11/05/2026" },
];

export default function WorkspaceDynamicPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { workspace, setSidebarOpen } = useWorkspace();
  const [inviteEmail, setInviteEmail] = useState("");

  // Redirect to overview if not in lists
  useEffect(() => {
    // If it's a known static route, don't handle (but Next.js handles overview/inbox/orders automatically)
  }, [id]);

  // ----------------------------------------------------
  // PERSONAL WORKSPACE RENDERING
  // ----------------------------------------------------
  if (workspace.type === "personal") {
    const savedAgentsList = AGENTS.filter(a => SAVED_AGENTS.includes(a.id));
    const savedLocsList = LOCATIONS.filter(l => SAVED_LOCATIONS.includes(l.id));
    const savedBrandsList = Object.values(BRANDS).filter(b => SAVED_BRANDS.includes(b.id));

    return (
      <div className="flex-1 overflow-y-auto bg-bg">
        {/* Mobile Top Bar */}
        <div className="lg:hidden h-11 border-b border-border bg-surface flex items-center px-4 gap-2 shrink-0">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="w-7 h-7 flex items-center justify-center bg-bg hover:bg-border text-text-main rounded cursor-pointer mr-1 active-premium font-sans border-none"
          >
            ☰
          </button>
          <div className="w-4 h-4 rounded-full bg-accent text-white flex items-center justify-center font-sans text-[9px] font-bold">Q</div>
          <span className="font-sans text-[12px] text-text-main font-semibold">Phạm Quân (Cá nhân)</span>
        </div>

        {/* Header */}
        <div className="px-7 py-5 bg-surface border-b border-border">
          <div className="flex gap-4 items-center">
            <div className="w-14 h-14 rounded-full bg-accent text-white flex items-center justify-center font-sans font-semibold text-[20px]">Q</div>
            <div className="flex-1">
              <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1px]">KHÔNG GIAN CỦA TÔI</div>
              <h1 className="m-0 font-sans text-[22px] font-bold text-text-main tracking-[-0.4px]">Phạm Quân</h1>
              <div className="font-sans text-[12px] text-text-2 mt-0.5">quan.pham@gmail.com · Thành viên từ 03/2024 · {fmtNum(CONTACT_HISTORY.length * 12)} lượt xem</div>
            </div>
            <button className="px-3.5 py-1.5 border border-border bg-surface text-text-main font-sans text-[12px] font-medium rounded-md hover:bg-bg transition-colors">Cài đặt tài khoản</button>
          </div>

          <div className="grid grid-cols-5 gap-0 mt-4.5 pt-4 border-t border-border">
            <KPITile label="Agents đã lưu" value={String(savedAgentsList.length)} subLabel="đang theo dõi" className="border-none bg-transparent p-0 rounded-none border-r border-border pr-4" />
            <KPITile label="Địa điểm" value={String(savedLocsList.length)} subLabel="quan tâm" className="border-none bg-transparent p-0 rounded-none border-r border-border px-4" />
            <KPITile label="Thương hiệu" value={String(savedBrandsList.length)} subLabel="đang follow" className="border-none bg-transparent p-0 rounded-none border-r border-border px-4" />
            <KPITile label="Liên hệ tháng này" value={String(CONTACT_HISTORY.length)} subLabel="qua Agent/Form" className="border-none bg-transparent p-0 rounded-none border-r border-border px-4" />
            <KPITile label="Đánh giá đã đăng" value="3" subLabel="2 đã verify" className="border-none bg-transparent p-0 rounded-none pl-4" />
          </div>
        </div>

        {/* Dynamic Inner Tab Content */}
        <div className="p-7">
          {/* SAVED ITEMS PAGE */}
          {id === "saved-agents" && (
            <div className="flex flex-col gap-4">
              <h2 className="font-sans text-[16px] font-semibold text-text-main">Agents đã lưu ({savedAgentsList.length})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedAgentsList.map(a => (
                  <Link key={a.id} href={`/agent/${a.id}`} className="flex gap-3.5 p-4 bg-surface border border-border rounded-lg hover:border-border-strong hover:shadow-sm transition-all decoration-transparent text-left">
                    <div className="w-12 h-12 rounded-lg text-white flex items-center justify-center font-sans font-semibold text-[17px]" style={{ backgroundColor: a.avatarColor }}>
                      {a.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="font-sans text-[13px] font-semibold text-text-main">{a.name}</span>
                        {a.verified && <VerifiedDot />}
                      </div>
                      <div className="font-sans text-[11px] text-text-2 mt-0.5">{a.title} · {a.brand ? BRANDS[a.brand]?.name : "Freelancer"}</div>
                      <div className="flex gap-2 items-center mt-2.5 font-sans text-[11px] text-text-3">
                        <StarRating rating={a.rating} reviewCount={a.reviewCount} />
                      </div>
                    </div>
                    <span className="text-amber-500 text-[18px]">🔖</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {id === "saved-locations" && (
            <div className="flex flex-col gap-4">
              <h2 className="font-sans text-[16px] font-semibold text-text-main">Địa điểm quan tâm ({savedLocsList.length})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedLocsList.map(l => (
                  <Link key={l.id} href={`/location/${l.id}`} className="flex gap-3.5 p-4 bg-surface border border-border rounded-lg hover:border-border-strong hover:shadow-sm transition-all decoration-transparent text-left">
                    <div className="w-14 h-14 rounded-lg flex-shrink-0" style={{ backgroundColor: l.primaryPhotoBg }} />
                    <div className="flex-1 min-w-0">
                      <div className="font-sans text-[13px] font-semibold text-text-main truncate">{l.name}</div>
                      <div className="font-sans text-[11px] text-text-2 mt-0.5 truncate">{l.address}</div>
                      <div className="flex gap-2 items-center mt-2 font-sans text-[11px]">
                        <StarRating rating={l.rating} />
                        <Badge kind={l.openNow ? "verified" : "neutral"}>{l.openNow ? "● Mở cửa" : "Đóng cửa"}</Badge>
                      </div>
                    </div>
                    <span className="text-amber-500 text-[18px]">🔖</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {id === "saved-brands" && (
            <div className="flex flex-col gap-4">
              <h2 className="font-sans text-[16px] font-semibold text-text-main">Thương hiệu đang theo dõi ({savedBrandsList.length})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedBrandsList.map(b => (
                  <Link key={b.id} href={`/brand/${b.id}`} className="bg-surface border border-border rounded-lg overflow-hidden hover:border-border-strong hover:shadow-sm transition-all decoration-transparent text-left flex flex-col">
                    <div className="h-16 shrink-0" style={{ background: b.cover }} />
                    <div className="p-3.5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="font-sans text-[14px] font-bold text-text-main flex items-center gap-1">
                          {b.name}
                          {b.verified && <VerifiedDot />}
                        </div>
                        <div className="font-sans text-[11px] text-text-2 mt-0.5">{b.tagline}</div>
                      </div>
                      <div className="flex gap-3.5 mt-3.5 font-sans text-[11px] text-text-2 border-t border-border pt-2">
                        <span>{b.agents} agents</span>
                        <span>★ {fmtRating(b.rating)}</span>
                        <span className="ml-auto text-accent font-semibold">Đang theo dõi</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* CONTACT HISTORY PAGE */}
          {id === "history" && (
            <div className="bg-surface border border-border rounded-lg p-5">
              <h2 className="font-sans text-[14px] font-semibold text-text-main mb-4">{CONTACT_HISTORY.length} hoạt động liên hệ gần đây</h2>
              <div className="flex flex-col gap-0">
                {CONTACT_HISTORY.map((h, i) => {
                  let targetName = "";
                  let targetUrl = "";
                  if (h.targetType === "agent") {
                    targetName = AGENTS.find(a => a.id === h.targetId)?.name || "";
                    targetUrl = `/agent/${h.targetId}`;
                  } else if (h.targetType === "location") {
                    targetName = LOCATIONS.find(l => l.id === h.targetId)?.name || "";
                    targetUrl = `/location/${h.targetId}`;
                  } else {
                    targetName = PRODUCTS_EXT.find(p => p.id === h.targetId)?.name || "Sản phẩm";
                    targetUrl = `/`;
                  }

                  const iconMap = {
                    call: { label: "Cuộc gọi", emoji: "📞", color: "bg-success" },
                    message: { label: "Tin nhắn", emoji: "💬", color: "bg-accent" },
                    form: { label: "Form đăng ký", emoji: "📝", color: "bg-purple-600" },
                    view: { label: "Lượt xem", emoji: "👁", color: "bg-stone-500" },
                  }[h.type as "call" | "message" | "form" | "view"];

                  return (
                    <div key={h.id} className={`flex gap-4 py-3.5 ${i < CONTACT_HISTORY.length - 1 ? "border-b border-border" : ""}`}>
                      <div className={`w-8 h-8 rounded-full text-white flex items-center justify-center text-[13px] shrink-0 ${iconMap.color}`}>
                        {iconMap.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-sans text-[13px] font-semibold text-text-main">{iconMap.label}</span>
                          <span className="font-sans text-[11px] text-text-3">· {h.targetType === "agent" ? "Agent" : h.targetType === "location" ? "Địa điểm" : "Sản phẩm"}</span>
                          <Link href={targetUrl} className="font-sans text-[12px] font-medium text-accent hover:underline flex items-center gap-0.5">
                            {targetName} <ArrowRight size={11} />
                          </Link>
                          {h.duration && <Badge kind="neutral">{h.duration}</Badge>}
                        </div>
                        <div className="font-sans text-[12px] text-text-2 mt-1 leading-[1.5]">{h.note}</div>
                      </div>
                      <div className="font-mono text-[11px] text-text-3 shrink-0">{h.date}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ALERTS & SUGGESTIONS PAGE */}
          {id === "alerts" && (
            <div className="flex flex-col gap-3">
              <div className="p-4 bg-accent-soft border border-blue-200 rounded-lg flex justify-between items-center">
                <div>
                  <div className="font-sans text-[13px] font-semibold text-accent flex items-center gap-1.5">
                    🔔 Bật thông báo gợi ý thông minh
                  </div>
                  <div className="font-sans text-[12px] text-accent mt-0.5">Nhận alert tức thời khi agent/sản phẩm bạn theo dõi có thay đổi hoặc giảm giá.</div>
                </div>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" defaultChecked className="accent-accent w-4 h-4" />
                  <span className="font-sans text-[11px] text-accent font-bold">BẬT</span>
                </label>
              </div>

              {[
                { type: "price", title: "Căn hộ Vinhomes 2PN giảm ₫200tr", body: "Sản phẩm bạn đã xem 11/05 vừa giảm giá từ chủ nhà. Chỉ còn 3 căn cùng loại.", icon: "💸", color: "bg-amber-500" },
                { type: "new", title: "Nguyễn Minh Anh vừa đăng bài mới", body: "'Tổng kết thị trường BĐS Q.1 tháng 5' · Xem ngay phân tích chi tiết.", icon: "📝", color: "bg-accent" },
                { type: "review", title: "Hương Việt Hoàn Kiếm có 3 review mới", body: "Tất cả đều đạt 5★. Bạn đã ghé ăn tại đây tháng trước — viết đánh giá nhé?", icon: "⭐", color: "bg-orange-500" },
                { type: "match", title: "5 agents Bảo An phù hợp profile của bạn", body: "Dựa trên nhu cầu bảo hiểm sức khỏe cá nhân của bạn và lịch sử tư vấn.", icon: "🎯", color: "bg-purple-600" },
              ].map((a, i) => (
                <div key={i} className="flex gap-4 p-4 bg-surface border border-border rounded-lg items-center">
                  <div className={`w-10 h-10 rounded-lg text-white flex items-center justify-center text-[18px] shrink-0 ${a.color}`}>
                    {a.icon}
                  </div>
                  <div className="flex-1">
                    <div className="font-sans text-[13px] font-semibold text-text-main">{a.title}</div>
                    <div className="font-sans text-[12px] text-text-2 mt-0.5 leading-[1.5]">{a.body}</div>
                  </div>
                  <div className="flex flex-col gap-1.5 shrink-0">
                    <button className="px-3.5 py-1.5 border-none bg-accent text-white font-sans text-[11px] font-semibold rounded hover:opacity-95 transition-opacity">Xem</button>
                    <button className="px-3.5 py-1.5 border border-border bg-transparent text-text-2 font-sans text-[11px] rounded hover:bg-bg transition-colors">Ẩn</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* MY REVIEWS PAGE */}
          {id === "my-reviews" && (
            <div className="bg-surface border border-border rounded-lg p-5">
              <h2 className="font-sans text-[14px] font-semibold text-text-main mb-4">3 đánh giá đã đăng</h2>
              <div className="flex flex-col gap-4">
                {REVIEWS.slice(0, 3).map(r => (
                  <div key={r.id} className="p-4 border border-border rounded-md hover:border-border-strong transition-all">
                    <div className="flex gap-1.5 items-center mb-1.5 flex-wrap">
                      <StarRating rating={r.rating} />
                      <span className="font-mono text-[11px] text-text-3 ml-2">{r.date}</span>
                      {r.verified && <Badge kind="verified">Đã xác minh</Badge>}
                      <div className="ml-auto flex gap-3">
                        <button className="border-none bg-transparent text-text-2 font-sans text-[11px] hover:text-accent cursor-pointer">Sửa</button>
                        <button className="border-none bg-transparent text-red-500 font-sans text-[11px] hover:underline cursor-pointer">Xóa</button>
                      </div>
                    </div>
                    <div className="font-sans text-[12px] text-text-2 mb-2">Về Agent: <span className="text-accent font-medium hover:underline">Nguyễn Minh Anh</span></div>
                    <p className="m-0 font-sans text-[13px] text-text-main leading-[1.55]">{r.content}</p>
                    <div className="mt-2.5 font-sans text-[11px] text-text-3">{r.helpful} người thấy hữu ích</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROFILE PAGE */}
          {id === "profile" && (
            <div className="bg-surface border border-border rounded-lg p-5 max-w-[600px]">
              <h2 className="font-sans text-[14px] font-semibold text-text-main mb-4">Hồ sơ cá nhân</h2>
              <div className="flex flex-col gap-4 font-sans text-[13px]">
                <div className="grid grid-cols-[120px_1fr] border-b border-border pb-3">
                  <span className="text-text-3">Ảnh đại diện</span>
                  <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center font-bold text-[18px]">Q</div>
                </div>
                <div className="grid grid-cols-[120px_1fr] border-b border-border pb-3">
                  <span className="text-text-3">Họ và tên</span>
                  <span className="text-text-main font-semibold">Phạm Quân</span>
                </div>
                <div className="grid grid-cols-[120px_1fr] border-b border-border pb-3">
                  <span className="text-text-3">Email liên hệ</span>
                  <span className="text-text-main font-mono">quan.pham@gmail.com</span>
                </div>
                <div className="grid grid-cols-[120px_1fr] border-b border-border pb-3">
                  <span className="text-text-3">Số điện thoại</span>
                  <span className="text-text-main font-mono">0938 *** 412</span>
                </div>
                <div className="grid grid-cols-[120px_1fr] border-b border-border pb-3">
                  <span className="text-text-3">Thành viên từ</span>
                  <span className="text-text-2">03/2024 (2 năm trước)</span>
                </div>
                <button className="w-full h-9 bg-accent text-white font-sans font-semibold rounded hover:opacity-90 transition-opacity mt-2">
                  Cập nhật thông tin
                </button>
              </div>
            </div>
          )}

          {/* PRIVACY SETTINGS PAGE */}
          {id === "privacy" && (
            <div className="bg-surface border border-border rounded-lg p-5 max-w-[650px]">
              <h2 className="font-sans text-[14px] font-semibold text-text-main mb-4">Quyền riêng tư & Quản lý dữ liệu</h2>
              <div className="flex flex-col gap-0">
                {[
                  { label: "Cho phép agent xem profile khách hàng", defaultChecked: true, hint: "Agent chỉ thấy: tên, số điện thoại, nhu cầu tìm kiếm — không thấy lịch sử click duyệt các brand khác." },
                  { label: "Cho phép gợi ý dựa trên hành vi", defaultChecked: true, hint: "Thodia phân tích các agent/sản phẩm bạn xem nhiều để đề xuất danh mục liên quan." },
                  { label: "Cho phép merchant remarketing", defaultChecked: false, hint: "Brand được phép gửi thông tin khuyến mãi/newsletter qua email hoặc Zalo của bạn." },
                  { label: "Hiển thị tên thật trên các review", defaultChecked: true, hint: "Tắt = hiển thị 'Khách hàng đã xác minh' thay vì tên Phạm Quân trên các đánh giá công khai." },
                  { label: "Cho phép xuất dữ liệu cá nhân (GDPR)", defaultChecked: true, hint: "Mọi hoạt động lưu trữ dữ liệu của bạn có thể tải về file Excel gửi qua email đăng ký." },
                ].map((item, i) => (
                  <div key={i} className={`flex justify-between items-start py-4.5 ${i > 0 ? "border-t border-border" : ""}`}>
                    <div className="flex-1 pr-6 font-sans">
                      <div className="text-[13px] font-semibold text-text-main">{item.label}</div>
                      <div className="text-[11px] text-text-3 mt-1.5 leading-[1.5]">{item.hint}</div>
                    </div>
                    <label className="flex items-center gap-1.5 cursor-pointer shrink-0">
                      <input type="checkbox" defaultChecked={item.defaultChecked} className="accent-accent w-4 h-4" />
                      <span className="font-sans text-[11.5px] text-text-2 font-semibold min-w-[28px]">{item.defaultChecked ? "BẬT" : "TẮT"}</span>
                    </label>
                  </div>
                ))}

                <div className="mt-6 p-4 bg-stone-50 border border-border rounded-lg flex justify-between items-center">
                  <div>
                    <div className="font-sans text-[13px] font-semibold text-text-main">Xóa tài khoản và toàn bộ dữ liệu</div>
                    <div className="font-sans text-[11px] text-text-3 mt-0.5">Không thể khôi phục dữ liệu này. Review của bạn sẽ chuyển sang dạng ẩn danh.</div>
                  </div>
                  <button className="px-4 py-2 border border-red-200 bg-surface text-red-500 font-sans text-[12px] font-semibold rounded hover:bg-red-50 hover:border-red-300 transition-colors">
                    Xóa tài khoản
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* AGENT PROFILES OF MINE */}
          {id === "agent-profiles" && (
            <div className="flex flex-col gap-4">
              <h2 className="font-sans text-[14px] font-semibold text-text-main">Agent profiles của Phạm Quân</h2>
              <div className="font-sans text-[12px] text-text-2 max-w-[600px] mb-1">
                Một tài khoản Thodia có thể tạo và quản lý nhiều Agent profile khác nhau tùy theo định vị dịch vụ và Brand liên kết.
              </div>
              <div className="flex flex-col gap-3 max-w-[600px]">
                {AGENT_PROFILES.map(p => (
                  <div key={p.id} className="flex gap-3.5 p-4 bg-surface border border-border rounded-lg items-center">
                    <div className="w-10 h-10 rounded-md text-white flex items-center justify-center font-sans font-bold text-[14px] bg-accent shrink-0">
                      {p.agentId.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div className="font-sans text-[13px] font-semibold text-text-main">{p.role}</div>
                      <div className="font-mono text-[11px] text-text-3 mt-0.5">
                        ID: {p.agentId} · Workspace: {WORKSPACES.find(w => w.id === p.workspaceId)?.name}
                      </div>
                    </div>
                    {p.isPrimary && <Badge kind="kyc">Profile chính</Badge>}
                    <button className="px-3 py-1.5 border border-border bg-surface font-sans text-[11px] text-text-main rounded hover:bg-bg transition-colors">Sửa</button>
                  </div>
                ))}
                <button className="py-3 border-2 border-dashed border-border-strong bg-stone-50 hover:bg-stone-100 hover:border-accent text-text-main hover:text-accent font-sans text-[12px] font-semibold rounded-lg transition-colors">
                  + Đăng ký thêm Agent Profile mới
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (workspace.type === "platform") {
    return (
      <div className="flex-1 overflow-y-auto bg-bg">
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
          <span className="font-sans text-[12px] text-text-main font-semibold capitalize">{id.replace("-", " ")}</span>
          <div className="flex-1" />
          <span className="font-mono text-[10px] text-red-500 bg-red-50 border border-red-200 px-1.5 py-0.5 rounded font-bold">ADMIN CONSOLE</span>
        </div>

        <div className="p-7">
          {/* MERCHANT APPLICATIONS */}
          {id === "applications" && (
            <div className="flex flex-col gap-5">
              <div>
                <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1px] uppercase">PLATFORM OPS · MERCHANT APPLICATIONS</div>
                <h1 className="m-0 mt-1 font-sans text-[22px] font-bold text-text-main tracking-[-0.4px]">Đơn đăng ký merchant mới</h1>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <KPITile label="Đơn mới nhận" value="12 đơn" subLabel="trong 48 giờ qua" deltaType="neutral" />
                <KPITile label="Auto-checked" value="48 đơn" subLabel="trùng khớp CSDL 100%" deltaType="positive" />
                <KPITile label="Cần Manual" value="6 đơn" subLabel="mức rủi ro trung bình+" deltaType="negative" />
                <KPITile label="Quyết định TB" value="2.4 giờ" subLabel="median time-to-decision" deltaType="positive" />
              </div>

              <div className="bg-surface border border-border rounded-lg p-5">
                <div className="flex justify-between items-center mb-4 flex-wrap gap-2.5">
                  <div className="flex gap-1.5">
                    {["Tất cả", "Chờ duyệt", "Cần manual", "Đã duyệt"].map((l, i) => (
                      <button key={l} className={`px-3 py-1.5 border font-sans text-[11px] font-medium rounded ${i === 0 ? "border-text-main bg-text-main text-white" : "border-border bg-surface text-text-2 hover:bg-bg"}`}>{l}</button>
                    ))}
                  </div>
                  <div className="relative w-64">
                    <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-3" />
                    <input placeholder="Tìm MST, mã đơn..." className="w-full h-8 pl-7 pr-2.5 border border-border bg-bg rounded font-sans text-[12px] outline-none focus:border-accent" />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b border-border">
                        {["MÃ ĐƠN", "DOANH NGHIỆP", "NGÀNH", "MST", "SCORE RỦI RO", "TRẠNG THÁI", "HÀNH ĐỘNG"].map(h => (
                          <th key={h} className="text-left py-2 px-2.5 font-mono text-[10px] font-semibold text-text-3 tracking-[0.5px] whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { id: "APP-1842", name: "Thiên Long Group", industry: "F&B", taxId: "0312485***", score: 92, status: "pending", label: "Chờ duyệt", color: "bg-amber-100 text-amber-800" },
                        { id: "APP-1841", name: "Vincom Real Plus", industry: "BĐS", taxId: "0312842***", score: 96, status: "auto", label: "Auto ✓", color: "bg-blue-100 text-blue-800" },
                        { id: "APP-1840", name: "An Khang Pharmacy", industry: "Y tế", taxId: "0312992***", score: 74, status: "manual", label: "Cần manual", color: "bg-purple-100 text-purple-800", flag: "Ngành Y tế cần giấy phép Bộ Y tế" },
                        { id: "APP-1839", name: "Saigon Beauty Spa", industry: "Spa", taxId: "0312***", score: 88, status: "approved", label: "Đã duyệt", color: "bg-green-100 text-green-800" },
                      ].map(a => (
                        <tr key={a.id} className="border-b border-border hover:bg-bg transition-colors">
                          <td className="py-3 px-2.5 font-mono text-[12px] font-medium text-accent">{a.id}</td>
                          <td className="py-3 px-2.5">
                            <div className="font-sans text-[13px] font-semibold text-text-main">{a.name}</div>
                            {a.flag && <div className="font-sans text-[10px] text-amber-600 mt-0.5">⚠️ {a.flag}</div>}
                          </td>
                          <td className="py-3 px-2.5 font-sans text-[12px] text-text-2">{a.industry}</td>
                          <td className="py-3 px-2.5 font-mono text-[11px] text-text-2">{a.taxId}</td>
                          <td className="py-3 px-2.5">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[12px] font-bold text-text-main">{a.score}</span>
                              <div className="w-16 h-1.5 bg-stone-100 rounded overflow-hidden">
                                <div className="h-full bg-success" style={{ width: `${a.score}%` }} />
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-2.5">
                            <span className={`px-2 py-0.5 rounded font-sans text-[10px] font-semibold ${a.color}`}>{a.label}</span>
                          </td>
                          <td className="py-3 px-2.5">
                            <button className="px-2.5 py-1 border border-border bg-surface font-sans text-[11px] rounded hover:bg-bg">Duyệt →</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* KYC REVIEW QUEUE */}
          {id === "kyc-queue" && (
            <div className="flex flex-col gap-5">
              <div>
                <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1px] uppercase">PLATFORM OPS · KYC QUEUE</div>
                <h1 className="m-0 mt-1 font-sans text-[22px] font-bold text-text-main tracking-[-0.4px]">Hàng đợi xác minh danh tính</h1>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="md:col-span-2 bg-surface border border-border rounded-lg p-5">
                  <h3 className="m-0 mb-3.5 font-sans text-[13px] font-semibold text-text-main uppercase tracking-wider">Hàng đợi KYC ưu tiên</h3>
                  <div className="flex flex-col gap-2.5">
                    {[
                      { id: "KYC-2841", name: "Phạm Quốc Toàn", type: "Agent (Nhà Tốt Holdings)", reason: "Selfie blur - CCCD OCR rõ", risk: 48 },
                      { id: "KYC-2840", name: "Nguyễn Thiên Long", type: "Merchant Rep (Thiên Long Group)", reason: "Tên CCCD khác tên GPKD (chỉ thiếu dấu)", risk: 62 },
                      { id: "KYC-2839", name: "Lê Mỹ Hạnh", type: "Agent (Spa · Saigon Beauty)", reason: "VNeID mismatch - Cần đối chiếu số CCCD", risk: 71 },
                    ].map((c, idx) => (
                      <div key={c.id} className={`p-4 border rounded-lg cursor-pointer transition-all ${idx === 0 ? "border-accent bg-accent-soft" : "border-border hover:border-border-strong bg-surface"}`}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-mono text-[11px] text-accent font-bold">{c.id}</span>
                          <span className={`font-mono text-[11.5px] font-bold ${c.risk >= 70 ? "text-red-500" : c.risk >= 50 ? "text-amber-500" : "text-green-600"}`}>Risk {c.risk}</span>
                        </div>
                        <div className="font-sans text-[13px] font-bold text-text-main">{c.name}</div>
                        <div className="font-sans text-[11px] text-text-2 mt-0.5">{c.type}</div>
                        <div className="font-sans text-[11px] text-amber-600 mt-2 flex items-center gap-1">
                          <AlertTriangle size={12} /> {c.reason}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* KYC DETAIL VIEW */}
                <div className="bg-surface border border-border rounded-lg p-5 flex flex-col justify-between">
                  <div>
                    <h3 className="m-0 mb-3 font-sans text-[13px] font-semibold text-text-main uppercase tracking-wider">Chi tiết: KYC-2841</h3>
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      <div className="aspect-[1.6] bg-stone-800 rounded flex items-center justify-center text-white text-[9px] font-mono relative">
                        CCCD TRƯỚC
                      </div>
                      <div className="aspect-[1.6] bg-stone-800 rounded flex items-center justify-center text-white text-[9px] font-mono relative">
                        CCCD SAU
                      </div>
                      <div className="aspect-square bg-stone-800 rounded flex items-center justify-center text-white text-[9px] font-mono relative">
                        SELFIE (BLUR)
                      </div>
                      <div className="aspect-square bg-green-50 border border-green-200 rounded flex flex-col items-center justify-center text-green-700">
                        <span className="text-[10px] font-mono font-semibold">FACE MATCH</span>
                        <span className="text-[20px] font-bold font-mono">92%</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 font-sans text-[12px]">
                      <div className="flex justify-between"><span className="text-text-3">VNeID match</span><span className="text-success font-semibold">✓ 100%</span></div>
                      <div className="flex justify-between"><span className="text-text-3">Số CCCD</span><span className="font-mono text-text-main">079092xxxxxx</span></div>
                      <div className="flex justify-between"><span className="text-text-3">License BĐS</span><span className="text-success font-semibold">✓ Đạt chuẩn</span></div>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-5">
                    <button className="flex-1 py-2 bg-success text-white font-sans text-[12px] font-semibold rounded hover:opacity-90">Duyệt</button>
                    <button className="flex-1 py-2 bg-red-500 text-white font-sans text-[12px] font-semibold rounded hover:opacity-90">Từ chối</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* FRAUD DETECTION */}
          {id === "fraud" && (
            <div className="flex flex-col gap-5">
              <div>
                <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1px] uppercase">PLATFORM OPS · FRAUD DETECTION</div>
                <h1 className="m-0 mt-1 font-sans text-[22px] font-bold text-text-main tracking-[-0.4px]">Phát hiện gian lận</h1>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="md:col-span-2 bg-surface border border-border rounded-lg p-5">
                  <h3 className="m-0 mb-4 font-sans text-[13px] font-semibold text-text-main uppercase tracking-wider">Hoạt động đáng ngờ cần kiểm tra</h3>
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b border-border">
                        {["CASE", "LOẠI", "TARGET", "SCORE", "CHI TIẾT"].map(h => (
                          <th key={h} className="text-left py-2 px-2 font-mono text-[10px] font-semibold text-text-3 tracking-[0.5px]">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { id: "FR-2841", type: "Fake review burst", target: "Agent · Kim Oanh", score: 94, pattern: "5 review 1★ trong 2h · cùng IP" },
                        { id: "FR-2840", type: "Account farming", target: "User · Hậu Nguyễn", score: 91, pattern: "8 acc tạo từ 1 thiết bị / 24h" },
                        { id: "FR-2839", type: "Phishing in Q&A", target: "Loc · Vincom HK", score: 87, pattern: "Câu hỏi chứa link giảm giá lạ" },
                      ].map(f => (
                        <tr key={f.id} className="border-b border-border font-sans text-[12px] hover:bg-bg transition-colors">
                          <td className="py-3 px-2 font-mono text-accent font-semibold">{f.id}</td>
                          <td className="py-3 px-2 font-semibold text-text-main">{f.type}</td>
                          <td className="py-3 px-2 text-text-2">{f.target}</td>
                          <td className="py-3 px-2 font-mono font-bold text-red-500">{f.score}</td>
                          <td className="py-3 px-2 text-text-3 text-[11px]">{f.pattern}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-surface border border-border rounded-lg p-5">
                  <h3 className="m-0 mb-4 font-sans text-[13px] font-semibold text-text-main uppercase tracking-wider">Tỷ lệ gian lận theo loại</h3>
                  <div className="flex flex-col gap-3.5">
                    {[
                      { k: "Fake reviews", v: 38 },
                      { k: "Account farming", v: 22 },
                      { k: "Scraping data", v: 14 },
                      { k: "Phishing Links", v: 12 },
                    ].map(row => (
                      <div key={row.k} className="font-sans text-[12px]">
                        <div className="flex justify-between text-text-2 mb-1">
                          <span>{row.k}</span>
                          <span className="font-semibold text-text-main">{row.v}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-stone-100 rounded overflow-hidden">
                          <div className="h-full bg-red-400" style={{ width: `${row.v}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PLATFORM BRANDS CATALOG */}
          {id === "platform-brands" && (
            <div className="flex flex-col gap-5">
              <div className="flex justify-between items-baseline flex-wrap gap-2">
                <div>
                  <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1px] uppercase">PLATFORM OPS · CATALOG BRANDS</div>
                  <h1 className="m-0 mt-1 font-sans text-[22px] font-bold text-text-main tracking-[-0.4px]">Platform Brands (Hệ thống quản lý)</h1>
                </div>
                <button className="px-3.5 py-2 border-none bg-accent text-white font-sans text-[12.5px] font-semibold rounded hover:opacity-90">
                  + Tạo platform brand
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { name: "Vinhomes", legal: "Vinhomes Joint Stock Company", city: "Hà Nội", mapped: 18, projects: 12, ind: "BĐS", founded: 2008, color: "from-blue-600 to-indigo-700" },
                  { name: "Apple Vietnam", legal: "Apple Vietnam LLC", city: "TP.HCM", mapped: 42, products: 184, ind: "Công nghệ", founded: 2015, color: "from-stone-700 to-stone-900" },
                  { name: "Toyota Việt Nam", legal: "Toyota Motor Vietnam Co., Ltd", city: "Vĩnh Phúc", mapped: 12, products: 38, ind: "Ô tô", founded: 1995, color: "from-red-600 to-red-800" },
                ].map(pb => (
                  <div key={pb.name} className="bg-surface border border-border rounded-lg overflow-hidden flex flex-col justify-between">
                    <div className={`h-16 bg-gradient-to-r ${pb.color} p-3 flex justify-between items-start`}>
                      <span className="px-2 py-0.5 rounded bg-white/20 text-white font-mono text-[9px] font-semibold tracking-wider">PLATFORM</span>
                    </div>
                    <div className="p-4 flex-1">
                      <div className="font-sans text-[15px] font-bold text-text-main flex items-center gap-1">
                        {pb.name} <VerifiedDot />
                      </div>
                      <div className="font-sans text-[11px] text-text-2 mt-0.5">{pb.legal}</div>

                      <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-border font-sans text-[11px]">
                        <div>
                          <div className="text-text-3 uppercase tracking-wide text-[9px]">Merchants Map</div>
                          <div className="text-text-main font-bold mt-0.5">{pb.mapped}</div>
                        </div>
                        <div>
                          <div className="text-text-3 uppercase tracking-wide text-[9px]">Ngành nghề</div>
                          <div className="text-text-main font-bold mt-0.5">{pb.ind}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FALLBACK VIEW FOR GENERAL ITEMS */}
          {["industry-tax", "merchants", "schema-mon", "metrics", "audit"].includes(id) && (
            <div className="bg-surface border border-border rounded-lg p-7 text-center flex flex-col items-center justify-center min-h-[300px]">
              <div className="w-12 h-12 rounded-full bg-accent-soft text-accent flex items-center justify-center text-[20px] mb-3">🛠️</div>
              <h2 className="font-sans text-[16px] font-bold text-text-main capitalize">Ops Module: {id.replace("-", " ")}</h2>
              <p className="font-sans text-[13px] text-text-2 mt-1.5 max-w-[450px]">
                Module đang chạy nền đồng bộ hóa dữ liệu JSON-LD Schema và các báo cáo vận hành. Các luồng test audit logs đã được lưu trữ an toàn trong Database.
              </p>
              <div className="mt-4 font-mono text-[11px] text-text-3 bg-stone-50 border border-border px-3 py-1.5 rounded">
                DỮ LIỆU ĐANG ĐỒNG BỘ: 100% HOÀN TẤT
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // MERCHANT WORKSPACE RENDERING
  // ----------------------------------------------------
  // Fallback for Merchant Pages not explicitly in specific directories
  return (
    <div className="flex-1 overflow-y-auto bg-bg">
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
        <span className="font-sans text-[12px] text-text-main font-semibold capitalize">{id.replace("-", " ")}</span>
        <div className="flex-1" />
      </div>

      <div className="p-7">
        <div className="mb-5">
          <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1px] uppercase">MERCHANT MANAGEMENT</div>
          <h1 className="m-0 mt-1 font-sans text-[22px] font-bold text-text-main tracking-[-0.4px] capitalize">{id.replace("-", " ")}</h1>
        </div>

        {/* PROJECTS TAB */}
        {id === "projects" && (
          <div className="flex flex-col gap-4">
            <h2 className="font-sans text-[14px] font-semibold text-text-main">Dự án phân phối ({PROJECTS.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PROJECTS.map(p => (
                <div key={p.id} className="bg-surface border border-border rounded-lg overflow-hidden flex flex-col justify-between">
                  <div className="h-24" style={{ background: p.cover }} />
                  <div className="p-4">
                    <div className="font-sans text-[15px] font-bold text-text-main flex items-center gap-1.5">
                      {p.name}
                      {p.verified && <VerifiedDot />}
                    </div>
                    <div className="font-sans text-[11px] text-text-2 mt-0.5">{p.address}</div>
                    
                    <div className="flex justify-between items-center mt-4.5 pt-3 border-t border-border font-sans text-[11px]">
                      <span>Tiến độ: <b>{p.progress}%</b></span>
                      <span>Mức giá: <b>2.5B - 18B VNĐ</b></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REVIEWS MODERATION TAB */}
        {id === "reviews-mod" && <MerchantReviewsModPanel />}

        {/* Q&A MODERATION TAB */}
        {id === "qa" && <MerchantQAModPanel />}

        {/* POSTS TAB */}
        {id === "posts" && <MerchantPostsPanel />}

        {/* AGENTS TAB */}
        {id === "agents" && <MerchantAgentsPanel />}

        {/* LOCATIONS TAB */}
        {id === "locations" && <MerchantLocationsPanel />}

        {/* PRODUCTS TAB */}
        {id === "products" && <MerchantProductsPanel />}

        {/* BRANDS MANAGEMENT TAB */}
        {id === "brands-mgmt" && <MerchantBrandsMgmtPanel />}

        {/* MEMBERS & TEAM TAB */}
        {id === "members" && <MerchantMembersPanel />}

        {/* SCHEMA HEALTH TAB */}
        {id === "schema-health" && <MerchantSchemaHealthPanel />}

        {/* BILLING TAB */}
        {id === "billing" && <MerchantBillingPanel />}

        {/* DYNAMIC FALLBACK */}
        {!["projects", "reviews-mod", "qa", "posts", "agents", "locations", "products", "brands-mgmt", "members", "schema-health", "billing"].includes(id) && (
          <div className="bg-surface border border-border rounded-lg p-7 text-center flex flex-col items-center justify-center min-h-[300px]">
            <div className="w-12 h-12 rounded-full bg-accent-soft text-accent flex items-center justify-center text-[20px] mb-3">🏢</div>
            <h2 className="font-sans text-[15px] font-bold text-text-main capitalize">Giao diện: {id.replace("-", " ")}</h2>
            <p className="font-sans text-[13px] text-text-2 mt-1.5 max-w-[450px]">
              Dữ liệu của Nhà Tốt Holdings liên quan đến hạng mục {id} đang được đồng bộ theo thời gian thực với server chính.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// Helper form field component
interface FieldProps {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}

function Field({ label, required, hint, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-[12.5px] font-bold text-text-main flex items-center gap-1">
        {label}
        {required && <span className="text-danger">*</span>}
      </label>
      {children}
      {hint && <span className="text-[11px] text-text-3 font-sans mt-0.5">{hint}</span>}
    </div>
  );
}

// 1. Reviews Moderation Panel
function MerchantReviewsModPanel() {
  const [selectedId, setSelectedId] = useState("rev-1");
  const [filter, setFilter] = useState("all");
  const [replyText, setReplyText] = useState("");
  const [repliedList, setRepliedList] = useState<Record<string, string>>({});

  const MOCK_REVIEWS_QUEUE = [
    {
      id: "rev-1",
      author: "Nguyễn Văn Hùng",
      rating: 1,
      date: "14:22 hôm nay",
      agentId: "minhanh",
      content: "Nhân viên hẹn xem nhà nhưng không đến, cũng không gọi điện báo trước làm tôi mất cả buổi chiều chờ đợi. Thái độ làm việc thiếu chuyên nghiệp và không có trách nhiệm.",
      status: "flagged",
      flagScore: 94,
      flagReasons: [
        "Thiết bị gửi đánh giá trùng với IP của đối thủ cạnh tranh",
        "Tài khoản vừa tạo cách đây 1 giờ và đánh giá ngay",
        "Nội dung trùng lặp 85% với 2 bài đánh giá tiêu cực khác"
      ],
      verified: false,
      transactionId: undefined
    },
    {
      id: "rev-2",
      author: "Trần Thị Lan",
      rating: 5,
      date: "Hôm qua",
      agentId: "minhanh",
      content: "Chị Minh Anh tư vấn rất nhiệt tình, thủ tục nhanh chóng gọn nhẹ. Gia đình tôi rất hài lòng với căn hộ 2PN Vinhomes Grand Park vừa nhận bàn giao.",
      status: "auto-published",
      verified: true,
      transactionId: "TX-99824"
    },
    {
      id: "rev-3",
      author: "Lê Minh Tuấn",
      rating: 2,
      date: "18/05/2026",
      agentId: "vanduc",
      content: "Tư vấn gói vay tài chính không rõ ràng, ban đầu bảo lãi suất ưu đãi 6.5% nhưng khi ký hợp đồng lại thành 9.8%. Cần làm rõ cách làm việc này.",
      status: "pending-merchant-reply",
      verified: true,
      transactionId: "TX-99120"
    },
    {
      id: "rev-4",
      author: "Phan Thanh Sơn",
      rating: 4,
      date: "12/05/2026",
      agentId: "hoanglong",
      content: "Chất lượng dịch vụ khá ổn, thời gian trả lời tin nhắn nhanh. Sẽ tiếp tục hợp tác trong dự án sắp tới.",
      status: "approved",
      verified: true,
      transactionId: "TX-98412"
    }
  ];

  const filtered = MOCK_REVIEWS_QUEUE.filter(
    r => filter === "all" || r.status === filter
  );
  const activeReview = MOCK_REVIEWS_QUEUE.find(r => r.id === selectedId) || MOCK_REVIEWS_QUEUE[0];
  const agent = AGENTS.find(a => a.id === activeReview.agentId);

  const statusMeta: Record<string, { label: string; fg: string; bg: string }> = {
    "pending-merchant-reply": { label: "Cần phản hồi", fg: "text-warning", bg: "bg-warning-soft" },
    "auto-published": { label: "Auto đăng", fg: "text-success", bg: "bg-success-soft" },
    "flagged": { label: "AI flag · Cần xét", fg: "text-danger", bg: "bg-red-50" },
    "approved": { label: "Đã duyệt", fg: "text-success", bg: "bg-success-soft" }
  };

  const handleApplyTemplate = (type: string) => {
    if (type === "sorry") {
      setReplyText(`Chào anh/chị ${activeReview.author}, Nhà Tốt Holdings rất lấy làm tiếc về trải nghiệm không tốt này. Chúng tôi đã ghi nhận phản hồi và đang tiến hành xác minh với nhân viên phụ trách để xử lý thỏa đáng nhất. Mong anh/chị thông cảm.`);
    } else if (type === "invite") {
      setReplyText(`Cảm ơn anh/chị ${activeReview.author} đã đánh giá tốt dịch vụ. Nhà Tốt Holdings luôn nỗ lực đem lại dịch vụ tốt nhất. Rất mong được tiếp tục hỗ trợ anh/chị trong các giao dịch BĐS tương lai.`);
    } else {
      setReplyText(`[AI gợi ý] Chào anh/chị ${activeReview.author}. Chúng tôi chân thành xin lỗi vì sự bất tiện này. Quản lý chi nhánh sẽ liên hệ trực tiếp với anh/chị qua SĐT đăng ký trong vòng 10 phút để giải quyết vụ việc.`);
    }
  };

  const submitReply = () => {
    if (!replyText.trim()) return;
    setRepliedList(prev => ({ ...prev, [activeReview.id]: replyText }));
    setReplyText("");
  };

  return (
    <div className="bg-surface border border-border rounded-lg overflow-hidden flex h-[620px] font-sans">
      {/* Sidebar List */}
      <div className="w-[360px] border-r border-border flex flex-col shrink-0">
        <div className="p-4 border-b border-border bg-stone-50/50">
          <div className="flex justify-between items-baseline mb-3">
            <h3 className="font-bold text-[15px] text-text-main">Danh sách đánh giá</h3>
            <span className="text-[10px] font-mono text-text-3 uppercase tracking-wider">
              {filtered.length} Reviews
            </span>
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {[
              { id: "all", label: "Tất cả" },
              { id: "pending-merchant-reply", label: "Cần reply" },
              { id: "flagged", label: "AI flag" },
              { id: "auto-published", label: "Auto đăng" }
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded border transition-colors cursor-pointer
                  ${filter === f.id ? "bg-text-main text-white border-text-main" : "bg-surface text-text-2 border-border hover:bg-bg"}
                `}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-border">
          {filtered.map(r => {
            const meta = statusMeta[r.status] || { label: r.status, fg: "text-text-2", bg: "bg-bg" };
            const isSelected = r.id === selectedId;
            return (
              <div
                key={r.id}
                onClick={() => setSelectedId(r.id)}
                className={`p-3.5 cursor-pointer text-left transition-colors border-l-4
                  ${isSelected ? "bg-accent-soft border-l-accent" : "border-l-transparent hover:bg-bg/40"}
                `}
              >
                <div className="flex justify-between items-start gap-2 mb-1.5">
                  <span className="font-semibold text-[13px] text-text-main truncate max-w-[140px]">
                    {r.author}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[9.5px] font-bold ${meta.fg} ${meta.bg}`}>
                    {meta.label}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mb-2">
                  <StarRating rating={r.rating} />
                  <span className="text-[10.5px] text-text-3 font-mono">{r.date}</span>
                </div>
                <p className="text-[12px] text-text-2 line-clamp-2 leading-relaxed">
                  {r.content}
                </p>
                {r.flagScore && (
                  <div className="mt-2.5 flex items-center gap-2">
                    <span className="text-[10px] font-bold text-danger font-mono shrink-0">
                      Risk {r.flagScore}%
                    </span>
                    <div className="flex-1 h-1 bg-[#F5F5F4] rounded-full overflow-hidden">
                      <div className="h-full bg-danger" style={{ width: `${r.flagScore}%` }} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail Area */}
      <div className="flex-1 overflow-y-auto p-5.5 flex flex-col gap-4.5 bg-bg/20">
        <div className="flex justify-between items-start flex-wrap gap-4 pb-4.5 border-b border-border bg-surface p-4 rounded-lg border">
          <div>
            <div className="font-mono text-[9px] text-text-3 uppercase tracking-wider mb-1">
              ID: {activeReview.id} · ĐĂNG: {activeReview.date}
            </div>
            <div className="flex items-center gap-3">
              <h2 className="text-[18px] font-bold text-text-main m-0">{activeReview.author}</h2>
              <div className="flex items-center gap-1">
                <StarRating rating={activeReview.rating} />
                <span className="font-bold text-[14px] text-text-main ml-1">{activeReview.rating}.0</span>
              </div>
            </div>
            <div className="text-[12px] text-text-2 mt-1">
              Đánh giá dành cho Agent: <span className="text-accent font-semibold">{agent?.name || "Nguyễn Minh Anh"}</span>
              {activeReview.transactionId && (
                <> · Giao dịch xác thực: <span className="font-mono text-text-main bg-bg px-1.5 py-0.5 rounded font-bold">{activeReview.transactionId}</span></>
              )}
            </div>
          </div>

          <div className="flex gap-2 shrink-0">
            <button className="px-3.5 py-1.5 bg-success text-white font-semibold rounded text-[11.5px] hover:opacity-90 transition-opacity cursor-pointer">
              ✓ Duyệt
            </button>
            <button className="px-3.5 py-1.5 border border-danger text-danger bg-surface font-semibold rounded text-[11.5px] hover:bg-red-50/30 transition-colors cursor-pointer">
              ✕ Ẩn review
            </button>
          </div>
        </div>

        {/* AI Fraud Detection Reason Box */}
        {activeReview.flagReasons && (
          <div className="p-4 bg-red-50/50 border border-red-200 rounded-lg">
            <div className="flex items-center gap-2 text-danger font-bold font-mono text-[11px] mb-2 tracking-wider">
              <ShieldAlert size={14} /> AI FRAUD DETECTED · RISK SCORE {activeReview.flagScore}%
            </div>
            <div className="text-[12px] text-text-main mb-2">
              Hệ thống phát hiện <strong>{activeReview.flagReasons.length} hành vi bất thường</strong>:
            </div>
            <ul className="list-disc pl-4 space-y-1 text-[11.5px] text-text-2 leading-relaxed">
              {activeReview.flagReasons.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Review Text */}
        <div className="p-4 bg-surface border border-border rounded-lg">
          <div className="text-[11px] text-text-3 font-semibold uppercase tracking-wider mb-2">Nội dung đánh giá</div>
          <p className="text-[13px] text-text-main m-0 leading-relaxed font-medium">
            &quot;{activeReview.content}&quot;
          </p>
        </div>

        {/* Context metadata table */}
        <div className="p-4 bg-surface border border-border rounded-lg">
          <div className="text-[11px] text-text-3 font-semibold uppercase tracking-wider mb-3">Bối cảnh khách hàng</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5 text-[12px]">
            <div className="flex justify-between border-b border-border/50 pb-1.5">
              <span className="text-text-2">KYC Khách hàng</span>
              <span className={`font-semibold ${activeReview.verified ? "text-success" : "text-danger"}`}>
                {activeReview.verified ? "✓ Đã KYC qua VNeID" : "✕ Chưa KYC"}
              </span>
            </div>
            <div className="flex justify-between border-b border-border/50 pb-1.5">
              <span className="text-text-2">Giao dịch mua hàng</span>
              <span className="font-medium text-text-main">{activeReview.transactionId ? "Đã liên kết" : "Không có"}</span>
            </div>
            <div className="flex justify-between border-b border-border/50 pb-1.5">
              <span className="text-text-2">Tuổi thọ tài khoản</span>
              <span className="font-mono text-text-main">{activeReview.verified ? "12 tháng" : "5 ngày"}</span>
            </div>
            <div className="flex justify-between border-b border-border/50 pb-1.5">
              <span className="text-text-2">Đánh giá trước đó</span>
              <span className="font-mono text-text-main">{activeReview.verified ? "18 reviews" : "0"}</span>
            </div>
          </div>
        </div>

        {/* Reply Area */}
        <div className="p-4 bg-surface border border-border rounded-lg">
          <div className="text-[11px] text-text-3 font-semibold uppercase tracking-wider mb-2.5">
            Trả lời công khai của doanh nghiệp
          </div>

          {repliedList[activeReview.id] ? (
            <div className="p-3 bg-accent-soft/40 border border-blue-200 rounded-md">
              <div className="text-[11px] text-accent font-semibold mb-1">↳ Trả lời chính thức · Vừa xong:</div>
              <p className="text-[12.5px] text-text-main m-0 leading-relaxed font-sans">
                {repliedList[activeReview.id]}
              </p>
            </div>
          ) : (
            <>
              <textarea
                value={replyText}
                onChange={e => setReplyText(e.target.value)}
                placeholder="Nhập nội dung phản hồi chính thức từ ban quản trị..."
                className="w-full box-border h-[80px] p-2.5 border border-border rounded-md text-[13px] outline-none focus:border-accent resize-none bg-bg/10"
              />
              <div className="flex justify-between items-center mt-3 flex-wrap gap-2">
                <div className="flex gap-1.5">
                  <button
                    onClick={() => handleApplyTemplate(activeReview.rating <= 3 ? "sorry" : "invite")}
                    className="px-2.5 py-1 border border-border bg-surface text-[11px] text-text-2 rounded hover:bg-bg cursor-pointer transition-colors"
                  >
                    Template mẫu
                  </button>
                  <button
                    onClick={() => handleApplyTemplate("ai")}
                    className="px-2.5 py-1 border border-[#BFDBFE] bg-accent-soft text-[11px] text-accent rounded hover:bg-blue-100 cursor-pointer transition-colors font-medium"
                  >
                    AI gợi ý nhanh
                  </button>
                </div>
                <button
                  onClick={submitReply}
                  className="px-4 py-1.5 bg-accent text-white font-semibold rounded text-[12px] hover:opacity-90 cursor-pointer"
                >
                  Gửi phản hồi
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// 2. Q&A Moderation Panel
function MerchantQAModPanel() {
  const [filter, setFilter] = useState("pending");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [replyInput, setReplyInput] = useState("");

  const MOCK_QUESTIONS = [
    {
      id: "q-1",
      author: "Phan Văn Nam",
      askedAt: "10:14 hôm nay",
      question: "Nhà mẫu Vinhomes Grand Park có mở cửa đón khách tham quan vào ngày lễ 2/9 không hay chỉ mở ngày thường?",
      entityType: "location",
      entityName: "Vinhomes Grand Park Hub",
      answers: []
    },
    {
      id: "q-2",
      author: "Vũ Thị Mai",
      askedAt: "Hôm qua",
      question: "Chị Minh Anh có hỗ trợ làm hồ sơ vay vốn ngân hàng mua nhà trả góp từ xa không, tôi ở Hải Phòng?",
      entityType: "agent",
      entityName: "Nguyễn Minh Anh",
      answers: [
        {
          author: "Nhà Tốt Holdings (Admin)",
          content: "Dạ chào chị Mai, chị Minh Anh và bộ phận pháp lý của Nhà Tốt hỗ trợ làm hồ sơ vay bank online và ký công chứng từ xa 100% ạ. Nhân viên sẽ liên hệ chị hỗ trợ ngay.",
          repliedAt: "18:00 hôm qua"
        }
      ]
    },
    {
      id: "q-3",
      author: "Hoàng Minh Trí",
      askedAt: "14/05/2026",
      question: "Gói bảo hiểm sức khoẻ liên kết bên Vinhomes có giới hạn bệnh viện tuyến quận không shop?",
      entityType: "location",
      entityName: "Nhà Tốt Holdings Q.1",
      answers: []
    }
  ];

  const pending = MOCK_QUESTIONS.filter(q => !q.answers.length && !answers[q.id]);
  const answered = MOCK_QUESTIONS.filter(q => q.answers.length || answers[q.id]);
  const filtered = filter === "pending" ? pending : filter === "answered" ? answered : MOCK_QUESTIONS;

  const handleAISuggest = (questionId: string) => {
    setReplyInput("Chào anh/chị, chi nhánh của Nhà Tốt Holdings vẫn mở cửa phục vụ đón khách tham quan bình thường xuyên suốt các ngày nghỉ lễ ạ. Hân hạnh được đón tiếp quý khách!");
  };

  const handlePostAnswer = (questionId: string) => {
    if (!replyInput.trim()) return;
    setAnswers(prev => ({ ...prev, [questionId]: replyInput }));
    setReplyInput("");
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-5 font-sans">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
        <KPITile label="Tổng câu hỏi" value={String(MOCK_QUESTIONS.length)} subLabel="Nhận từ khách" deltaType="neutral" />
        <KPITile label="Chờ phản hồi" value={String(pending.length)} subLabel="Cần trả lời gấp" deltaType="negative" />
        <KPITile label="Đã hoàn thành" value={String(answered.length)} subLabel={`${Math.round((answered.length / MOCK_QUESTIONS.length) * 100)}% tỷ lệ`} deltaType="positive" />
        <KPITile label="Time-to-reply" value="4.2 giờ" subLabel="Target < 24 giờ" deltaType="positive" />
      </div>

      <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
        <div className="flex gap-1.5">
          {[
            { id: "pending", label: `Chờ trả lời (${pending.length})` },
            { id: "answered", label: `Đã trả lời (${answered.length})` },
            { id: "all", label: "Tất cả" }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-3 py-1.5 text-[11.5px] font-medium border rounded cursor-pointer transition-colors
                ${filter === f.id ? "bg-text-main text-white border-text-main" : "bg-surface text-text-2 border-border hover:bg-bg"}
              `}
            >
              {f.label}
            </button>
          ))}
        </div>
        <button className="px-3.5 py-1.5 bg-accent text-white font-semibold rounded text-[11.5px] hover:opacity-90">
          + Đăng FAQ soạn sẵn
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {filtered.map(q => {
          const hasLocalAnswer = answers[q.id];
          return (
            <div key={q.id} className="p-4 border border-border rounded-lg hover:border-border-strong transition-colors text-left">
              <div className="flex gap-2 items-center mb-1.5 flex-wrap">
                <span className="font-bold text-[13.5px] text-text-main">{q.author}</span>
                <span className="font-mono text-[10.5px] text-text-3">{q.askedAt}</span>
                <Badge kind={q.entityType === "location" ? "kyc" : "license"} className="text-[9px]">
                  {q.entityType === "location" ? "Địa điểm" : "Agent"} · {q.entityName}
                </Badge>
              </div>
              <p className="text-[13.5px] text-text-main m-0 leading-relaxed font-medium mb-3">
                {q.question}
              </p>

              {q.answers.length > 0 && (
                <div className="pl-3.5 border-l-2 border-accent/40 bg-accent-soft/30 p-2.5 rounded-r">
                  <div className="text-[11px] font-bold text-accent mb-0.5">
                    ↳ {q.answers[0].author} · {q.answers[0].repliedAt}
                  </div>
                  <p className="text-[12.5px] text-text-2 m-0 leading-relaxed">
                    {q.answers[0].content}
                  </p>
                </div>
              )}

              {hasLocalAnswer && (
                <div className="pl-3.5 border-l-2 border-success/40 bg-success-soft/30 p-2.5 rounded-r">
                  <div className="text-[11px] font-bold text-success mb-0.5">
                    ↳ Nhà Tốt Admin · Vừa xong
                  </div>
                  <p className="text-[12.5px] text-text-2 m-0 leading-relaxed">
                    {hasLocalAnswer}
                  </p>
                </div>
              )}

              {!q.answers.length && !hasLocalAnswer && (
                <div className="mt-3.5 p-3.5 bg-bg rounded-lg border border-border flex flex-col md:flex-row gap-3">
                  <textarea
                    value={replyInput}
                    onChange={e => setReplyInput(e.target.value)}
                    placeholder="Soạn nội dung phản hồi chính thức gửi cho khách hàng..."
                    className="flex-1 box-border min-h-[50px] p-2 border border-border rounded text-[12.5px] outline-none focus:border-accent bg-surface resize-y"
                  />
                  <div className="flex md:flex-col gap-2 justify-end shrink-0">
                    <button
                      onClick={() => handlePostAnswer(q.id)}
                      className="px-3.5 py-1.5 bg-accent text-white font-semibold rounded text-[11.5px] hover:opacity-90 cursor-pointer"
                    >
                      Đăng câu trả lời
                    </button>
                    <button
                      onClick={() => handleAISuggest(q.id)}
                      className="px-3.5 py-1.5 border border-[#BFDBFE] bg-accent-soft text-accent font-semibold rounded text-[11px] hover:bg-blue-100 cursor-pointer"
                    >
                      AI gợi ý câu trả lời
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 3. Posts Composer & History Panel
interface Post {
  id: string;
  title: string;
  type: string;
  cover: string;
  views: number;
  clicks: number;
  publishedAt: string;
  validUntil?: string;
}

function MerchantPostsPanel() {
  const [showCompose, setShowCompose] = useState(false);
  const [postType, setPostType] = useState("offer");
  const [posts, setPosts] = useState<Post[]>([
    { id: "post-1", title: "Giảm trực tiếp 100 triệu cho khách hàng cọc dự án Vinhomes Grand Park trong tháng này", type: "offer", cover: "linear-gradient(135deg, #1e3a8a, #3b82f6)", views: 1248, clicks: 84, publishedAt: "2 ngày trước", validUntil: "31/05/2026" },
    { id: "post-2", title: "Nhà Tốt Holdings chính thức khai trương văn phòng giao dịch thứ 3 tại Quận 7", type: "update", cover: "linear-gradient(135deg, #0f766e, #14b8a6)", views: 840, clicks: 32, publishedAt: "5 ngày trước" },
    { id: "post-3", title: "Event: Workshop hướng dẫn mua nhà trả góp an toàn tài chính 2026", type: "event", cover: "linear-gradient(135deg, #6d28d9, #8b5cf6)", views: 2150, clicks: 142, publishedAt: "12/05/2026", validUntil: "24/05/2026" }
  ]);

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [cta, setCta] = useState("Xem chi tiết");

  const totalViews = posts.reduce((sum, p) => sum + p.views, 0);
  const totalClicks = posts.reduce((sum, p) => sum + p.clicks, 0);
  const averageCtr = totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(1) : "0.0";

  const handleCreatePost = () => {
    if (!title.trim()) return;
    const newPost: Post = {
      id: `post-${Date.now()}`,
      title,
      type: postType,
      cover: postType === "offer"
        ? "linear-gradient(135deg, #1e3a8a, #3b82f6)"
        : postType === "event"
          ? "linear-gradient(135deg, #6d28d9, #8b5cf6)"
          : "linear-gradient(135deg, #0f766e, #14b8a6)",
      views: 0,
      clicks: 0,
      publishedAt: "Vừa xong",
      validUntil: "31/05/2026"
    };
    setPosts([newPost, ...posts]);
    setTitle("");
    setDesc("");
    setShowCompose(false);
  };

  return (
    <div className="flex flex-col gap-5 font-sans text-left">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPITile label="Số bài viết" value={String(posts.length)} subLabel="Đã xuất bản" deltaType="neutral" />
        <KPITile label="Reach tổng" value={fmtNum(totalViews)} subLabel="Lượt xem bài" deltaType="positive" />
        <KPITile label="Tương tác (Clicks)" value={fmtNum(totalClicks)} subLabel="Click vào nút CTA" deltaType="positive" />
        <KPITile label="CTR trung bình" value={`${averageCtr}%`} subLabel="Benchmark SME: 2.4%" deltaType="positive" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        {/* Left Side: Post List */}
        <div className="bg-surface border border-border rounded-lg p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-[14.5px] text-text-main m-0">Bài đăng đã xuất bản</h3>
            {!showCompose && (
              <button
                onClick={() => setShowCompose(true)}
                className="px-3 py-1.5 bg-accent text-white font-semibold text-[11.5px] rounded hover:opacity-90 cursor-pointer"
              >
                + Soạn bài mới
              </button>
            )}
          </div>

          <div className="flex flex-col gap-3">
            {posts.map(p => (
              <div key={p.id} className="p-3 border border-border rounded-lg flex gap-3.5 items-center hover:border-border-strong transition-colors">
                <div className="w-14 h-14 rounded-md shrink-0" style={{ background: p.cover }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge kind={p.type === "offer" ? "top" : p.type === "event" ? "license" : "kyc"} className="text-[8px] uppercase">
                      {p.type}
                    </Badge>
                    {p.validUntil && <span className="text-[10px] text-text-3 font-mono">Đến {p.validUntil}</span>}
                  </div>
                  <div className="text-[13px] font-bold text-text-main leading-snug truncate">
                    {p.title}
                  </div>
                  <div className="flex gap-3 text-[10.5px] text-text-3 font-mono mt-1.5">
                    <span>{p.publishedAt}</span>
                    <span>·</span>
                    <span>{fmtNum(p.views)} views</span>
                    <span>·</span>
                    <span>{p.clicks} clicks</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Compose or Schedule */}
        <div className="bg-surface border border-border rounded-lg p-5">
          {showCompose ? (
            <div className="flex flex-col gap-4">
              <h3 className="font-bold text-[14.5px] text-text-main m-0">Tạo bài đăng marketing mới</h3>

              <div>
                <div className="text-[12px] font-semibold text-text-main mb-1.5">Loại bài đăng</div>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: "offer", label: "Ưu đãi", icon: "🎁" },
                    { id: "update", label: "Tin tức", icon: "📢" },
                    { id: "event", label: "Sự kiện", icon: "📅" },
                    { id: "menu", label: "Sản phẩm", icon: "🍽" }
                  ].map(t => (
                    <button
                      key={t.id}
                      onClick={() => setPostType(t.id)}
                      className={`py-2 text-[11px] font-semibold rounded border flex flex-col items-center gap-1 cursor-pointer transition-colors
                        ${postType === t.id ? "bg-accent-soft border-accent text-accent" : "bg-surface border-border text-text-2 hover:bg-bg"}
                      `}
                    >
                      <span className="text-[16px]">{t.icon}</span>
                      <span>{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <Field label="Tiêu đề bài đăng" required hint="Ngắn gọn, hấp dẫn, tối đa 80 ký tự">
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Vd: Ưu đãi tri ân khách hàng - Tặng gói nội thất 50 triệu"
                  className="w-full box-border h-[36px] px-3 border border-border rounded-md text-[13px] text-text-main outline-none focus:border-accent bg-surface"
                />
              </Field>

              <Field label="Nội dung chi tiết" required>
                <textarea
                  value={desc}
                  onChange={e => setDesc(e.target.value)}
                  placeholder="Viết mô tả ngắn gọn về sản phẩm, dịch vụ hoặc chương trình ưu đãi của bạn..."
                  className="w-full box-border h-[80px] p-2.5 border border-border rounded-md text-[13px] text-text-main outline-none focus:border-accent resize-none bg-surface"
                />
              </Field>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Nút kêu gọi hành động (CTA)">
                  <select
                    value={cta}
                    onChange={e => setCta(e.target.value)}
                    className="w-full box-border h-[36px] px-3 border border-border rounded-md text-[13px] text-text-main bg-surface outline-none"
                  >
                    <option>Đặt lịch ngay</option>
                    <option>Liên hệ tư vấn</option>
                    <option>Xem chi tiết</option>
                    <option>Mua ngay</option>
                  </select>
                </Field>

                <Field label="Hạn áp dụng" hint="Bài viết tự ẩn khi hết hạn">
                  <input
                    type="text"
                    defaultValue="31/05/2026"
                    className="w-full box-border h-[36px] px-3 border border-border rounded-md text-[13px] text-text-main outline-none font-mono bg-surface"
                  />
                </Field>
              </div>

              <div className="flex gap-2 justify-end mt-2">
                <button
                  onClick={() => setShowCompose(false)}
                  className="px-4 py-2 border border-border rounded text-[12px] hover:bg-bg cursor-pointer font-medium"
                >
                  Lưu nháp
                </button>
                <button
                  onClick={handleCreatePost}
                  className="px-5 py-2 bg-accent text-white font-semibold rounded text-[12px] hover:opacity-90 cursor-pointer"
                >
                  Đăng ngay
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <h3 className="font-bold text-[14.5px] text-text-main m-0">Hoạt động chiến dịch 30 ngày</h3>
              <div className="flex flex-col gap-3">
                {[
                  { name: "Event: Ra mắt Grand Park Q.9", schedule: "Lên lịch: 25/05 · 14:00" },
                  { name: "Cập nhật bảng giá Landmark 81", schedule: "Lên lịch: 28/05 · 09:00" }
                ].map((s, idx) => (
                  <div key={idx} className="p-3 bg-bg border border-border rounded-md flex justify-between items-center text-[12px]">
                    <span className="font-semibold text-text-main">{s.name}</span>
                    <span className="font-mono text-text-3">{s.schedule}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <div className="font-mono text-[9px] text-text-3 font-semibold uppercase tracking-wider mb-2">
                  Top tương tác nhiều nhất
                </div>
                <div className="space-y-2">
                  {posts.slice(0, 2).map((p, idx) => (
                    <div key={idx} className="flex justify-between items-center text-[12px] bg-stone-50 p-2.5 rounded border border-border/60">
                      <span className="font-medium text-text-main truncate max-w-[200px]">{p.title}</span>
                      <span className="font-mono text-accent font-semibold">{p.clicks} clicks</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 4. Agents Network Panel
function MerchantAgentsPanel() {
  const brandAgents = AGENTS.filter(a => a.brand === "nhatot");

  return (
    <div className="bg-surface border border-border rounded-lg p-5 font-sans text-left">
      <div className="flex justify-between items-baseline mb-4 flex-wrap gap-2">
        <div>
          <h3 className="font-bold text-[15px] text-text-main m-0">Đội ngũ chuyên viên tư vấn</h3>
          <p className="text-[12px] text-text-2 mt-0.5">Danh sách {brandAgents.length} agents trực thuộc Nhà Tốt Holdings</p>
        </div>
        <button className="px-3.5 py-1.5 bg-accent text-white font-semibold text-[11.5px] rounded hover:opacity-90">
          + Mời agent mới
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {brandAgents.map(a => (
          <div key={a.id} className="p-4 border border-border rounded-lg flex gap-4 items-center hover:border-border-strong transition-colors">
            <div
              className="w-12 h-12 rounded-lg text-white flex items-center justify-center font-bold text-[17px] shrink-0"
              style={{ backgroundColor: a.avatarColor }}
            >
              {a.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-[13.5px] text-text-main truncate">{a.name}</span>
                {a.verified && <VerifiedDot />}
              </div>
              <div className="text-[11.5px] text-text-2 mt-0.5 truncate">{a.title}</div>
              <div className="flex gap-3 text-[10.5px] text-text-3 font-mono mt-2">
                <span>⏱ Reply: {a.responseTime}</span>
                <span>·</span>
                <span>⚡ Rate: {a.responseRate}%</span>
                <span>·</span>
                <span>⭐ {a.rating}</span>
              </div>
            </div>
            <button className="px-2.5 py-1.5 border border-border bg-surface text-text-2 hover:text-text-main text-[11px] rounded hover:bg-bg transition-colors shrink-0">
              Quản lý
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// 5. Locations Panel
function MerchantLocationsPanel() {
  const brandLocs = LOCATIONS.filter(l => l.brand === "nhatot");

  return (
    <div className="bg-surface border border-border rounded-lg p-5 font-sans text-left">
      <div className="flex justify-between items-baseline mb-4 flex-wrap gap-2">
        <div>
          <h3 className="font-bold text-[15px] text-text-main m-0">Chi nhánh & Văn phòng giao dịch</h3>
          <p className="text-[12px] text-text-2 mt-0.5">Có {brandLocs.length} locations hoạt động chuẩn LocalBusiness</p>
        </div>
        <button className="px-3.5 py-1.5 bg-accent text-white font-semibold text-[11.5px] rounded hover:opacity-90">
          + Thêm location
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {brandLocs.map(l => (
          <div key={l.id} className="p-3.5 border border-border rounded-lg flex flex-col md:flex-row justify-between md:items-center gap-3 hover:border-border-strong transition-colors">
            <div className="flex gap-3 items-center">
              <div className="w-10 h-10 rounded-md shrink-0 flex items-center justify-center text-[18px]" style={{ backgroundColor: l.primaryPhotoBg }}>
                📍
              </div>
              <div>
                <div className="text-[13.5px] font-bold text-text-main">{l.name}</div>
                <div className="text-[11.5px] text-text-2 mt-0.5">Địa chỉ: {l.address}</div>
              </div>
            </div>
            <div className="flex items-center gap-4.5 shrink-0 self-end md:self-center">
              <span className="font-mono text-[11px] text-text-3 hidden lg:inline">{l.coords}</span>
              <Badge kind={l.openNow ? "verified" : "neutral"} className="text-[9px]">
                {l.openNow ? "● Đang mở cửa" : "Đóng cửa"}
              </Badge>
              <button className="px-2.5 py-1 border border-border bg-surface text-text-2 text-[11px] rounded hover:bg-bg">
                Sửa
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 6. Products Management Panel
function MerchantProductsPanel() {
  const brandProducts = PRODUCTS_EXT.filter(p => p.brand === "nhatot");

  return (
    <div className="bg-surface border border-border rounded-lg p-5 font-sans text-left">
      <div className="flex justify-between items-baseline mb-4 flex-wrap gap-2">
        <div>
          <h3 className="font-bold text-[15px] text-text-main m-0">Sản phẩm phân phối</h3>
          <p className="text-[12px] text-text-2 mt-0.5">Quản lý {brandProducts.length} căn hộ/gói dịch vụ đang niêm yết</p>
        </div>
        <button className="px-3.5 py-1.5 bg-accent text-white font-semibold text-[11.5px] rounded hover:opacity-90">
          + Thêm sản phẩm
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-border text-[10px] text-text-3 font-mono uppercase text-left">
              <th className="py-2.5 px-3">TÊN BẤT ĐỘNG SẢN</th>
              <th className="py-2.5 px-3">DỰ ÁN / KHU VỰC</th>
              <th className="py-2.5 px-3">DIỆN TÍCH</th>
              <th className="py-2.5 px-3">MỨC GIÁ</th>
              <th className="py-2.5 px-3">TRẠNG THÁI</th>
              <th className="py-2.5 px-3 text-right">HÀNH ĐỘNG</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-[12.5px]">
            {brandProducts.map(p => (
              <tr key={p.id} className="hover:bg-bg/40 transition-colors">
                <td className="py-3 px-3 font-bold text-text-main">{p.name}</td>
                <td className="py-3 px-3 text-text-2">{p.location}</td>
                <td className="py-3 px-3 font-mono text-text-2">{p.area || "—"}</td>
                <td className="py-3 px-3 font-mono font-bold text-text-main">{p.price}</td>
                <td className="py-3 px-3">
                  <Badge kind={p.status === "Đang bán" || p.status === "Đang mở bán" ? "verified" : "neutral"} className="text-[9px]">
                    {p.status}
                  </Badge>
                </td>
                <td className="py-3 px-3 text-right">
                  <button className="px-2.5 py-1 border border-border bg-surface text-text-2 hover:text-text-main text-[11px] rounded hover:bg-bg">
                    Sửa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 7. Brands Management Panel
function MerchantBrandsMgmtPanel() {
  const [mapped, setMapped] = useState<string[]>(["vinhomes"]);

  const toggleMapping = (id: string) => {
    setMapped(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-5 font-sans text-left">
      <div className="mb-4">
        <h3 className="font-bold text-[15px] text-text-main m-0">Quản lý thương hiệu (Brands)</h3>
        <p className="text-[12px] text-text-2 mt-0.5">
          Quản lý các thương hiệu riêng do doanh nghiệp sở hữu và mapping liên kết platform brands có sẵn.
        </p>
      </div>

      <div className="mb-5.5">
        <div className="text-[12px] font-bold text-text-main uppercase tracking-wider mb-2.5">
          Thương hiệu riêng của doanh nghiệp
        </div>
        <div className="p-4 border border-border rounded-lg flex items-center gap-3.5 bg-bg/10 justify-between">
          <div className="flex gap-3 items-center">
            <div className="w-10 h-10 rounded bg-gradient-to-br from-[#1e5a8a] to-[#2a7fb8] text-white flex items-center justify-center font-bold text-[14px]">
              NT
            </div>
            <div>
              <div className="text-[13.5px] font-bold text-text-main">Nhà Tốt Holdings</div>
              <div className="text-[11.5px] text-text-2 mt-0.5">Thương hiệu riêng · Thành lập 2014</div>
            </div>
          </div>
          <button className="px-3 py-1.5 border border-border bg-surface text-[12px] font-medium rounded hover:bg-bg">
            Chỉnh sửa profile brand
          </button>
        </div>
      </div>

      <div>
        <div className="text-[12px] font-bold text-text-main uppercase tracking-wider mb-2.5">
          Mapping Platform Brands (Đồng bộ danh mục chính thức)
        </div>
        <div className="flex flex-col gap-2.5">
          {[
            { id: "vinhomes", name: "Vinhomes", desc: "Tập đoàn Vingroup · Dự án KĐT Vinhomes Grand Park, Ocean Park...", cover: "linear-gradient(135deg, #1c2c5b 0%, #2a3f7d 100%)" },
            { id: "apple", name: "Apple", desc: "Resell sản phẩm iPhone, iPad, Macbook chính hãng", cover: "linear-gradient(135deg, #1C1917 0%, #57534E 100%)" }
          ].map(pb => {
            const isLinked = mapped.includes(pb.id);
            return (
              <div
                key={pb.id}
                className={`p-3.5 border rounded-lg flex items-center justify-between transition-colors
                  ${isLinked ? "border-accent bg-accent-soft/20" : "border-border hover:border-border-strong"}
                `}
              >
                <div className="flex gap-3 items-center">
                  <div
                    className="w-10 h-10 rounded text-white flex items-center justify-center font-mono font-bold text-[14px]"
                    style={{ background: pb.cover }}
                  >
                    {pb.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-[13px] font-bold text-text-main flex items-center gap-1.5">
                      {pb.name}
                      <Badge kind="verified" className="text-[8px]">PLATFORM</Badge>
                    </div>
                    <div className="text-[11.5px] text-text-2 mt-0.5">{pb.desc}</div>
                  </div>
                </div>
                <button
                  onClick={() => toggleMapping(pb.id)}
                  className={`px-3 py-1.5 rounded text-[11.5px] font-semibold cursor-pointer transition-colors
                    ${isLinked ? "bg-accent-soft text-accent border border-[#BFDBFE] hover:bg-blue-100" : "bg-accent text-white hover:opacity-90"}
                  `}
                >
                  {isLinked ? "✓ Đã liên kết" : "Liên kết +"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// 8. Workspace Members Panel
function MerchantMembersPanel() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Agent");
  const [members, setMembers] = useState([
    { name: "Phạm Quân (Bạn)", email: "quan.pham@nhatot.vn", role: "Owner", active: "Đang hoạt động", avatar: "Q" },
    { name: "Nguyễn Minh Anh", email: "minhanh@nhatot.vn", role: "Agent", active: "Đang hoạt động", avatar: "MA" },
    { name: "Lê Văn Đức", email: "vanduc@nhatot.vn", role: "Agent", active: "Đang hoạt động", avatar: "VD" }
  ]);

  const handleInvite = () => {
    if (!email.trim() || !email.includes("@")) return;
    setMembers([
      ...members,
      { name: "Chờ chấp nhận", email: email.trim(), role, active: "Đã gửi lời mời", avatar: "?" }
    ]);
    setEmail("");
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-5 font-sans text-left">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 items-start">
        {/* Left: Members Table */}
        <div>
          <h3 className="font-bold text-[15px] text-text-main mb-4 m-0">Quản lý thành viên workspace</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border text-[10px] text-text-3 font-mono uppercase text-left">
                  <th className="py-2 px-2.5">THÀNH VIÊN</th>
                  <th className="py-2 px-2.5">EMAIL</th>
                  <th className="py-2 px-2.5">VAI TRÒ</th>
                  <th className="py-2 px-2.5">TRẠNG THÁI</th>
                  <th className="py-2 px-2.5 text-right">THAY ĐỔI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-[12.5px]">
                {members.map((m, idx) => (
                  <tr key={idx} className="hover:bg-bg/40 transition-colors">
                    <td className="py-3 px-2.5 font-bold text-text-main flex items-center gap-2">
                      <div className="w-6.5 h-6.5 rounded-full bg-accent/10 text-accent font-bold text-[10px] flex items-center justify-center shrink-0">
                        {m.avatar}
                      </div>
                      <span>{m.name}</span>
                    </td>
                    <td className="py-3 px-2.5 font-mono text-text-2">{m.email}</td>
                    <td className="py-3 px-2.5 text-text-main font-medium">{m.role}</td>
                    <td className="py-3 px-2.5">
                      <Badge kind={m.active === "Đang hoạt động" ? "verified" : "neutral"} className="text-[9px]">
                        {m.active}
                      </Badge>
                    </td>
                    <td className="py-3 px-2.5 text-right">
                      {m.role !== "Owner" && (
                        <button className="text-text-3 hover:text-red-500 hover:underline">Xóa</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Invite Form */}
        <div className="bg-bg border border-border p-4 rounded-lg flex flex-col gap-4">
          <div className="font-bold text-[13.5px] text-text-main">Mời thành viên mới</div>
          <Field label="Địa chỉ email nhận lời mời" required>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Vd: agent@nhatot.vn"
              className="w-full box-border h-[34px] px-2.5 border border-border rounded text-[12.5px] bg-surface outline-none focus:border-accent font-mono"
            />
          </Field>
          <Field label="Vai trò phân quyền">
            <select
              value={role}
              onChange={e => setRole(e.target.value)}
              className="w-full box-border h-[34px] px-2 border border-border rounded text-[12px] bg-surface outline-none"
            >
              <option value="Agent">Agent (Đọc & quản lý bài đăng của mình)</option>
              <option value="Admin">Admin (Quản trị toàn bộ danh mục chi nhánh)</option>
            </select>
          </Field>
          <button
            onClick={handleInvite}
            className="w-full py-2 bg-accent text-white font-semibold text-[12px] rounded hover:opacity-90 cursor-pointer"
          >
            Gửi lời mời tham gia
          </button>
        </div>
      </div>
    </div>
  );
}

// 9. Schema SEO Health Diagnostics Panel
function MerchantSchemaHealthPanel() {
  return (
    <div className="bg-surface border border-border rounded-lg p-5 font-sans text-left">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5.5">
        <div className="p-4 bg-success-soft/30 border border-success/20 rounded-lg text-center">
          <div className="text-[12px] font-bold text-success uppercase tracking-wider">Rich Results Score</div>
          <div className="text-[32px] font-mono font-bold text-success mt-1">98%</div>
          <div className="text-[11px] text-text-2 mt-0.5">12/12 Locations đạt chuẩn Schema</div>
        </div>
        <div className="p-4 bg-success-soft/30 border border-success/20 rounded-lg text-center">
          <div className="text-[12px] font-bold text-success uppercase tracking-wider">NAP Consistency</div>
          <div className="text-[32px] font-mono font-bold text-success mt-1">100%</div>
          <div className="text-[11px] text-text-2 mt-0.5">Tên, Sđt, Địa chỉ khớp Google Maps</div>
        </div>
        <div className="p-4 bg-brand-purple-soft border border-brand-purple/20 rounded-lg text-center">
          <div className="text-[12px] font-bold text-brand-purple uppercase tracking-wider">Structured Data Status</div>
          <div className="text-[32px] font-mono font-bold text-brand-purple mt-1">Valid</div>
          <div className="text-[11px] text-text-2 mt-0.5">0 lỗi đỏ · 0 cảnh báo màu cam</div>
        </div>
      </div>

      <div className="mb-4">
        <h3 className="font-bold text-[14px] text-text-main m-0 uppercase tracking-wider">Bảng chẩn đoán chi tiết Structured Data</h3>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-border text-[10px] text-text-3 font-mono uppercase text-left">
                <th className="py-2.5 px-2">ĐỐI TƯỢNG SCHEMA</th>
                <th className="py-2.5 px-2">URL MAPPING</th>
                <th className="py-2.5 px-2">RICH RESULTS TYPE</th>
                <th className="py-2.5 px-2">GOOGLE INDEX</th>
                <th className="py-2.5 px-2 text-right">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[12.5px] font-mono">
              {[
                { obj: "Brand Profile", url: "thodia.vn/brand/nhatot", type: "Organization", index: "Đã index", status: "Valid ✓", color: "text-success bg-success-soft border-success/10" },
                { obj: "Chi nhánh Q.1", url: "thodia.vn/location/nhatot-q1", type: "LocalBusiness", index: "Đã index", status: "Valid ✓", color: "text-success bg-success-soft border-success/10" },
                { obj: "Agent Minh Anh", url: "thodia.vn/agent/minhanh", type: "Person", index: "Đã index", status: "Valid ✓", color: "text-success bg-success-soft border-success/10" },
                { obj: "Căn hộ Vinhomes 2PN", url: "thodia.vn/product/p101", type: "RealEstateAgent/Product", index: "Đã index", status: "Valid ✓", color: "text-success bg-success-soft border-success/10" }
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-bg/40 transition-colors">
                  <td className="py-3 px-2 font-sans font-bold text-text-main">{row.obj}</td>
                  <td className="py-3 px-2 text-accent hover:underline cursor-pointer">{row.url}</td>
                  <td className="py-3 px-2 text-text-2">{row.type}</td>
                  <td className="py-3 px-2 text-text-2 font-sans">{row.index}</td>
                  <td className="py-3 px-2 text-right">
                    <span className={`px-2 py-0.5 rounded border font-sans text-[10px] font-semibold ${row.color}`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// 10. Billing Panel
function MerchantBillingPanel() {
  const MOCK_INVOICES = [
    { id: "INV-9941", date: "01/05/2026", package: "Growth Plan - SME", amount: "₫990,000", method: "Mastercard **4124", status: "Đã thanh toán" },
    { id: "INV-9820", date: "01/04/2026", package: "Growth Plan - SME", amount: "₫990,000", method: "Mastercard **4124", status: "Đã thanh toán" },
    { id: "INV-9694", date: "01/03/2026", package: "Growth Plan - SME", amount: "₫990,000", method: "Mastercard **4124", status: "Đã thanh toán" }
  ];

  return (
    <div className="bg-surface border border-border rounded-lg p-5 font-sans text-left">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 items-start mb-6">
        {/* Package info */}
        <div className="p-4 border border-border rounded-lg flex flex-col justify-between h-full">
          <div>
            <div className="flex justify-between items-start">
              <div>
                <span className="font-mono text-[9px] text-accent bg-accent-soft px-2 py-0.5 rounded font-bold tracking-wider uppercase">
                  Gói dịch vụ hiện tại
                </span>
                <h3 className="text-[18px] font-bold text-text-main mt-1.5 mb-1 m-0">Growth Plan (SME Package)</h3>
                <p className="text-[12.5px] text-text-2 m-0">
                  Chu kỳ gia hạn tiếp theo: <strong>01/06/2026</strong> (còn 12 ngày)
                </p>
              </div>
              <div className="text-right">
                <div className="text-[22px] font-mono font-bold text-text-main">₫990,000</div>
                <div className="text-[11px] text-text-3">/ tháng</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-border/60 text-[12.5px]">
              <div>
                <span className="text-text-3">Giới hạn Locations:</span>
                <span className="font-bold text-text-main ml-1.5">12 / 20 locations</span>
              </div>
              <div>
                <span className="text-text-3">Giới hạn Agents:</span>
                <span className="font-bold text-text-main ml-1.5">3 / 50 agents</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2.5 mt-5">
            <button className="px-4 py-2 bg-accent text-white font-semibold text-[12px] rounded hover:opacity-90">
              Nâng cấp gói dịch vụ
            </button>
            <button className="px-4 py-2 border border-border bg-surface text-text-2 text-[12px] font-medium rounded hover:bg-bg">
              Thay đổi chu kỳ thanh toán
            </button>
          </div>
        </div>

        {/* Credit Card info */}
        <div className="p-4 bg-bg border border-border rounded-lg flex flex-col gap-3">
          <div className="font-bold text-[13.5px] text-text-main">Phương thức thanh toán</div>
          <div className="p-3 bg-surface border border-border rounded-md flex items-center justify-between">
            <div className="flex gap-2.5 items-center">
              <span className="text-[20px]">💳</span>
              <div>
                <div className="text-[12px] font-bold text-text-main">Mastercard kết thúc bằng 4124</div>
                <div className="text-[10px] text-text-3 font-mono mt-0.5">Exp: 12/2029</div>
              </div>
            </div>
            <button className="text-[11px] text-accent font-semibold hover:underline">Sửa</button>
          </div>
          <button className="w-full py-1.5 border border-border bg-surface text-text-2 hover:text-text-main text-[11px] font-medium rounded hover:bg-bg transition-colors">
            + Thêm thẻ tín dụng khác
          </button>
        </div>
      </div>

      <div>
        <h3 className="font-bold text-[14px] text-text-main m-0 uppercase tracking-wider mb-3">
          Lịch sử hóa đơn giao dịch
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-border text-[10px] text-text-3 font-mono uppercase text-left">
                <th className="py-2.5 px-2">MÃ HÓA ĐƠN</th>
                <th className="py-2.5 px-2">NGÀY GIA HẠN</th>
                <th className="py-2.5 px-2">CHI TIẾT GÓI</th>
                <th className="py-2.5 px-2">SỐ TIỀN THU</th>
                <th className="py-2.5 px-2">NGUỒN THU</th>
                <th className="py-2.5 px-2 text-right">TẢI VỀ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[12.5px] font-mono">
              {MOCK_INVOICES.map(inv => (
                <tr key={inv.id} className="hover:bg-bg/40 transition-colors">
                  <td className="py-3 px-2 font-sans font-bold text-accent">{inv.id}</td>
                  <td className="py-3 px-2 text-text-2">{inv.date}</td>
                  <td className="py-3 px-2 text-text-2 font-sans">{inv.package}</td>
                  <td className="py-3 px-2 font-bold text-text-main">{inv.amount}</td>
                  <td className="py-3 px-2 text-text-2 font-sans">{inv.method}</td>
                  <td className="py-3 px-2 text-right font-sans">
                    <button className="text-accent font-semibold hover:underline">Tải PDF Receipt</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

