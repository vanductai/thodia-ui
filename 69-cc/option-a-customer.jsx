// Option A — Customer dashboard (desktop + mobile).
// Customer's personal space: saved agents/locations/brands, contact history, alerts.

// ─── Desktop · Customer dashboard ─────────────────────────────────
function ACustomerScreen({ onBack, onSelectAgent, onSelectLocation }) {
  const [tab, setTab] = React.useState("saved");
  const savedAgents = SAVED_AGENTS.map(id => AGENTS.find(a => a.id === id)).filter(Boolean);
  const savedLocs = SAVED_LOCATIONS.map(id => LOCATIONS.find(l => l.id === id)).filter(Boolean);
  const savedBrands = SAVED_BRANDS.map(id => BRANDS[id]).filter(Boolean);

  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", background: A_TOKENS.bg }}>
      {/* Header */}
      <div style={{ padding: "20px 28px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}` }}>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <div style={{ width: 56, height: 56, borderRadius: 28, background: A_TOKENS.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 20 }}>Q</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 2 }}>KHÔNG GIAN CỦA TÔI</div>
            <h1 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>Phạm Quân</h1>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginTop: 2 }}>quan.pham@gmail.com · Thành viên từ 03/2024 · {fmtNum(CONTACT_HISTORY.length * 12)} lượt xem</div>
          </div>
          <button style={{ padding: "8px 14px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, borderRadius: 5, cursor: "pointer" }}>Cài đặt tài khoản</button>
        </div>

        {/* KPI strip */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 0, marginTop: 18, padding: "14px 0 0", borderTop: `1px solid ${A_TOKENS.border}` }}>
          <AKpi label="Agents đã lưu" value={String(savedAgents.length)} sub="theo dõi" />
          <AKpi label="Địa điểm" value={String(savedLocs.length)} sub="quan tâm" />
          <AKpi label="Thương hiệu" value={String(savedBrands.length)} sub="follow" />
          <AKpi label="Liên hệ tháng này" value={String(CONTACT_HISTORY.length)} sub="qua agent · form · gọi" />
          <AKpi label="Đánh giá đã đăng" value="3" sub="2 đã verify" last />
        </div>
      </div>

      {/* Tabs */}
      <div style={{ padding: "0 28px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}` }}>
        <div style={{ display: "flex", gap: 0 }}>
          {[
            ["saved", "Đã lưu"],
            ["history", `Lịch sử liên hệ (${CONTACT_HISTORY.length})`],
            ["alerts", "Cảnh báo & gợi ý"],
            ["reviews", "Đánh giá của tôi (3)"],
            ["privacy", "Quyền riêng tư"],
          ].map(([k, lbl]) => (
            <button key={k} onClick={() => setTab(k)} style={{
              border: "none", background: "transparent", padding: "12px 16px",
              fontFamily: A_TOKENS.font, fontWeight: tab === k ? 600 : 500, fontSize: 13,
              color: tab === k ? A_TOKENS.text : A_TOKENS.text2, cursor: "pointer",
              borderBottom: `2px solid ${tab === k ? A_TOKENS.text : "transparent"}`,
              marginBottom: -1,
            }}>{lbl}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "20px 28px 28px" }}>
        {tab === "saved" && <ACustomerSavedTab agents={savedAgents} locations={savedLocs} brands={savedBrands} onSelectAgent={onSelectAgent} onSelectLocation={onSelectLocation} />}
        {tab === "history" && <ACustomerHistoryTab onSelectAgent={onSelectAgent} />}
        {tab === "alerts" && <ACustomerAlertsTab />}
        {tab === "reviews" && <ACustomerReviewsTab />}
        {tab === "privacy" && <ACustomerPrivacyTab />}
      </div>
    </div>
  );
}

function ACustomerSavedTab({ agents, locations, brands, onSelectAgent, onSelectLocation }) {
  const [section, setSection] = React.useState("agents");
  return (
    <>
      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        {[["agents", `Agents (${agents.length})`], ["locations", `Địa điểm (${locations.length})`], ["brands", `Brands (${brands.length})`]].map(([k, l]) => (
          <button key={k} onClick={() => setSection(k)} style={{
            padding: "6px 14px", borderRadius: 100,
            border: `1px solid ${section === k ? A_TOKENS.text : A_TOKENS.border}`,
            background: section === k ? A_TOKENS.text : A_TOKENS.surface,
            color: section === k ? "#fff" : A_TOKENS.text,
            fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, cursor: "pointer",
          }}>{l}</button>
        ))}
      </div>
      {section === "agents" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
          {agents.map(a => <ASavedAgentCard key={a.id} agent={a} onClick={() => onSelectAgent?.(a.id)} />)}
        </div>
      )}
      {section === "locations" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
          {locations.map(l => (
            <div key={l.id} onClick={() => onSelectLocation?.(l.id)} style={{ display: "flex", gap: 12, padding: 14, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, cursor: "pointer" }}>
              <div style={{ width: 60, height: 60, borderRadius: 6, background: l.primaryPhotoBg, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 13 }}>{l.name.split("·").slice(-1)[0].trim()}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2 }}>{l.address}</div>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 6, fontFamily: A_TOKENS.font, fontSize: 11 }}>
                  <AStars value={l.rating} size={10}/>
                  <span style={{ fontWeight: 600 }}>{fmtRating(l.rating)}</span>
                  <ABadge kind={l.openNow ? "verified" : "neutral"}>{l.openNow ? "● Mở" : "Đóng"}</ABadge>
                </div>
              </div>
              <button style={{ width: 32, height: 32, padding: 0, border: "none", background: "transparent", color: A_TOKENS.amber, fontSize: 16, cursor: "pointer", alignSelf: "flex-start" }}>🔖</button>
            </div>
          ))}
        </div>
      )}
      {section === "brands" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
          {brands.map(b => (
            <div key={b.id} style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, overflow: "hidden", cursor: "pointer" }}>
              <div style={{ height: 60, background: b.cover }} />
              <div style={{ padding: 12 }}>
                <div style={{ fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 14, color: A_TOKENS.text }}>{b.name}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2 }}>{b.tagline}</div>
                <div style={{ display: "flex", gap: 14, marginTop: 8, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>
                  <span>{b.agents} agents</span>
                  <span>★ {fmtRating(b.rating)}</span>
                  <span style={{ marginLeft: "auto", color: A_TOKENS.accent, fontWeight: 600 }}>Đang theo dõi</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

function ASavedAgentCard({ agent, onClick }) {
  const brand = BRANDS[agent.brand];
  return (
    <div onClick={onClick} style={{ display: "flex", gap: 12, padding: 14, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, cursor: "pointer", transition: "border-color .15s, box-shadow .15s" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = A_TOKENS.borderStrong; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,.04)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = A_TOKENS.border; e.currentTarget.style.boxShadow = "none"; }}>
      <div style={{ width: 48, height: 48, borderRadius: 8, background: agent.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 17, flexShrink: 0 }}>{agent.avatar}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
          <span style={{ fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 13 }}>{agent.name}</span>
          {agent.verified && <AVerifiedDot />}
        </div>
        <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2 }}>{agent.title}{brand && ` · ${brand.name}`}</div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 6, fontFamily: A_TOKENS.font, fontSize: 11 }}>
          <AStars value={agent.rating} size={10}/>
          <span style={{ fontWeight: 600, color: A_TOKENS.text }}>{fmtRating(agent.rating)}</span>
          <span style={{ color: A_TOKENS.text3 }}>({agent.reviewCount})</span>
          <span style={{ color: A_TOKENS.green, fontWeight: 600, marginLeft: 6 }}>· {agent.responseTime}</span>
        </div>
      </div>
      <button style={{ width: 32, height: 32, padding: 0, border: "none", background: "transparent", color: A_TOKENS.amber, fontSize: 16, cursor: "pointer", alignSelf: "flex-start" }}>🔖</button>
    </div>
  );
}

