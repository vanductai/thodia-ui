"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ORDERS, AGENTS, PRODUCTS_EXT, BRANDS, ORDER_STATUS, SHARED_ORDER_PERSPECTIVES } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default function OrderDetailPage({ params }: Props) {
  const [perspective, setPerspective] = useState<"agent" | "merchant">("agent");
  const { id: orderId } = React.use(params);
  
  const order = ORDERS.find(o => o.id === orderId) || ORDERS[0];
  const agent = AGENTS.find(a => a.id === order.agentId);
  const product = PRODUCTS_EXT.find(p => p.id === order.productId);
  const brand = order.brand ? BRANDS[order.brand as string] : null;
  const persp = (SHARED_ORDER_PERSPECTIVES as any)[order.id]?.[perspective + "View"] || { highlight: "—", value: "—", subValue: "—", nextAction: "—" };
  const isAgent = perspective === "agent";

  return (
    <div className="flex-1 overflow-y-auto bg-bg flex justify-center w-full">
      <div className="w-full max-w-[1130px] bg-bg min-h-full border-x border-border flex flex-col font-sans">
      {/* Perspective Toggle Bar */}
      <div className={`px-7 py-2.5 flex items-center gap-3 shrink-0 text-white ${isAgent ? "bg-[#1e5a8a]" : "bg-[#5B21B6]"}`}>
        <span className="font-mono text-[10px] font-bold tracking-[1.2px] opacity-85">GÓC NHÌN · {isAgent ? "AGENT" : "MERCHANT"}</span>
        <span className="flex-1 text-[12px] opacity-95">
          Đơn hàng này cũng xuất hiện trong {isAgent ? "Nhà Tốt Holdings workspace · tab Đơn hàng" : "agent " + agent?.name + " · profile Đơn hàng"}. KPI hiển thị khác nhau theo vai trò.
        </span>
        <button 
          onClick={() => setPerspective(isAgent ? "merchant" : "agent")}
          className="font-mono text-[10px] text-white opacity-90 px-2 py-1 border border-white/30 rounded-[3px] tracking-[0.5px] bg-transparent cursor-pointer hover:bg-white/10 transition-colors"
        >
          {isAgent ? "Đổi sang Merchant" : "Đổi sang Agent"}
        </button>
      </div>

      {/* Breadcrumb */}
      <div className="px-7 py-3.5 border-b border-border bg-surface text-[12px] text-text-2 flex items-center shrink-0">
        <Link href="/w/orders" className="hover:text-text-main transition-colors">
          Đơn hàng
        </Link>
        <span className="mx-2 text-text-3">/</span>
        <span className="font-mono text-text-main font-semibold">{order.id}</span>
      </div>

      {/* Hero */}
      <div className="px-7 pt-6">
        <div className="bg-surface border border-border rounded-[10px] p-6">
          <div className="flex justify-between items-start mb-4.5">
            <div>
              <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1px] mb-1">{order.id} · {order.date} · {order.time}</div>
              <h1 className="m-0 text-[24px] font-bold text-text-main tracking-[-0.5px] hover:text-accent transition-colors">
                {product ? (
                  <Link href={`/product/${product.id}`} className="decoration-transparent">
                    {order.product}
                  </Link>
                ) : (
                  order.product
                )}
              </h1>
              <div className="text-[13px] text-text-2 mt-1">
                Khách: <strong className="text-text-main">{order.customer}</strong> · {order.customerPhone} · Kênh {order.channel}
              </div>
            </div>
            <div className="flex gap-1.5">
              <Badge kind="verified">{(ORDER_STATUS as any)[order.status]?.label}</Badge>
            </div>
          </div>

          <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] pt-4.5 border-t border-border gap-0">
            <div className="pr-6 border-r border-border">
              <div className={`font-mono text-[10px] font-bold tracking-[0.8px] uppercase mb-1.5 ${isAgent ? "text-[#1e5a8a]" : "text-[#5B21B6]"}`}>
                ★ {persp.highlight}
              </div>
              <div className="text-[32px] font-bold text-text-main tracking-[-0.8px]">{persp.value}</div>
              <div className="text-[12px] text-text-2 mt-1">{persp.subValue}</div>
            </div>
            <Kpi label="Tổng giá trị" value={order.amount.replace(/\.000\.000\.000/, "B").replace(/\.000\.000/, "M")} sub="Đã ký HĐ cọc" />
            <Kpi label={isAgent ? "Brand bán" : "Agent"} value={isAgent ? brand?.name.split(" ")[0] || "—" : agent?.name.split(" ").slice(-1)[0] || "—"} sub={isAgent ? brand?.industry : agent?.title} />
            <Kpi label="Trạng thái" value={(ORDER_STATUS as any)[order.status]?.label} sub={persp.nextAction} highlight last />
          </div>
        </div>
      </div>

      {/* Content Split */}
      <div className="px-7 py-5 pb-7 grid grid-cols-[1fr_320px] gap-5">
        <div className="flex flex-col gap-4">
          {isAgent ? <AgentActions /> : <MerchantActions />}

          <Card title="Timeline · cùng dữ liệu · 2 góc nhìn">
            <div className="relative pl-6">
              <div className="absolute left-[7px] top-1.5 bottom-1.5 w-0.5 bg-border" />
              {[
                { t: "12/05 · 14:22", who: "Khách Trần Văn Khải", action: "Submit lead qua profile agent Minh Anh", scope: "both" },
                { t: "12/05 · 14:35", who: agent?.name, action: "Phản hồi · hẹn xem nhà T7", scope: "agent" },
                { t: "13/05 · 10:18", who: agent?.name, action: "Đưa khách xem 3 căn Vinhomes Golden River", scope: "agent" },
                { t: "13/05 · 16:42", who: agent?.name, action: "Khách chốt căn 2PN view sông · gửi báo giá", scope: "agent" },
                { t: "14/05 · 09:14", who: "System · Nhà Tốt", action: "Hợp đồng đặt cọc tạo · ₫7.8B", scope: "merchant" },
                { t: "14/05 · 16:42", who: "Khách " + order.customer, action: "Chuyển khoản cọc 5% · ₫390M qua VCB", scope: "merchant" },
                { t: "14/05 · 17:08", who: "System", action: "Đơn hàng " + order.id + " ghi nhận · status: completed", scope: "both" },
              ].map((e, i) => {
                const visible = e.scope === "both" || e.scope === perspective;
                return (
                  <div key={i} className={`relative mb-3.5 pl-[18px] transition-opacity ${visible ? "opacity-100" : "opacity-35"}`}>
                    <div className={`absolute -left-[22px] top-1 w-3.5 h-3.5 rounded-full flex items-center justify-center text-white font-mono text-[8px] font-bold
                      ${e.scope === "both" ? "bg-text-3" : e.scope === "agent" ? "bg-[#1e5a8a]" : "bg-[#5B21B6]"}
                    `}>
                      {e.scope === "both" ? "·" : e.scope === "agent" ? "A" : "M"}
                    </div>
                    <div className="flex gap-2.5">
                      <span className="font-mono text-[10px] text-text-3 font-medium tracking-[0.5px] min-w-[90px]">{e.t}</span>
                      <div>
                        <div className="text-[12px] text-text-main font-medium">{e.action}</div>
                        <div className="text-[11px] text-text-3 mt-0.5">{e.who}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-3.5 p-2.5 bg-bg border border-border rounded-md text-[11px] text-text-2 leading-[1.6]">
              <strong>Đọc timeline:</strong> Điểm <span className="text-[#1e5a8a] font-bold">A</span> = chỉ agent thấy · <span className="text-[#5B21B6] font-bold">M</span> = chỉ merchant thấy · <span className="text-text-2 font-bold">·</span> = cả hai. Khi bạn switch perspective bên trên thanh, các sự kiện không thuộc role sẽ mờ đi.
            </div>
          </Card>

          <Card title="Schema · Order (cả 2 bên cùng schema)">
            <div className="grid grid-cols-[200px_1fr] font-mono text-[11px] border border-border rounded-md overflow-hidden">
              {[
                ["@type", "Order"],
                ["@id", `https://thodia.vn/o/${order.id}`],
                ["orderNumber", order.id],
                ["orderStatus", `OrderStatus.${order.status}`],
                ["price", order.amount],
                ["priceCurrency", "VND"],
                ["seller.@id", `thodia.vn/m/${brand?.id}`],
                ["broker.@id", `thodia.vn/a/${agent?.id}`],
                ["customer.@id", "thodia.vn/u/customer-xxx"],
                ["acceptedOffer.@id", `thodia.vn/p/${product?.id}`],
                ["orderDate", order.date.split("/").reverse().join("-") + "T" + order.time + ":00+07:00"],
              ].map(([k, v], i) => (
                <React.Fragment key={k}>
                  <div className={`p-2 font-medium text-accent border-b border-border ${i % 2 ? "bg-bg" : "bg-surface"}`}>{k}</div>
                  <div className={`p-2 text-text-main border-l border-b border-border ${i % 2 ? "bg-bg" : "bg-surface"}`}>{v}</div>
                </React.Fragment>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="sticky top-6 flex flex-col gap-3.5">
          <Card title={isAgent ? "Hoa hồng & ghi nhận" : "Tài chính · ghi nhận"}>
            <div className="flex flex-col gap-2.5">
              {(isAgent ? [
                ["Tỷ lệ hoa hồng", "1.0%"],
                ["Hoa hồng gross", "₫78,000,000"],
                ["Thuế TNCN 10%", "− ₫7,800,000"],
                ["Hoa hồng net", "₫70,200,000"],
                ["Trạng thái thanh toán", "Sẽ chốt sau bàn giao"],
                ["Tháng hiệu lực", "T6/2026"],
              ] : [
                ["Tổng doanh thu", "₫7,800,000,000"],
                ["Chi phí hoa hồng agent", "− ₫78,000,000"],
                ["Phí Thodia (0.2%)", "− ₫15,600,000"],
                ["Doanh thu net", "₫7,706,400,000"],
                ["Bút toán", "Đã ghi sổ · 14/05"],
                ["Xuất hóa đơn", "Cần action ↗"],
              ]).map(([k, v]) => (
                <div key={k} className="flex justify-between text-[12px]">
                  <span className="text-text-2">{k}</span>
                  <span className="text-text-main font-medium font-mono">{v}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Đối tác liên quan">
            <div className="flex flex-col gap-2.5">
              <div className="flex gap-2 items-center">
                <div className="w-8 h-8 rounded-full bg-text-3 text-white flex items-center justify-center font-semibold text-[11px]">K</div>
                <div className="flex-1">
                  <div className="text-[12px] font-semibold text-text-main">{order.customer}</div>
                  <div className="font-mono text-[10px] text-text-3">{order.customerPhone}</div>
                </div>
                <Badge kind="kyc">KH</Badge>
              </div>
              {agent && (
                <Link href={`/agent/${agent.id}`} className="flex gap-2 items-center hover:opacity-85 transition-opacity decoration-transparent block text-left">
                  <div className="w-8 h-8 rounded-full text-white flex items-center justify-center font-semibold text-[11px]" style={{ backgroundColor: agent.avatarColor }}>
                    {agent.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] font-semibold text-text-main truncate">{agent.name}</div>
                    <div className="font-mono text-[10px] text-text-3 truncate">{agent.title}</div>
                  </div>
                  <Badge kind="license">AG</Badge>
                </Link>
              )}
              {brand && (
                <Link href={`/brand/${brand.id}`} className="flex gap-2 items-center hover:opacity-85 transition-opacity decoration-transparent block text-left">
                  <div className="w-8 h-8 rounded-md shrink-0 bg-gradient-to-br from-blue-900 to-blue-700" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] font-semibold text-text-main truncate">{brand.name}</div>
                    <div className="font-mono text-[10px] text-text-3 truncate">Nhà Tốt · Q.1</div>
                  </div>
                  <Badge kind="kyc">MC</Badge>
                </Link>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  </div>
);
}

function Kpi({ label, value, sub, highlight = false, last = false }: any) {
  return (
    <div className={`px-6 ${last ? "" : "border-r border-border"}`}>
      <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[0.6px] uppercase mb-1.5">{label}</div>
      <div className={`text-[20px] font-bold tracking-[-0.4px] ${highlight ? "text-accent" : "text-text-main"}`}>{value}</div>
      <div className="text-[12px] text-text-2 mt-1">{sub}</div>
    </div>
  );
}

function Card({ title, children }: any) {
  return (
    <div className="bg-surface border border-border rounded-lg p-4.5">
      <h3 className="m-0 mb-3 text-[14px] font-semibold text-text-main tracking-[-0.1px]">{title}</h3>
      {children}
    </div>
  );
}

function AgentActions() {
  return (
    <Card title="Hành động của tôi (Agent)">
      <div className="grid grid-cols-3 gap-2 mb-3">
        {[
          ["📞", "Gọi khách", "text-accent", "bg-accent/10 border-accent/40"],
          ["✓", "Đánh dấu xem nhà OK", "text-success", "bg-success/10 border-success/40"],
          ["📝", "Soạn báo giá", "text-brand-purple", "bg-brand-purple/10 border-brand-purple/40"],
        ].map(([i, l, colorText, colorBg]) => (
          <button key={l} className={`p-3.5 border rounded-md cursor-pointer flex flex-col items-center justify-center ${colorBg} ${colorText}`}>
            <div className="text-[18px] mb-1">{i}</div>
            <span className="font-semibold text-[12px]">{l}</span>
          </button>
        ))}
      </div>
      <div className="p-3 bg-bg border border-border rounded-md">
        <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[0.8px] mb-1.5 uppercase">NOTE CÁ NHÂN (chỉ agent thấy)</div>
        <textarea defaultValue="Khách Khải quan tâm view sông + tầng cao + bàn giao 2027. Ngân sách trần 8 tỷ. Đã chốt căn 2PN. Cọc 5% chuyển VCB ngày 14/05. Cần follow lên hợp đồng mua bán trong T5." className="w-full box-border min-h-[80px] p-2 border border-border rounded text-[12px] text-text-main outline-none resize-y bg-surface" />
      </div>
    </Card>
  );
}

function MerchantActions() {
  return (
    <Card title="Hành động merchant">
      <div className="grid grid-cols-3 gap-2 mb-3">
        {[
          ["📄", "Xuất hóa đơn VAT", "text-accent", "bg-accent/10 border-accent/40"],
          ["💸", "Ghi nhận hoa hồng", "text-brand-purple", "bg-brand-purple/10 border-brand-purple/40"],
          ["📊", "Export báo cáo", "text-text-main", "bg-text-main/5 border-text-main/20"],
        ].map(([i, l, colorText, colorBg]) => (
          <button key={l} className={`p-3.5 border rounded-md cursor-pointer flex flex-col items-center justify-center ${colorBg} ${colorText}`}>
            <div className="text-[18px] mb-1">{i}</div>
            <span className="font-semibold text-[12px]">{l}</span>
          </button>
        ))}
      </div>
      <div className="p-3 bg-bg border border-border rounded-md">
        <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[0.8px] mb-1.5 uppercase">FLAG MERCHANT (chỉ workspace thấy)</div>
        <div className="flex flex-col gap-1.5">
          {[
            ["Khách VIP · ưu tiên báo giá nhanh", true],
            ["Đơn ≥ 5 tỷ · cần Director phê duyệt", true],
            ["Đã verify pháp lý qua phòng Legal", true],
            ["Cần follow-up bàn giao 2027", false],
          ].map(([t, done], i) => (
            <div key={i} className="flex gap-2 items-center text-[12px]">
              <span className={`shrink-0 ${done ? "text-success" : "text-text-3"}`}>{done ? <Check size={12} /> : "○"}</span>
              <span className="text-text-main">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
