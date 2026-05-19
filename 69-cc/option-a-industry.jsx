// Option A — Industry-specific tab content (modular).
// Adds specialized tabs that can plug into Brand hub / Location profile
// based on industry. BĐS → Projects, F&B → Menu, BH → Plans comparison.

// ─── BĐS: Projects tab (cho Brand hub Vinhomes-style) ─────────────
function AIndustryProjectsTab({ brandId, onSelectProject }) {
  const projects = PROJECTS.filter(p => p.brandId === brandId);
  return (
    <ACard title={`${projects.length} dự án đang phân phối`}>
      <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginBottom: 14, lineHeight: 1.55 }}>
        Mỗi project là 1 cụm sản phẩm lớn — có lifecycle riêng (khởi công → bàn giao), có agents cross-merchant, có schema RealEstateListing riêng.
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {projects.map(p => (
          <div key={p.id} onClick={() => onSelectProject?.(p.id)} style={{ display: "flex", gap: 14, padding: 14, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, cursor: "pointer", transition: "border-color .15s, box-shadow .15s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = A_TOKENS.borderStrong; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,.04)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = A_TOKENS.border; e.currentTarget.style.boxShadow = "none"; }}>
            <div style={{ width: 100, height: 80, borderRadius: 6, background: p.cover, flexShrink: 0, position: "relative" }}>
              <div style={{ position: "absolute", bottom: 4, left: 4, padding: "2px 6px", background: "rgba(0,0,0,.55)", color: "#fff", fontFamily: A_TOKENS.mono, fontSize: 9, borderRadius: 3, fontWeight: 600 }}>{p.progress}%</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4 }}>
                <span style={{ fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 15, color: A_TOKENS.text }}>{p.name}</span>
                {p.verified && <AVerifiedDot />}
                <ABadge kind="license">{p.status}</ABadge>
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginBottom: 6 }}>{p.type} · {p.cityArea} · {p.landArea}</div>
              <div style={{ display: "flex", gap: 14, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>
                <span>{fmtNum(p.totalUnits)} căn</span>
                <span>·</span>
                <span>Đã bán <span style={{ color: A_TOKENS.green, fontWeight: 600 }}>{Math.round(p.soldUnits / p.totalUnits * 100)}%</span></span>
                <span>·</span>
                <span>Bàn giao <span style={{ color: A_TOKENS.text, fontWeight: 500 }}>{p.handoverTo}</span></span>
                <span>·</span>
                <span style={{ marginLeft: "auto" }}>{p.agents} agents</span>
              </div>
              <div style={{ marginTop: 6, display: "flex", gap: 6 }}>
                {p.productTypes.slice(0, 3).map(t => (
                  <span key={t} style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text2, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, padding: "2px 7px", borderRadius: 3 }}>{t}</span>
                ))}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 16, fontWeight: 700, color: A_TOKENS.accent }}>
                {p.priceRange.min < 1000 ? p.priceRange.min + "tr" : (p.priceRange.min/1000).toFixed(1) + " tỷ"}+
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3, marginTop: 2 }}>Giá khởi điểm</div>
            </div>
          </div>
        ))}
      </div>
    </ACard>
  );
}