function ACustomerHistoryTab({ onSelectAgent }) {
  const typeMeta = {
    call: { label: "Cuộc gọi", icon: "📞", color: A_TOKENS.green },
    message: { label: "Tin nhắn", icon: "💬", color: A_TOKENS.accent },
    form: { label: "Form liên hệ", icon: "📝", color: "#5B21B6" },
    view: { label: "Xem", icon: "👁", color: A_TOKENS.text3 },
  };
  return (
    <ACard title={`${CONTACT_HISTORY.length} hoạt động trong 30 ngày`}>
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {CONTACT_HISTORY.map((h, i) => {
          const meta = typeMeta[h.type];
          let target = null;
          let targetName = "";
          if (h.targetType === "agent") { target = AGENTS.find(a => a.id === h.targetId); targetName = target?.name; }
          else if (h.targetType === "location") { target = LOCATIONS.find(l => l.id === h.targetId); targetName = target?.name; }
          else if (h.targetType === "brand") { target = BRANDS[h.targetId]; targetName = target?.name; }
          else if (h.targetType === "product") { target = PRODUCTS_EXT.find(p => p.id === h.targetId); targetName = target?.name; }
          return (
            <div key={h.id} style={{ display: "flex", gap: 14, padding: "14px 0", borderBottom: i < CONTACT_HISTORY.length - 1 ? `1px solid ${A_TOKENS.border}` : "none" }}>
              <div style={{ width: 32, height: 32, borderRadius: 16, background: meta.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>{meta.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{meta.label}</span>
                  <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>· {h.targetType === "agent" ? "Agent" : h.targetType === "location" ? "Địa điểm" : h.targetType === "product" ? "Sản phẩm" : "Brand"}</span>
                  <button onClick={() => h.targetType === "agent" && onSelectAgent?.(h.targetId)} style={{ border: "none", background: "transparent", color: A_TOKENS.accent, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, cursor: "pointer", padding: 0 }}>{targetName} ↗</button>
                  {h.duration && <ABadge kind="neutral">{h.duration}</ABadge>}
                </div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginTop: 4, lineHeight: 1.5 }}>{h.note}</div>
              </div>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3, flexShrink: 0 }}>{h.date}</div>
            </div>
          );
        })}
      </div>
    </ACard>
  );
}

