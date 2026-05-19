// Option A — Order detail · cross-account view.
// Same order, 2 perspectives (agent vs merchant) with different KPIs & actions.

function AOrderDetailScreen({ orderId = "ORD-2026-04812", perspective = "agent", onBack }) {
  const order = ORDERS.find(o => o.id === orderId) || ORDERS[0];
  const agent = AGENTS.find(a => a.id === order.agentId);
  const product = PRODUCTS_EXT.find(p => p.id === order.productId);
  const brand = BRANDS[order.brand];
  const persp = SHARED_ORDER_PERSPECTIVES[orderId]?.[perspective + "View"] || { highlight: "—", value: "—", subValue: "—", nextAction: "—" };
  const isAgent = perspective === "agent";

  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", background: A_TOKENS.bg }}>
      {/* Perspective bar */}
      <div style={{ padding: "10px 28px", background: isAgent ? "#1e5a8a" : "#5B21B6", color: "#fff", display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
        <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: "#fff", fontWeight: 700, letterSpacing: 1.2, opacity: 0.85 }}>GÓC NHÌN · {isAgent ? "AGENT" : "MERCHANT"}</span>
        <span style={{ flex: 1, fontFamily: A_TOKENS.font, fontSize: 12, opacity: 0.95 }}>
          Đơn hàng này cũng xuất hiện trong {isAgent ? "Nhà Tốt Holdings workspace · tab Đơn hàng" : "agent " + agent?.name + " · profile Đơn hàng"}.
          KPI hiển thị khác nhau theo vai trò.
        </span>
        <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: "#fff", opacity: 0.7, padding: "3px 8px", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 3, letterSpacing: 0.5 }}>
          {isAgent ? "Personal · agent profile" : "Workspace · merchant"}
        </span>
      </div>

      {/* Breadcrumb */}
      <div style={{ padding: "14px 28px", borderBottom: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>
        <button onClick={onBack} style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: "inherit", fontSize: "inherit", cursor: "pointer", padding: 0 }}>Đơn hàng</button>
        <span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span>
        <span style={{ color: A_TOKENS.text, fontFamily: A_TOKENS.mono }}>{order.id}</span>
      </div>

      {/* Hero */}
      <div style={{ padding: "24px 28px 0" }}>
        <div style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 10, padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
            <div>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 4 }}>{order.id} · {order.date} · {order.time}</div>
              <h1 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 24, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.5 }}>{order.product}</h1>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, marginTop: 4 }}>
                Khách: <strong>{order.customer}</strong> · {order.customerPhone} · Kênh {order.channel}
              </div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <ABadge kind="verified">{ORDER_STATUS[order.status]?.label}</ABadge>
            </div>
          </div>

          {/* Perspective-specific big KPI */}
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 0, padding: "18px 0 0", borderTop: `1px solid ${A_TOKENS.border}` }}>
            <div style={{ paddingRight: 24, borderRight: `1px solid ${A_TOKENS.border}` }}>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: isAgent ? "#1e5a8a" : "#5B21B6", fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 6 }}>★ {persp.highlight}</div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 32, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.8 }}>{persp.value}</div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginTop: 4 }}>{persp.subValue}</div>
            </div>
            <AKpi label="Tổng giá trị" value={order.amount.replace(/\.000\.000\.000/, "B").replace(/\.000\.000/, "M")} sub="Đã ký HĐ cọc" />
            <AKpi label={isAgent ? "Brand bán" : "Agent"} value={isAgent ? brand?.name.split(" ")[0] : agent?.name.split(" ").slice(-1)[0]} sub={isAgent ? brand?.industry : agent?.title} />
            <AKpi label="Trạng thái" value={ORDER_STATUS[order.status]?.label} sub={persp.nextAction} highlight last />
          </div>
        </div>
      </div>

      {/* Content split */}
      <div style={{ padding: "20px 28px 28px", display: "grid", gridTemplateColumns: "1fr 320px", gap: 20 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {isAgent ? <AAgentOrderActions order={order} agent={agent} /> : <AMerchantOrderActions order={order} agent={agent} />}

          <ACard title="Timeline · cùng dữ liệu · 2 góc nhìn">
            <div style={{ position: "relative", paddingLeft: 24 }}>
              <div style={{ position: "absolute", left: 7, top: 6, bottom: 6, width: 2, background: A_TOKENS.border }} />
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
                  <div key={i} style={{ position: "relative", marginBottom: 14, paddingLeft: 18, opacity: visible ? 1 : 0.35 }}>
                    <div style={{ position: "absolute", left: -22, top: 4, width: 14, height: 14, borderRadius: 7, background: e.scope === "both" ? A_TOKENS.text3 : (e.scope === "agent" ? "#1e5a8a" : "#5B21B6"), display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: A_TOKENS.mono, fontSize: 8, fontWeight: 700 }}>
                      {e.scope === "both" ? "·" : e.scope === "agent" ? "A" : "M"}
                    </div>
                    <div style={{ display: "flex", gap: 10 }}>
                      <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 500, letterSpacing: 0.5, minWidth: 90 }}>{e.t}</span>
                      <div>
                        <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, fontWeight: 500 }}>{e.action}</div>
                        <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, marginTop: 2 }}>{e.who}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 14, padding: 10, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, lineHeight: 1.6 }}>
              <strong>Đọc timeline:</strong> Điểm <span style={{ color: "#1e5a8a", fontWeight: 700 }}>A</span> = chỉ agent thấy · <span style={{ color: "#5B21B6", fontWeight: 700 }}>M</span> = chỉ merchant thấy · <span style={{ color: A_TOKENS.text2, fontWeight: 700 }}>·</span> = cả hai. Khi bạn switch perspective bên trên thanh, các sự kiện không thuộc role sẽ mờ đi.
            </div>
          </ACard>

          <ACard title="Schema · Order (cả 2 bên cùng schema)">
            <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", fontFamily: A_TOKENS.mono, fontSize: 11, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, overflow: "hidden" }}>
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
                  <div style={{ padding: "7px 12px", background: i % 2 ? "#FAFAF9" : A_TOKENS.surface, color: A_TOKENS.accent, fontWeight: 500, borderBottom: `1px solid ${A_TOKENS.border}` }}>{k}</div>
                  <div style={{ padding: "7px 12px", background: i % 2 ? "#FAFAF9" : A_TOKENS.surface, color: A_TOKENS.text, borderLeft: `1px solid ${A_TOKENS.border}`, borderBottom: `1px solid ${A_TOKENS.border}` }}>{v}</div>
                </React.Fragment>
              ))}
            </div>
          </ACard>
        </div>

        {/* Right sidebar — perspective-specific summary */}
        <div style={{ position: "sticky", top: 16, display: "flex", flexDirection: "column", gap: 14 }}>
          <ACard title={isAgent ? "Hoa hồng & ghi nhận" : "Tài chính · ghi nhận"}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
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
                <div key={k} style={{ display: "flex", justifyContent: "space-between", fontFamily: A_TOKENS.font, fontSize: 12 }}>
                  <span style={{ color: A_TOKENS.text2 }}>{k}</span>
                  <span style={{ color: A_TOKENS.text, fontWeight: 500, fontFamily: A_TOKENS.mono }}>{v}</span>
                </div>
              ))}
            </div>
          </ACard>
          <ACard title="Đối tác liên quan">
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <div style={{ width: 32, height: 32, borderRadius: 16, background: A_TOKENS.text3, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 11 }}>K</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>{order.customer}</div>
                  <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>{order.customerPhone}</div>
                </div>
                <ABadge kind="kyc">KH</ABadge>
              </div>
              {agent && (
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <div style={{ width: 32, height: 32, borderRadius: 16, background: agent.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 11 }}>{agent.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>{agent.name}</div>
                    <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>{agent.title}</div>
                  </div>
                  <ABadge kind="license">AG</ABadge>
                </div>
              )}
              {brand && (
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <div style={{ width: 32, height: 32, borderRadius: 6, background: brand.cover, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>{brand.name}</div>
                    <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>Nhà Tốt · Q.1</div>
                  </div>
                  <ABadge kind="kyc">MC</ABadge>
                </div>
              )}
            </div>
          </ACard>
        </div>
      </div>
    </div>
  );
}

function AAgentOrderActions({ order, agent }) {
  return (
    <ACard title="Hành động của tôi (Agent)">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 12 }}>
        {[
          ["📞", "Gọi khách", A_TOKENS.accent],
          ["✓", "Đánh dấu xem nhà OK", A_TOKENS.green],
          ["📝", "Soạn báo giá", "#5B21B6"],
        ].map(([i, l, c]) => (
          <button key={l} style={{ padding: 14, border: `1px solid ${c}40`, background: c + "10", color: c, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, borderRadius: 6, cursor: "pointer" }}>
            <div style={{ fontSize: 18, marginBottom: 4 }}>{i}</div>{l}
          </button>
        ))}
      </div>
      <div style={{ padding: 12, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5 }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.8, marginBottom: 6 }}>NOTE CÁ NHÂN (chỉ agent thấy)</div>
        <textarea defaultValue="Khách Khải quan tâm view sông + tầng cao + bàn giao 2027. Ngân sách trần 8 tỷ. Đã chốt căn 2PN. Cọc 5% chuyển VCB ngày 14/05. Cần follow lên hợp đồng mua bán trong T5." style={{ width: "100%", boxSizing: "border-box", minHeight: 80, padding: 8, border: `1px solid ${A_TOKENS.border}`, borderRadius: 4, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, outline: "none", resize: "vertical" }} />
      </div>
    </ACard>
  );
}