// ─── F&B: Menu tab (cho Location profile của nhà hàng) ────────────
function AIndustryMenuTab({ locationId }) {
  const items = MENU_ITEMS.filter(m => m.locationId === locationId);
  const categories = [...new Set(items.map(i => i.category))];
  const [activeCat, setActiveCat] = React.useState(categories[0] || "all");
  const displayItems = items.filter(i => i.category === activeCat);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <ACard title={`Menu · ${items.length} món`}>
        <div style={{ display: "flex", gap: 6, marginBottom: 14, overflowX: "auto" }} className="scroll-y">
          {categories.map(c => (
            <button key={c} onClick={() => setActiveCat(c)} style={{
              flexShrink: 0, padding: "6px 14px", borderRadius: 100,
              border: `1px solid ${activeCat === c ? A_TOKENS.text : A_TOKENS.border}`,
              background: activeCat === c ? A_TOKENS.text : A_TOKENS.surface,
              color: activeCat === c ? "#fff" : A_TOKENS.text,
              fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, cursor: "pointer",
            }}>{c} <span style={{ opacity: 0.6, fontFamily: A_TOKENS.mono, fontSize: 10 }}>{items.filter(i => i.category === c).length}</span></button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
          {displayItems.map(item => (
            <div key={item.id} style={{ display: "flex", gap: 12, padding: 12, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6 }}>
              <div style={{ width: 64, height: 64, borderRadius: 6, background: item.image, flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", gap: 5, alignItems: "center", marginBottom: 4 }}>
                  <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{item.name}</span>
                  {item.popular && <ABadge kind="top">Phổ biến</ABadge>}
                </div>
                <div style={{ fontFamily: A_TOKENS.mono, fontSize: 14, fontWeight: 700, color: A_TOKENS.text, marginTop: 2 }}>{item.price}.000 ₫</div>
              </div>
              <button style={{ alignSelf: "flex-start", width: 28, height: 28, borderRadius: 14, border: `1px solid ${A_TOKENS.borderStrong}`, background: A_TOKENS.surface, color: A_TOKENS.text, fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>+</button>
            </div>
          ))}
        </div>
      </ACard>

      <ACard title="Đặt bàn trực tuyến">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          <div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 5 }}>Số khách</div>
            <select style={{ width: "100%", boxSizing: "border-box", height: 36, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, background: A_TOKENS.surface }}>
              <option>2 người</option><option>4 người</option><option>6 người</option><option>8+ người</option>
            </select>
          </div>
          <div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 5 }}>Ngày</div>
            <input type="date" style={{ width: "100%", boxSizing: "border-box", height: 36, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, background: A_TOKENS.surface }} />
          </div>
          <div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 5 }}>Giờ</div>
            <select style={{ width: "100%", boxSizing: "border-box", height: 36, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, background: A_TOKENS.surface }}>
              <option>11:30</option><option>12:00</option><option>12:30</option><option>18:30</option><option>19:00</option>
            </select>
          </div>
        </div>
        <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
          <input placeholder="Số điện thoại để xác nhận" style={{ flex: 1, height: 36, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none" }} />
          <button style={{ padding: "0 18px", height: 36, border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>Đặt bàn</button>
        </div>
        <div style={{ marginTop: 8, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>Đặt bàn miễn phí · Nhà hàng sẽ confirm qua SMS trong 15 phút.</div>
      </ACard>
    </div>
  );
}

// ─── Bảo hiểm: Plans comparison tab ───────────────────────────────
function AIndustryPlansTab({ brandId }) {
  const plans = INSURANCE_PLANS.filter(p => p.brand === brandId);
  const categories = [...new Set(plans.map(p => p.category))];
  const [cat, setCat] = React.useState(categories[0]);
  const displayPlans = plans.filter(p => p.category === cat);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <ACard title={`${plans.length} gói sản phẩm bảo hiểm`}>
        <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
          {categories.map(c => (
            <button key={c} onClick={() => setCat(c)} style={{
              padding: "5px 12px", borderRadius: 4,
              border: `1px solid ${cat === c ? A_TOKENS.accent : A_TOKENS.border}`,
              background: cat === c ? A_TOKENS.accentSoft : A_TOKENS.surface,
              color: cat === c ? A_TOKENS.accent : A_TOKENS.text,
              fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, cursor: "pointer",
            }}>{c}</button>
          ))}
        </div>

        {/* Comparison table */}
        <div style={{ display: "grid", gridTemplateColumns: `200px repeat(${displayPlans.length}, 1fr)`, gap: 0, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, overflow: "hidden" }}>
          {/* Header row */}
          <div style={{ padding: 14, background: "#FAFAF9", borderRight: `1px solid ${A_TOKENS.border}` }}>
            <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1 }}>SO SÁNH</div>
          </div>
          {displayPlans.map(p => (
            <div key={p.id} style={{ padding: 14, background: p.popular ? A_TOKENS.accentSoft : "#FAFAF9", borderRight: `1px solid ${A_TOKENS.border}`, position: "relative" }}>
              {p.popular && <div style={{ position: "absolute", top: -1, left: -1, right: -1, background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.mono, fontSize: 9, fontWeight: 700, letterSpacing: 1, padding: "3px 6px", textAlign: "center" }}>★ ĐƯỢC CHỌN NHIỀU NHẤT</div>}
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 700, color: A_TOKENS.text, marginTop: p.popular ? 14 : 0 }}>{p.name.replace(/^[^—]+— /, "")}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 8 }}>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 24, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.5 }}>{p.monthlyPrice}M</span>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>/ tháng</span>
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>{p.term}</div>
            </div>
          ))}

          {/* Feature rows */}
          {[
            ["Quyền lợi bảo vệ tử vong", "deathBenefit"],
            ["Bảo hiểm sức khỏe", "health"],
            ["Bảo hiểm tai nạn", "accident"],
            ["Bệnh hiểm nghèo", "critical"],
            ["Chi phí nằm viện/ngày", "hospital"],
            ["Tích lũy đầu tư", "savings"],
          ].map(([label, key], i) => (
            <React.Fragment key={key}>
              <div style={{ padding: "12px 14px", borderTop: `1px solid ${A_TOKENS.border}`, borderRight: `1px solid ${A_TOKENS.border}`, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, background: i % 2 ? "#FAFAF9" : A_TOKENS.surface }}>{label}</div>
              {displayPlans.map(p => {
                const v = p.features[key];
                const display = typeof v === "boolean" ? (v ? <span style={{ color: A_TOKENS.green }}><ACheck size={14}/></span> : <span style={{ color: A_TOKENS.text3 }}>—</span>) : (v ? `${v}tr` : "—");
                return (
                  <div key={p.id} style={{ padding: "12px 14px", borderTop: `1px solid ${A_TOKENS.border}`, borderRight: `1px solid ${A_TOKENS.border}`, fontFamily: typeof v === "boolean" ? A_TOKENS.font : A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text, fontWeight: 600, textAlign: "center", background: i % 2 ? "#FAFAF9" : A_TOKENS.surface }}>{display}</div>
                );
              })}
            </React.Fragment>
          ))}

          {/* CTA row */}
          <div style={{ padding: 14, borderTop: `1px solid ${A_TOKENS.border}`, borderRight: `1px solid ${A_TOKENS.border}` }} />
          {displayPlans.map(p => (
            <div key={p.id} style={{ padding: 14, borderTop: `1px solid ${A_TOKENS.border}`, borderRight: `1px solid ${A_TOKENS.border}` }}>
              <button style={{ width: "100%", height: 36, background: p.popular ? A_TOKENS.accent : A_TOKENS.surface, color: p.popular ? "#fff" : A_TOKENS.text, border: p.popular ? "none" : `1px solid ${A_TOKENS.borderStrong}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Chọn gói này</button>
            </div>
          ))}
        </div>
      </ACard>

      <ACard title="Tính phí phù hợp">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
          {[
            ["Tuổi", "32"],
            ["Giới tính", "Nam"],
            ["Nghề nghiệp", "Văn phòng"],
            ["Số người được bảo vệ", "1"],
          ].map(([k, v]) => (
            <div key={k}>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, marginBottom: 4 }}>{k}</div>
              <input defaultValue={v} style={{ width: "100%", boxSizing: "border-box", height: 32, padding: "0 8px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 4, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, outline: "none" }} />
            </div>
          ))}
        </div>
        <button style={{ marginTop: 12, padding: "8px 18px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>Tính phí với tôi →</button>
      </ACard>
    </div>
  );
}

// ─── Tài chính: Portfolio & Performance ──────────────────────────
function AIndustryPortfolioTab({ brandId }) {
  // mock performance data
  const funds = [
    { id: "f1", name: "An Phú Tăng Trưởng", category: "Quỹ mở cổ phiếu", aum: 1840, ytd: 18.4, oneYear: 24.2, threeYear: 14.8, risk: "Cao" },
    { id: "f2", name: "An Phú Cân Bằng", category: "Quỹ mở hỗn hợp", aum: 924, ytd: 11.2, oneYear: 15.8, threeYear: 10.4, risk: "Trung bình" },
    { id: "f3", name: "An Phú Trái Phiếu", category: "Quỹ trái phiếu", aum: 1240, ytd: 7.8, oneYear: 9.4, threeYear: 8.2, risk: "Thấp" },
    { id: "f4", name: "An Phú Hưu Trí", category: "Quỹ hưu trí", aum: 480, ytd: 9.2, oneYear: 12.4, threeYear: 11.8, risk: "Thấp" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <ACard title={`${funds.length} quỹ đầu tư · ₫${funds.reduce((s, f) => s + f.aum, 0)}B AUM`}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${A_TOKENS.border}` }}>
              {["QUỸ", "LOẠI", "AUM", "YTD", "1 NĂM", "3 NĂM", "RỦI RO", ""].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 6px", fontFamily: A_TOKENS.mono, fontSize: 10, fontWeight: 600, color: A_TOKENS.text3, letterSpacing: 0.6 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {funds.map(f => (
              <tr key={f.id} style={{ borderBottom: `1px solid ${A_TOKENS.border}`, cursor: "pointer" }}>
                <td style={{ padding: "12px 6px", fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{f.name}</td>
                <td style={{ padding: "12px 6px", fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>{f.category}</td>
                <td style={{ padding: "12px 6px", fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text }}>₫{f.aum}B</td>
                <td style={{ padding: "12px 6px", fontFamily: A_TOKENS.mono, fontSize: 13, fontWeight: 700, color: A_TOKENS.green }}>+{f.ytd}%</td>
                <td style={{ padding: "12px 6px", fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.green, fontWeight: 600 }}>+{f.oneYear}%</td>
                <td style={{ padding: "12px 6px", fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.green, fontWeight: 600 }}>+{f.threeYear}%</td>
                <td style={{ padding: "12px 6px" }}><ABadge kind={f.risk === "Cao" ? "top" : f.risk === "Thấp" ? "verified" : "kyc"}>{f.risk}</ABadge></td>
                <td style={{ padding: "12px 6px" }}><button style={{ padding: "4px 10px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, borderRadius: 4, cursor: "pointer" }}>Đầu tư</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </ACard>

      <ACard title="Performance · 12 tháng gần nhất">
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {funds.slice(0, 2).map((f, idx) => (
            <div key={f.id}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text }}>{f.name}</span>
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 12, fontWeight: 700, color: A_TOKENS.green }}>+{f.oneYear}%</span>
              </div>
              {/* Sparkline · 12 monthly bars */}
              <div style={{ display: "flex", gap: 3, height: 50, alignItems: "flex-end" }}>
                {Array.from({ length: 12 }).map((_, i) => {
                  // mock fluctuating positive trend
                  const seed = (idx * 11 + i * 7) % 13;
                  const h = 18 + seed * 2 + i * 1.8;
                  return <div key={i} style={{ flex: 1, height: h + "px", background: idx === 0 ? "#1E40AF" : "#15803D", borderRadius: 2, opacity: 0.4 + i * 0.05 }} />;
                })}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.text3 }}>
                <span>T6/25</span><span>T9/25</span><span>T12/25</span><span>T3/26</span><span>T5/26</span>
              </div>
            </div>
          ))}
        </div>
      </ACard>

      <ACard title="Tính lợi nhuận đầu tư">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          <div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 5 }}>Số tiền đầu tư</div>
            <input defaultValue="100" style={{ width: "100%", boxSizing: "border-box", height: 36, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.mono, fontSize: 13, color: A_TOKENS.text, outline: "none" }} />
            <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, marginTop: 3 }}>triệu VND</div>
          </div>
          <div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 5 }}>Thời gian</div>
            <select style={{ width: "100%", boxSizing: "border-box", height: 36, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, background: A_TOKENS.surface }}>
              <option>1 năm</option><option>3 năm</option><option>5 năm</option><option>10 năm</option>
            </select>
          </div>
          <div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 5 }}>Dự kiến lợi nhuận</div>
            <div style={{ height: 36, padding: "0 10px", border: `1px solid #BBF7D0`, background: A_TOKENS.greenSoft, borderRadius: 5, display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 16, fontWeight: 700, color: A_TOKENS.green }}>₫24.2tr</span>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.green }}>+24.2%</span>
            </div>
          </div>
        </div>
      </ACard>
    </div>
  );
}