function ACustomerAlertsTab() {
  const alerts = [
    { type: "price", title: "Căn hộ Vinhomes 2PN giảm ₫200tr", body: "Sản phẩm bạn đã xem 11/05 vừa giảm giá. Còn lại 3 căn cùng loại.", icon: "💸", color: A_TOKENS.amber },
    { type: "new", title: "Nguyễn Minh Anh vừa đăng bài mới", body: "'Tổng kết thị trường BĐS Q.1 tháng 5' · 2 giờ trước.", icon: "📝", color: A_TOKENS.accent },
    { type: "review", title: "Hương Việt Hoàn Kiếm có 3 review mới", body: "Tất cả 5★. Bạn đã ăn tại đây tháng trước — viết đánh giá nhé?", icon: "⭐", color: "#D97706" },
    { type: "match", title: "5 agents Bảo An phù hợp profile của bạn", body: "Dựa trên độ tuổi, ngành nghề & lịch sử contact.", icon: "🎯", color: "#5B21B6" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ padding: 14, background: A_TOKENS.accentSoft, border: "1px solid #BFDBFE", borderRadius: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.accent }}>🔔 Bật thông báo gợi ý thông minh</div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.accent, marginTop: 4 }}>Nhận alert khi agent/sản phẩm bạn theo dõi có thay đổi.</div>
        </div>
        <label style={{ display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
          <input type="checkbox" defaultChecked style={{ accentColor: A_TOKENS.accent }} />
          <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.accent, fontWeight: 600 }}>BẬT</span>
        </label>
      </div>
      {alerts.map((a, i) => (
        <div key={i} style={{ display: "flex", gap: 14, padding: 14, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8 }}>
          <div style={{ width: 40, height: 40, borderRadius: 8, background: a.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{a.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, color: A_TOKENS.text }}>{a.title}</div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginTop: 4, lineHeight: 1.55 }}>{a.body}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <button style={{ padding: "5px 10px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, borderRadius: 4, cursor: "pointer" }}>Xem</button>
            <button style={{ padding: "5px 10px", border: `1px solid ${A_TOKENS.border}`, background: "transparent", color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 11, borderRadius: 4, cursor: "pointer" }}>Ẩn</button>
          </div>
        </div>
      ))}
    </div>
  );
}

function ACustomerReviewsTab() {
  const myReviews = REVIEWS.slice(0, 3);
  return (
    <ACard title="3 đánh giá đã đăng">
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {myReviews.map(r => (
          <div key={r.id} style={{ padding: 14, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6 }}>
            <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4 }}>
              <AStars value={r.rating} size={11}/>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3 }}>{r.date}</span>
              {r.verified && <ABadge kind="verified">Đã xác minh</ABadge>}
              <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
                <button style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 11, cursor: "pointer" }}>Sửa</button>
                <button style={{ border: "none", background: "transparent", color: A_TOKENS.rose, fontFamily: A_TOKENS.font, fontSize: 11, cursor: "pointer" }}>Xóa</button>
              </div>
            </div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginBottom: 6 }}>Về Agent: <span style={{ color: A_TOKENS.accent, fontWeight: 500 }}>Nguyễn Minh Anh</span></div>
            <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, lineHeight: 1.55 }}>{r.content}</p>
            <div style={{ marginTop: 8, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>{r.helpful} người thấy hữu ích</div>
          </div>
        ))}
      </div>
    </ACard>
  );
}

