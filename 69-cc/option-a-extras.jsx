// Option A — extras: extra entity views & merchant panels.
// Uses A_TOKENS, ABadge, AStars, ACard, AVerifiedDot, ACheck from option-a-registry.jsx.

// ─── Products results (search by Product) ──────────────────────────
function AProductsResults({ query, brandFilter, onSelectProduct }) {
  const products = React.useMemo(() => {
    return PRODUCTS_EXT.filter(p => {
      if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
      if (brandFilter.length && !brandFilter.includes(p.brand || "__none")) return false;
      return true;
    });
  }, [query, brandFilter]);

  return (
    <div style={{ flex: 1, padding: "12px 28px 28px", overflow: "auto" }} className="scroll-y">
      <table style={{ width: "100%", borderCollapse: "collapse", background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, overflow: "hidden" }}>
        <thead>
          <tr style={{ background: "#FAFAF9", borderBottom: `1px solid ${A_TOKENS.border}` }}>
            {["SẢN PHẨM", "DANH MỤC", "BRAND", "AGENT", "GIÁ", "VIEWS · LEADS", "TRẠNG THÁI"].map(h => (
              <th key={h} style={{ textAlign: "left", padding: "10px 12px", fontFamily: A_TOKENS.mono, fontSize: 10, fontWeight: 600, color: A_TOKENS.text3, letterSpacing: 0.8 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map(p => {
            const brand = BRANDS[p.brand];
            const agent = AGENTS.find(a => a.id === p.agentId);
            return (
              <tr key={p.id} onClick={() => onSelectProduct?.(p.id)} style={{ borderBottom: `1px solid ${A_TOKENS.border}`, cursor: "pointer" }}>
                <td style={{ padding: "10px 12px" }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <div style={{ width: 34, height: 34, borderRadius: 5, background: brand ? brand.cover : "linear-gradient(135deg, #d6d3d1, #a8a29e)", flexShrink: 0 }} />
                    <div>
                      <div style={{ fontFamily: A_TOKENS.font, fontWeight: 500, fontSize: 13, color: A_TOKENS.text, lineHeight: 1.3 }}>{p.name}</div>
                      <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>{p.id.toUpperCase()} · {p.type} · {p.area}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "10px 12px", fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>{p.category}</td>
                <td style={{ padding: "10px 12px", fontFamily: A_TOKENS.font, fontSize: 12, color: brand ? A_TOKENS.accent : A_TOKENS.text3, fontWeight: 500 }}>{brand ? brand.name : "— Chính chủ"}</td>
                <td style={{ padding: "10px 12px" }}>
                  {agent ? (
                    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                      <div style={{ width: 22, height: 22, borderRadius: 11, background: agent.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontSize: 9, fontWeight: 600 }}>{agent.avatar}</div>
                      <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text }}>{agent.name}</span>
                    </div>
                  ) : <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text3 }}>—</span>}
                </td>
                <td style={{ padding: "10px 12px", fontFamily: A_TOKENS.mono, fontSize: 13, color: A_TOKENS.text, fontWeight: 600 }}>{p.price}</td>
                <td style={{ padding: "10px 12px", fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text2 }}>{fmtNum(p.views)} · {p.leads}</td>
                <td style={{ padding: "10px 12px" }}>
                  <ABadge kind={p.status === "Hot" || p.status === "Bestseller" ? "top" : p.status === "Mới" ? "kyc" : "verified"}>{p.status}</ABadge>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div style={{ marginTop: 12, fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3 }}>
        {products.length} sản phẩm · Một sản phẩm có thể thuộc 0–1 brand, do 1+ agent phụ trách, gắn vào 0–1 location.
      </div>
    </div>
  );
}

// ─── Locations results ─────────────────────────────────────────────
function ALocationsResults({ query, brandFilter, onSelectLocation }) {
  const locs = LOCATIONS.filter(l => {
    if (query && !(l.name + l.address).toLowerCase().includes(query.toLowerCase())) return false;
    if (brandFilter.length && !brandFilter.includes(l.brand || "__none")) return false;
    return true;
  });
  return (
    <div style={{ flex: 1, padding: "12px 28px 28px", overflow: "auto" }} className="scroll-y">
      {locs.map(l => {
        const brand = BRANDS[l.brand];
        return (
          <div key={l.id} onClick={() => onSelectLocation?.(l.id)} style={{ display: "flex", gap: 16, padding: 14, marginBottom: 8, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, cursor: "pointer" }}>
            <div style={{ width: 80, height: 64, borderRadius: 6, background: l.primaryPhotoBg, flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                <span style={{ fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 14, color: A_TOKENS.text }}>{l.name}</span>
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>· ID {l.id.toUpperCase()}</span>
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, marginBottom: 6 }}>
                {l.type} {brand && <>· <span style={{ color: A_TOKENS.accent, fontWeight: 500 }}>{brand.name}</span></>}
              </div>
              <div style={{ display: "flex", gap: 16, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>
                <span>📍 {l.address}</span>
                <span>👥 {l.agents} agents</span>
                <span>📷 {l.photos} ảnh</span>
              </div>
            </div>
            <div style={{ width: 130, textAlign: "right", flexShrink: 0 }}>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 4, alignItems: "center", marginBottom: 6 }}>
                <AStars value={l.rating} size={11} />
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{fmtRating(l.rating)}</span>
              </div>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, marginBottom: 6 }}>{fmtNum(l.reviewCount)} đánh giá</div>
              <ABadge kind={l.openNow ? "verified" : "neutral"}>{l.openNow ? "● Đang mở" : "○ Đóng cửa"}</ABadge>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Brands results ────────────────────────────────────────────────
function ABrandsResults({ query }) {
  const brands = Object.values(BRANDS).filter(b => !query || b.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <div style={{ flex: 1, padding: "12px 28px 28px", overflow: "auto", display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }} className="scroll-y">
      {brands.map(b => (
        <div key={b.id} style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, overflow: "hidden", cursor: "pointer" }}>
          <div style={{ height: 64, background: b.cover, position: "relative" }}>
            <div style={{ position: "absolute", top: 10, right: 10 }}><ABadge kind="kyc">VERIFIED MERCHANT</ABadge></div>
          </div>
          <div style={{ padding: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <div>
                <div style={{ fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 15, color: A_TOKENS.text }}>{b.name}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginTop: 2 }}>{b.tagline}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ display: "flex", gap: 3, alignItems: "center", justifyContent: "flex-end" }}>
                  <AStars value={b.rating} size={11}/>
                  <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{fmtRating(b.rating)}</span>
                </div>
                <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>{fmtNum(b.reviews)} đánh giá</div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, paddingTop: 10, borderTop: `1px solid ${A_TOKENS.border}` }}>
              {[["Agents", b.agents], ["Chi nhánh", b.locations], ["Sản phẩm", b.products], ["Từ", b.founded]].map(([k, v]) => (
                <div key={k}>
                  <div style={{ fontFamily: A_TOKENS.mono, fontSize: 16, fontWeight: 600, color: A_TOKENS.text }}>{v}</div>
                  <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.text3, letterSpacing: 0.4, textTransform: "uppercase" }}>{k}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Merchant Orders panel ─────────────────────────────────────────
function AMerchantOrdersPanel() {
  const [filter, setFilter] = React.useState("all");
  const [search, setSearch] = React.useState("");
  const orders = ORDERS.filter(o => {
    if (filter !== "all" && o.status !== filter) return false;
    if (search && !(o.customer + o.id + o.product).toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
  const stats = {
    total: ORDERS.length,
    completed: ORDERS.filter(o => o.status === "completed").length,
    pending: ORDERS.filter(o => o.status === "pending").length,
    revenue: ORDERS.filter(o => o.status === "completed").reduce((s, o) => s + o.amountNum, 0),
  };
  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "20px 28px 28px", background: A_TOKENS.bg }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 16 }}>
        <ADashKpiInline label="Tổng đơn" value={String(stats.total)} sub="30 ngày qua" />
        <ADashKpiInline label="Hoàn thành" value={String(stats.completed)} sub={`${Math.round(stats.completed / stats.total * 100)}% conversion`} green />
        <ADashKpiInline label="Chờ xử lý" value={String(stats.pending)} sub="cần action" amber />
        <ADashKpiInline label="Doanh thu" value={"₫" + (stats.revenue / 1e9).toFixed(1) + " tỷ"} sub="đã hoàn thành" />
      </div>

      <div style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, padding: 14 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Tìm theo mã đơn, khách hàng, sản phẩm..." style={{ flex: 1, height: 32, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, outline: "none" }} />
          <div style={{ display: "flex", gap: 4 }}>
            {[["all", "Tất cả"], ["completed", "Hoàn thành"], ["pending", "Chờ"], ["negotiating", "Đàm phán"], ["cancelled", "Hủy"]].map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)} style={{
                border: `1px solid ${filter === k ? A_TOKENS.text : A_TOKENS.border}`,
                background: filter === k ? A_TOKENS.text : A_TOKENS.surface,
                color: filter === k ? "#fff" : A_TOKENS.text2,
                fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 500, padding: "4px 10px", borderRadius: 4, cursor: "pointer",
              }}>{l}</button>
            ))}
          </div>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${A_TOKENS.border}` }}>
              {["MÃ ĐƠN", "NGÀY", "KHÁCH HÀNG", "SẢN PHẨM", "AGENT", "KÊNH", "SỐ TIỀN", "TRẠNG THÁI"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 8px", fontFamily: A_TOKENS.mono, fontSize: 10, fontWeight: 600, color: A_TOKENS.text3, letterSpacing: 0.6 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map(o => {
              const agent = AGENTS.find(a => a.id === o.agentId);
              const st = ORDER_STATUS[o.status];
              return (
                <tr key={o.id} style={{ borderBottom: `1px solid ${A_TOKENS.border}`, cursor: "pointer" }}>
                  <td style={{ padding: "10px 8px", fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.accent, fontWeight: 500 }}>{o.id}</td>
                  <td style={{ padding: "10px 8px" }}>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text }}>{o.date}</div>
                    <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>{o.time}</div>
                  </td>
                  <td style={{ padding: "10px 8px" }}>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, color: A_TOKENS.text }}>{o.customer}</div>
                    <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>{o.customerPhone}</div>
                  </td>
                  <td style={{ padding: "10px 8px", fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, maxWidth: 200 }}>{o.product}</td>
                  <td style={{ padding: "10px 8px" }}>
                    {agent && (
                      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                        <div style={{ width: 20, height: 20, borderRadius: 10, background: agent.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontSize: 9, fontWeight: 600 }}>{agent.avatar}</div>
                        <span style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>{agent.name.split(" ").slice(-1)[0]}</span>
                      </div>
                    )}
                  </td>
                  <td style={{ padding: "10px 8px", fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>{o.channel}</td>
                  <td style={{ padding: "10px 8px", fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text, fontWeight: 600 }}>{o.amount}</td>
                  <td style={{ padding: "10px 8px" }}>
                    <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 4, fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, background: st.bg, color: st.fg }}>{st.label}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!orders.length && <div style={{ padding: 30, textAlign: "center", color: A_TOKENS.text3, fontFamily: A_TOKENS.font, fontSize: 13 }}>Không có đơn hàng khớp filter.</div>}
      </div>
    </div>
  );
}

// ─── Merchant Inbox panel (contact form entries) ───────────────────
function AMerchantInboxPanel() {
  const [selected, setSelected] = React.useState(CONTACTS[0].id);
  const [filter, setFilter] = React.useState("all");
  const visible = CONTACTS.filter(c => filter === "all" || c.status === filter);
  const lead = CONTACTS.find(c => c.id === selected) || CONTACTS[0];
  const agent = AGENTS.find(a => a.id === lead.agentId);

  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "hidden", display: "flex", background: A_TOKENS.bg }}>
      {/* List */}
      <div style={{ width: 360, borderRight: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "14px 16px 10px", borderBottom: `1px solid ${A_TOKENS.border}` }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 10 }}>
            <h2 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3 }}>Inbox</h2>
            <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3 }}>{CONTACTS.length} leads · {CONTACTS.filter(c => c.status === "new").length} mới</span>
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            {[["all", "Tất cả"], ["new", "Mới"], ["in-progress", "Xử lý"], ["responded", "Đã reply"], ["won", "Chốt"]].map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)} style={{
                border: `1px solid ${filter === k ? A_TOKENS.text : A_TOKENS.border}`,
                background: filter === k ? A_TOKENS.text : "transparent",
                color: filter === k ? "#fff" : A_TOKENS.text2,
                fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 500, padding: "3px 8px", borderRadius: 4, cursor: "pointer",
              }}>{l}</button>
            ))}
          </div>
        </div>
        <div className="scroll-y" style={{ flex: 1, overflow: "auto" }}>
          {visible.map(c => {
            const st = LEAD_STATUS[c.status];
            const active = c.id === selected;
            return (
              <div key={c.id} onClick={() => setSelected(c.id)} style={{
                padding: "12px 16px", borderBottom: `1px solid ${A_TOKENS.border}`, borderLeft: `3px solid ${active ? A_TOKENS.accent : "transparent"}`,
                background: active ? A_TOKENS.accentSoft : "transparent", cursor: "pointer",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text, flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.name}</span>
                  {c.priority === "high" && <span style={{ width: 6, height: 6, borderRadius: 3, background: A_TOKENS.rose, flexShrink: 0 }} title="Cao" />}
                  <span style={{ display: "inline-block", padding: "1px 6px", borderRadius: 3, fontFamily: A_TOKENS.font, fontSize: 10, fontWeight: 600, background: st.bg, color: st.fg, flexShrink: 0 }}>{st.label}</span>
                </div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginBottom: 3 }}>{c.source}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.4, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{c.message}</div>
                <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, marginTop: 4 }}>{c.time} · {c.id}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail */}
      <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "20px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
          <div>
            <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, letterSpacing: 1, marginBottom: 4 }}>{lead.id} · {lead.time}</div>
            <h2 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>{lead.name}</h2>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, marginTop: 4 }}>
              {lead.phone} · {lead.email}
            </div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <button style={{ padding: "8px 14px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>Gọi ngay</button>
            <button style={{ padding: "8px 14px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>Phân bổ agent</button>
            <button style={{ padding: "8px 12px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, borderRadius: 5, cursor: "pointer" }}>⋯</button>
          </div>
        </div>

        <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
          <ABadge kind={lead.priority === "high" ? "top" : "neutral"}>Ưu tiên {lead.priority === "high" ? "cao" : lead.priority === "medium" ? "trung bình" : "thấp"}</ABadge>
          <ABadge kind="kyc">{lead.source}</ABadge>
          {lead.productId && <ABadge kind="verified">Có gắn sản phẩm</ABadge>}
        </div>

        <ACard title="Nội dung tin nhắn">
          <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text, lineHeight: 1.65 }}>{lead.message}</p>
        </ACard>

        <div style={{ height: 14 }} />

        <ACard title="Bối cảnh">
          <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", rowGap: 8, columnGap: 12, fontFamily: A_TOKENS.font, fontSize: 13 }}>
            <span style={{ color: A_TOKENS.text2 }}>Nguồn lead</span>
            <span style={{ color: A_TOKENS.text }}>{lead.source}</span>
            <span style={{ color: A_TOKENS.text2 }}>Brand</span>
            <span style={{ color: A_TOKENS.text }}>{lead.brand ? BRANDS[lead.brand].name : "—"}</span>
            <span style={{ color: A_TOKENS.text2 }}>Agent gắn</span>
            <span style={{ color: A_TOKENS.text }}>{agent ? `${agent.name} · ${agent.title}` : "Chưa phân bổ"}</span>
            <span style={{ color: A_TOKENS.text2 }}>Sản phẩm quan tâm</span>
            <span style={{ color: A_TOKENS.text }}>{lead.productId ? PRODUCTS_EXT.find(p => p.id === lead.productId)?.name : "—"}</span>
            <span style={{ color: A_TOKENS.text2 }}>UTM source</span>
            <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text }}>google / cpc / vinhomes-2pn</span>
            <span style={{ color: A_TOKENS.text2 }}>Thiết bị</span>
            <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text }}>iPhone 15 · Safari · TP.HCM</span>
          </div>
        </ACard>

        <div style={{ height: 14 }} />

        <ACard title="Trả lời nhanh">
          <textarea placeholder="Soạn tin trả lời cho khách..." style={{ width: "100%", boxSizing: "border-box", minHeight: 80, padding: 12, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none", resize: "vertical" }} />
          <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
            <button style={{ padding: "6px 12px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, borderRadius: 4, cursor: "pointer" }}>Gửi tin</button>
            <button style={{ padding: "6px 12px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 12, borderRadius: 4, cursor: "pointer" }}>Template: hẹn xem nhà</button>
            <button style={{ padding: "6px 12px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 12, borderRadius: 4, cursor: "pointer" }}>Template: gửi báo giá</button>
          </div>
        </ACard>
      </div>
    </div>
  );
}

// Inline KPI tile (reused)
function ADashKpiInline({ label, value, sub, green, amber }) {
  const color = green ? A_TOKENS.green : amber ? A_TOKENS.amber : A_TOKENS.text;
  return (
    <div style={{ padding: 14, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8 }}>
      <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.6, textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color, letterSpacing: -0.4, marginTop: 6 }}>{value}</div>
      <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, marginTop: 2 }}>{sub}</div>
    </div>
  );
}

Object.assign(window, { AProductsResults, ALocationsResults, ABrandsResults, AMerchantOrdersPanel, AMerchantInboxPanel, ADashKpiInline });