// ─── Spa/Beauty: Service menu (cho Location) ─────────────────────
function AIndustryServiceTab({ locationId }) {
  const services = [
    { id: "s1", category: "Mặt", name: "Chăm sóc da chuyên sâu", duration: 75, price: 480 },
    { id: "s2", category: "Mặt", name: "HydraFacial premium", duration: 60, price: 1200, popular: true },
    { id: "s3", category: "Mặt", name: "Trị mụn công nghệ cao", duration: 90, price: 880 },
    { id: "s4", category: "Body", name: "Massage Thái cổ truyền", duration: 90, price: 680, popular: true },
    { id: "s5", category: "Body", name: "Tắm trắng cao cấp", duration: 120, price: 1480 },
    { id: "s6", category: "Body", name: "Hot stone therapy", duration: 75, price: 980 },
    { id: "s7", category: "Tóc", name: "Cắt + Tạo kiểu (Senior)", duration: 60, price: 350 },
    { id: "s8", category: "Tóc", name: "Nhuộm + Highlight", duration: 180, price: 1880 },
    { id: "s9", category: "Nail", name: "Manicure cơ bản", duration: 45, price: 280 },
    { id: "s10", category: "Nail", name: "Gel + Nail art", duration: 90, price: 580 },
  ];
  const categories = [...new Set(services.map(s => s.category))];
  const [cat, setCat] = React.useState(categories[0]);
  const display = services.filter(s => s.category === cat);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <ACard title={`Menu dịch vụ · ${services.length} liệu trình`}>
        <div style={{ display: "flex", gap: 6, marginBottom: 14, overflowX: "auto" }} className="scroll-y">
          {categories.map(c => (
            <button key={c} onClick={() => setCat(c)} style={{
              flexShrink: 0, padding: "6px 14px", borderRadius: 100,
              border: `1px solid ${cat === c ? A_TOKENS.text : A_TOKENS.border}`,
              background: cat === c ? A_TOKENS.text : A_TOKENS.surface,
              color: cat === c ? "#fff" : A_TOKENS.text,
              fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, cursor: "pointer",
            }}>{c} <span style={{ opacity: 0.6, fontFamily: A_TOKENS.mono, fontSize: 10 }}>{services.filter(s => s.category === c).length}</span></button>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {display.map(s => (
            <div key={s.id} style={{ display: "flex", gap: 14, padding: 12, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, alignItems: "center" }}>
              <div style={{ width: 48, height: 48, borderRadius: 8, background: "linear-gradient(135deg, #f5d4d4, #e7c7d6)", flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 5, alignItems: "center", marginBottom: 4 }}>
                  <span style={{ fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600 }}>{s.name}</span>
                  {s.popular && <ABadge kind="top">Hot</ABadge>}
                </div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>⏱ {s.duration} phút · Bao gồm tư vấn 15p miễn phí</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: A_TOKENS.mono, fontSize: 16, fontWeight: 700 }}>{s.price}k</div>
                <button style={{ marginTop: 6, padding: "4px 12px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, borderRadius: 4, cursor: "pointer" }}>Đặt lịch</button>
              </div>
            </div>
          ))}
        </div>
      </ACard>
      <ACard title="Combo & gói nhiều buổi">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {[
            ["Combo 5 buổi · HydraFacial", 5400, 18, "Tiết kiệm ₫1.2tr"],
            ["Trọn gói 10 lần massage", 5800, 14, "Bonus 1 hot stone"],
            ["VIP membership · 3 tháng", 8800, 25, "Không giới hạn dịch vụ basic"],
          ].map(([n, p, dc, bonus]) => (
            <div key={n} style={{ padding: 14, border: `1.5px solid ${A_TOKENS.accent}40`, background: A_TOKENS.accentSoft, borderRadius: 8 }}>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 700, color: A_TOKENS.text }}>{n}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 8 }}>
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 20, fontWeight: 700, color: A_TOKENS.accent }}>{p}k</span>
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.green, fontWeight: 600 }}>-{dc}%</span>
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 4 }}>{bonus}</div>
            </div>
          ))}
        </div>
      </ACard>
    </div>
  );
}