function ACustomerPrivacyTab() {
  return (
    <ACard title="Quyền riêng tư & dữ liệu">
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          ["Cho phép agent xem profile khách hàng của tôi", true, "Agent chỉ thấy: tên, số điện thoại, nhu cầu — không thấy lịch sử Thodia"],
          ["Cho phép gợi ý dựa trên hành vi", true, "Thodia phân tích các agent/sản phẩm bạn xem để gợi ý phù hợp"],
          ["Cho phép merchant remarketing", false, "Brand được phép gửi ưu đãi vào email/Zalo"],
          ["Hiện tên thật trên review", true, "Tắt = hiển thị 'Khách hàng đã xác minh' thay vì tên"],
          ["Cho phép xuất dữ liệu cá nhân (GDPR)", true, "Yêu cầu xuất sẽ gửi qua email"],
        ].map(([k, v, hint], i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "12px 0", borderTop: i === 0 ? "none" : `1px solid ${A_TOKENS.border}` }}>
            <div style={{ flex: 1, paddingRight: 20 }}>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{k}</div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, marginTop: 4, lineHeight: 1.5 }}>{hint}</div>
            </div>
            <label style={{ display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer", flexShrink: 0 }}>
              <input type="checkbox" defaultChecked={v} style={{ accentColor: A_TOKENS.accent, width: 16, height: 16 }} />
              <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, fontWeight: 500, minWidth: 24 }}>{v ? "BẬT" : "TẮT"}</span>
            </label>
          </div>
        ))}
        <div style={{ marginTop: 14, padding: 14, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>Xóa tài khoản và toàn bộ dữ liệu</div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, marginTop: 4 }}>Không hồi phục được. Review của bạn sẽ ẩn danh nhưng vẫn lưu để giữ uy tín hệ thống.</div>
          </div>
          <button style={{ padding: "8px 14px", border: `1px solid ${A_TOKENS.rose}`, background: A_TOKENS.surface, color: A_TOKENS.rose, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, borderRadius: 5, cursor: "pointer" }}>Xóa tài khoản</button>
        </div>
      </div>
    </ACard>
  );
}