function AMerchantOrderActions({ order, agent }) {
  return (
    <ACard title="Hành động merchant">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 12 }}>
        {[
          ["📄", "Xuất hóa đơn VAT", A_TOKENS.accent],
          ["💸", "Ghi nhận hoa hồng", "#5B21B6"],
          ["📊", "Export báo cáo", A_TOKENS.text],
        ].map(([i, l, c]) => (
          <button key={l} style={{ padding: 14, border: `1px solid ${c}40`, background: c + "10", color: c, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, borderRadius: 6, cursor: "pointer" }}>
            <div style={{ fontSize: 18, marginBottom: 4 }}>{i}</div>{l}
          </button>
        ))}
      </div>
      <div style={{ padding: 12, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5 }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.8, marginBottom: 6 }}>FLAG MERCHANT (chỉ workspace thấy)</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {[
            ["Khách VIP · ưu tiên báo giá nhanh", true],
            ["Đơn ≥ 5 tỷ · cần Director phê duyệt", true],
            ["Đã verify pháp lý qua phòng Legal", true],
            ["Cần follow-up bàn giao 2027", false],
          ].map(([t, done], i) => (
            <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", fontFamily: A_TOKENS.font, fontSize: 12 }}>
              <span style={{ color: done ? A_TOKENS.green : A_TOKENS.text3, flexShrink: 0 }}>{done ? <ACheck size={12}/> : "○"}</span>
              <span style={{ color: A_TOKENS.text, textDecoration: done ? "none" : "none" }}>{t}</span>
            </div>
          ))}
        </div>
      </div>
    </ACard>
  );
}

Object.assign(window, { AOrderDetailScreen });