// ─── Giáo dục: Course catalog ────────────────────────────────────
function AIndustryCoursesTab({ brandId }) {
  const courses = [
    { id: "c1", level: "Beginner", category: "IELTS", name: "IELTS Foundation · 4.0 → 5.5", duration: "12 tuần", sessions: 36, price: 4800, instructor: "Trần Hà · 8 năm KN", students: 124, rating: 4.9 },
    { id: "c2", level: "Intermediate", category: "IELTS", name: "IELTS 5.5 → 7.0", duration: "16 tuần", sessions: 48, price: 6800, instructor: "Lê Minh · ex-IDP", students: 218, rating: 4.8, popular: true },
    { id: "c3", level: "Advanced", category: "IELTS", name: "IELTS 7.0+ Boost", duration: "8 tuần", sessions: 24, price: 5800, instructor: "Mai Tâm · 9.0 overall", students: 62, rating: 4.9 },
    { id: "c4", level: "Beginner", category: "Tiếng Trung", name: "HSK 1-2 Khởi đầu", duration: "10 tuần", sessions: 30, price: 3800, instructor: "Wang Li · native", students: 84, rating: 4.7 },
    { id: "c5", level: "Children", category: "Tiếng Anh", name: "Kids Conversation 6-10t", duration: "12 tuần", sessions: 24, price: 3200, instructor: "Sarah · UK native", students: 140, rating: 4.8 },
  ];
  return (
    <ACard title={`${courses.length} khóa học đang mở`}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {courses.map(c => (
          <div key={c.id} style={{ display: "flex", gap: 14, padding: 14, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, cursor: "pointer" }}>
            <div style={{ width: 80, height: 80, borderRadius: 8, background: "linear-gradient(135deg, #1E40AF, #5B21B6)", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 9, fontWeight: 600, letterSpacing: 1, opacity: 0.8 }}>{c.category.toUpperCase()}</span>
              <span style={{ fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 700, marginTop: 4 }}>{c.level.charAt(0)}</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4 }}>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 700 }}>{c.name}</span>
                {c.popular && <ABadge kind="top">Bestseller</ABadge>}
                <ABadge kind="neutral">{c.level}</ABadge>
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>👤 {c.instructor}</div>
              <div style={{ display: "flex", gap: 14, marginTop: 6, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>
                <span>⏱ {c.duration} · {c.sessions} buổi</span>
                <span>·</span>
                <span>👥 {c.students} học viên</span>
                <span>·</span>
                <span style={{ display: "inline-flex", gap: 3, alignItems: "center" }}><AStars value={c.rating} size={10}/><span style={{ fontWeight: 600 }}>{c.rating}</span></span>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 18, fontWeight: 700, color: A_TOKENS.text }}>{c.price}k</div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3, marginTop: 2 }}>≈ ₫{(c.price / c.sessions).toFixed(0)}k/buổi</div>
              <button style={{ marginTop: 8, padding: "5px 12px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, borderRadius: 4, cursor: "pointer" }}>Học thử miễn phí</button>
            </div>
          </div>
        ))}
      </div>
    </ACard>
  );
}

Object.assign(window, { AIndustryProjectsTab, AIndustryMenuTab, AIndustryPlansTab, AIndustryPortfolioTab, AIndustryServiceTab, AIndustryCoursesTab });