// ─── Mobile · Customer dashboard ──────────────────────────────────
function AMCustomerScreen({ onSelectAgent, onSelectLocation }) {
  const [tab, setTab] = React.useState("saved");
  const savedAgents = SAVED_AGENTS.map(id => AGENTS.find(a => a.id === id)).filter(Boolean);
  const savedLocs = SAVED_LOCATIONS.map(id => LOCATIONS.find(l => l.id === id)).filter(Boolean);
  const savedBrands = SAVED_BRANDS.map(id => BRANDS[id]).filter(Boolean);

  return (
    <>
      <div style={{ padding: "14px 14px 10px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}` }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{ width: 48, height: 48, borderRadius: 24, background: A_TOKENS.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 17 }}>Q</div>
          <div style={{ flex: 1 }}>
            <h1 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 17, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3 }}>Phạm Quân</h1>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2 }}>quan.pham@gmail.com</div>
          </div>
          <button style={{ width: 32, height: 32, padding: 0, border: "none", background: "transparent", fontSize: 16, cursor: "pointer", color: A_TOKENS.text2 }}>⚙</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, marginTop: 12, paddingTop: 10, borderTop: `1px solid ${A_TOKENS.border}` }}>
          {[
            [savedAgents.length, "Agents"],
            [savedLocs.length, "Địa điểm"],
            [savedBrands.length, "Brands"],
            [CONTACT_HISTORY.length, "Liên hệ"],
          ].map(([v, l], i) => (
            <div key={i} style={{ textAlign: "center", borderRight: i < 3 ? `1px solid ${A_TOKENS.border}` : "none" }}>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 16, fontWeight: 700, color: A_TOKENS.text }}>{v}</div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3, marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 5, marginTop: 12, overflowX: "auto" }} className="scroll-y">
          {[["saved", "Đã lưu"], ["history", `Lịch sử ${CONTACT_HISTORY.length}`], ["alerts", "Cảnh báo"], ["reviews", "Reviews"], ["privacy", "Privacy"]].map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} style={{
              flexShrink: 0, padding: "5px 11px", borderRadius: 100,
              border: `1px solid ${tab === k ? A_TOKENS.text : A_TOKENS.border}`,
              background: tab === k ? A_TOKENS.text : A_TOKENS.surface, color: tab === k ? "#fff" : A_TOKENS.text,
              fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, cursor: "pointer",
            }}>{l}</button>
          ))}
        </div>
      </div>

      <div className="scroll-y" style={{ flex: 1, overflowY: "auto", background: A_TOKENS.bg, padding: 10 }}>
        {tab === "saved" && (
          <>
            <AMSection title={`Agents (${savedAgents.length})`}>
              {savedAgents.map(a => <AMAgentCard key={a.id} agent={a} onClick={() => onSelectAgent?.(a.id)} />)}
            </AMSection>
            <AMSection title={`Địa điểm (${savedLocs.length})`}>
              {savedLocs.map(l => <AMLocationCard key={l.id} loc={l} />)}
            </AMSection>
            <AMSection title={`Brands (${savedBrands.length})`}>
              {savedBrands.map(b => <AMBrandCard key={b.id} brand={b} />)}
            </AMSection>
          </>
        )}
        {tab === "history" && CONTACT_HISTORY.map(h => {
          const meta = { call: "📞", message: "💬", form: "📝", view: "👁" }[h.type];
          let targetName = "";
          if (h.targetType === "agent") targetName = AGENTS.find(a => a.id === h.targetId)?.name;
          else if (h.targetType === "location") targetName = LOCATIONS.find(l => l.id === h.targetId)?.name;
          else if (h.targetType === "product") targetName = PRODUCTS_EXT.find(p => p.id === h.targetId)?.name;
          else if (h.targetType === "brand") targetName = BRANDS[h.targetId]?.name;
          return (
            <div key={h.id} style={{ display: "flex", gap: 10, padding: 10, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, marginBottom: 6 }}>
              <span style={{ fontSize: 18, flexShrink: 0 }}>{meta}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text }}>
                  <span style={{ fontWeight: 600 }}>{targetName}</span>
                  <span style={{ color: A_TOKENS.text3, marginLeft: 6, fontFamily: A_TOKENS.mono, fontSize: 10 }}>{h.date}</span>
                </div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 3, lineHeight: 1.45 }}>{h.note}</div>
              </div>
            </div>
          );
        })}
        {tab === "alerts" && (
          <>
            {[
              ["💸", "Vinhomes 2PN giảm ₫200tr", "Sản phẩm bạn đã xem vừa giảm giá"],
              ["📝", "Nguyễn Minh Anh đăng bài mới", "Tổng kết Q.1 tháng 5"],
              ["⭐", "Hương Việt có 3 review mới", "Tất cả 5★"],
              ["🎯", "5 agents Bảo An phù hợp", "Dựa trên lịch sử contact"],
            ].map((row, i) => (
              <div key={i} style={{ display: "flex", gap: 10, padding: 10, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, marginBottom: 6 }}>
                <span style={{ fontSize: 20, flexShrink: 0 }}>{row[0]}</span>
                <div>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text }}>{row[1]}</div>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 3 }}>{row[2]}</div>
                </div>
              </div>
            ))}
          </>
        )}
        {tab === "reviews" && REVIEWS.slice(0, 3).map(r => (
          <div key={r.id} style={{ padding: 10, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, marginBottom: 6 }}>
            <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4 }}>
              <AStars value={r.rating} size={11}/>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>{r.date}</span>
              {r.verified && <ABadge kind="verified">✓</ABadge>}
            </div>
            <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, lineHeight: 1.5 }}>{r.content}</p>
          </div>
        ))}
        {tab === "privacy" && (
          <AMSection title="Quyền riêng tư">
            {[["Cho agent xem profile", true], ["Gợi ý hành vi", true], ["Remarketing brand", false], ["Tên thật trên review", true]].map(([k, v], i) => (
              <label key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${A_TOKENS.border}`, cursor: "pointer" }}>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text }}>{k}</span>
                <input type="checkbox" defaultChecked={v} style={{ accentColor: A_TOKENS.accent }} />
              </label>
            ))}
          </AMSection>
        )}
      </div>
    </>
  );
}

Object.assign(window, { ACustomerScreen, AMCustomerScreen });
