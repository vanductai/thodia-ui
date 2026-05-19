// Option A — Thodia Registry
// Desktop · minimal & professional · list-first · schema-heavy
// Aesthetic: cool stone neutrals + deep blue accent. Inter + JetBrains Mono.

const A_TOKENS = {
  bg: "#F5F5F4",
  surface: "#FFFFFF",
  border: "#E7E5E4",
  borderStrong: "#D6D3D1",
  text: "#1C1917",
  text2: "#57534E",
  text3: "#A8A29E",
  accent: "#1E40AF",
  accentSoft: "#EFF6FF",
  green: "#15803D",
  greenSoft: "#F0FDF4",
  amber: "#D97706",
  amberSoft: "#FEF3C7",
  rose: "#9F1239",
  font: '"Inter", system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
};

// ─── Atoms ─────────────────────────────────────────────────────────
function AStar({ size = 12, filled = true }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "#F59E0B" : "none"} stroke="#F59E0B" strokeWidth="1.5">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}
function AStars({ value, size = 12 }) {
  return (
    <span style={{ display: "inline-flex", gap: 1 }}>
      {[1, 2, 3, 4, 5].map(i => <AStar key={i} size={size} filled={i <= Math.round(value)} />)}
    </span>
  );
}
function ABadge({ kind, children }) {
  const styles = {
    verified: { bg: A_TOKENS.greenSoft, fg: A_TOKENS.green, border: "#BBF7D0" },
    kyc: { bg: A_TOKENS.accentSoft, fg: A_TOKENS.accent, border: "#BFDBFE" },
    license: { bg: "#F5F3FF", fg: "#5B21B6", border: "#DDD6FE" },
    top: { bg: A_TOKENS.amberSoft, fg: A_TOKENS.amber, border: "#FDE68A" },
    neutral: { bg: "#FAFAF9", fg: A_TOKENS.text2, border: A_TOKENS.border },
  };
  const s = styles[kind] || styles.neutral;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "2px 7px", borderRadius: 4,
      fontSize: 11, fontWeight: 600, letterSpacing: 0.1,
      background: s.bg, color: s.fg, border: `1px solid ${s.border}`,
      whiteSpace: "nowrap",
    }}>{children}</span>
  );
}
function ACheck({ size = 12 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
}
function AVerifiedDot() {
  return (
    <span style={{ display: "inline-flex", width: 14, height: 14, borderRadius: 7, background: A_TOKENS.accent, color: "#fff", alignItems: "center", justifyContent: "center" }}>
      <ACheck size={9} />
    </span>
  );
}
function ALogo() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 17, color: A_TOKENS.text, letterSpacing: -0.4 }}>
      <span style={{ display: "inline-block", width: 22, height: 22, borderRadius: 5, background: A_TOKENS.text, color: "#fff", textAlign: "center", lineHeight: "22px", fontFamily: A_TOKENS.mono, fontWeight: 700, fontSize: 13 }}>T</span>
      thodia
      <span style={{ fontFamily: A_TOKENS.mono, fontWeight: 500, fontSize: 10, color: A_TOKENS.text3, marginLeft: 2, letterSpacing: 0 }}>/registry</span>
    </span>
  );
}

// ─── Top nav ───────────────────────────────────────────────────────
function ANav({ query, onQuery, screen, onScreen }) {
  const { count, bumpKey } = useCart();
  return (
    <div style={{
      height: 56, borderBottom: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface,
      display: "flex", alignItems: "center", padding: "0 28px", gap: 24, flexShrink: 0,
    }}>
      <ALogo />
      <div style={{ display: "flex", alignItems: "center", gap: 4, marginLeft: 8 }}>
        {[
          ["search", "Tra cứu"],
          ["merchant", "Merchant"],
          ["customer", "Hồ sơ tôi"],
        ].map(([k, lbl]) => (
          <button key={k} onClick={() => onScreen(k)} style={{
            border: "none", background: screen === k ? "#FAFAF9" : "transparent",
            color: screen === k ? A_TOKENS.text : A_TOKENS.text2,
            fontFamily: A_TOKENS.font, fontWeight: screen === k ? 600 : 500, fontSize: 13,
            padding: "6px 12px", borderRadius: 6, cursor: "pointer",
          }}>{lbl}</button>
        ))}
      </div>
      <div style={{ flex: 1, position: "relative", maxWidth: 480 }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={A_TOKENS.text3} strokeWidth="2" style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)" }}>
          <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" strokeLinecap="round" />
        </svg>
        <input value={query} onChange={e => onQuery(e.target.value)} placeholder="Tìm agent, location, brand hoặc danh mục..." style={{
          width: "100%", boxSizing: "border-box", height: 34, padding: "0 12px 0 32px",
          background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6,
          fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none",
        }} />
        <span style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, background: "#fff", border: `1px solid ${A_TOKENS.border}`, padding: "1px 5px", borderRadius: 3 }}>⌘K</span>
      </div>
      <div style={{ flex: 1 }} />
      <button onClick={() => onScreen("simple-merchant-onboarding")} style={{ border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, padding: "6px 12px", borderRadius: 6, cursor: "pointer" }}>Đăng ký merchant</button>
      <button onClick={() => onScreen("simple-onboarding-agent")} style={{ border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, padding: "6px 12px", borderRadius: 6, cursor: "pointer" }}>Đăng ký agent</button>
      <button onClick={() => onScreen("blog")} style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, padding: "6px 8px", cursor: "pointer" }}>Blog</button>
      <button onClick={() => onScreen("cart")} className={bumpKey > 0 ? "cart-bump" : ""} key={`cart-${bumpKey}`} style={{ position: "relative", width: 36, height: 36, padding: 0, border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text, fontSize: 14, borderRadius: 6, cursor: "pointer" }}>
        🛒
        {count > 0 && <span className="badge-pop" key={`badge-${count}`} style={{ position: "absolute", top: -4, right: -4, padding: "0 5px", height: 16, lineHeight: "16px", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.mono, fontSize: 9, fontWeight: 700, borderRadius: 8 }}>{count}</span>}
      </button>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text }}>Quân</span>
        <div style={{ width: 28, height: 28, borderRadius: 14, background: A_TOKENS.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600 }}>Q</div>
      </div>
    </div>
  );
}

// ─── Screen 1 · Search / Discovery ─────────────────────────────────
function ASearchScreen({ query, onQuery, onSelectAgent, onSelectProduct, onSelectLocation }) {
  const [entityType, setEntityType] = React.useState("agents"); // agents | products | locations | brands
  const [cat, setCat] = React.useState("all");
  const [city, setCity] = React.useState("Tất cả");
  const [minRating, setMinRating] = React.useState(0);
  const [verified, setVerified] = React.useState(true);
  const [view, setView] = React.useState("list"); // list | table
  const [sort, setSort] = React.useState("rating");
  const [brandFilter, setBrandFilter] = React.useState([]); // multi-select brand ids; [] = all

  const catMap = { all: null, bds: "nhatot", baohiem: "baoan", fnb: "huongviet", taichinh: "anphu" };
  const catBrand = catMap[cat];
  const toggleBrand = (id) => setBrandFilter(b => b.includes(id) ? b.filter(x => x !== id) : [...b, id]);

  const filtered = React.useMemo(() => {
    let arr = AGENTS.filter(a => {
      if (query && !(a.name + a.title + a.location).toLowerCase().includes(query.toLowerCase())) return false;
      if (catBrand && a.brand !== catBrand) return false;
      if (brandFilter.length && !brandFilter.includes(a.brand || "__none")) return false;
      if (city !== "Tất cả" && !a.location.includes(city.replace("TP. ", ""))) return false;
      if (a.rating < minRating) return false;
      if (verified && !a.verified) return false;
      return true;
    });
    if (sort === "rating") arr = arr.slice().sort((a, b) => b.rating - a.rating);
    if (sort === "exp") arr = arr.slice().sort((a, b) => b.yearsExp - a.yearsExp);
    if (sort === "reviews") arr = arr.slice().sort((a, b) => b.reviewCount - a.reviewCount);
    return arr;
  }, [query, catBrand, brandFilter, city, minRating, verified, sort]);

  return (
    <div style={{ display: "flex", flex: 1, minHeight: 0, background: A_TOKENS.bg }}>
      {/* Filters sidebar */}
      <aside style={{ width: 248, borderRight: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, padding: "18px 18px 24px", flexShrink: 0, overflow: "auto" }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 10 }}>DANH MỤC</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 1, marginBottom: 22 }}>
          {[["all", "Tất cả", AGENTS.length], ["bds", "Bất động sản", 248], ["baohiem", "Bảo hiểm", 1240], ["fnb", "F&B", 62], ["taichinh", "Tài chính", 420]].map(([k, lbl, n]) => (
            <button key={k} onClick={() => setCat(k)} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              border: "none", background: cat === k ? A_TOKENS.accentSoft : "transparent",
              color: cat === k ? A_TOKENS.accent : A_TOKENS.text,
              fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: cat === k ? 600 : 500,
              padding: "7px 10px", borderRadius: 5, cursor: "pointer", textAlign: "left",
            }}>
              <span>{lbl}</span>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: cat === k ? A_TOKENS.accent : A_TOKENS.text3 }}>{n}</span>
            </button>
          ))}
        </div>

        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 10 }}>THÀNH PHỐ</div>
        <select value={city} onChange={e => setCity(e.target.value)} style={{ width: "100%", boxSizing: "border-box", height: 32, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, padding: "0 8px", fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, background: A_TOKENS.surface, marginBottom: 22 }}>
          {CITIES.map(c => <option key={c}>{c}</option>)}
        </select>

        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 10 }}>ĐÁNH GIÁ TỐI THIỂU</div>
        <div style={{ display: "flex", gap: 4, marginBottom: 22 }}>
          {[0, 3, 4, 4.5].map(v => (
            <button key={v} onClick={() => setMinRating(v)} style={{
              flex: 1, height: 30, border: `1px solid ${minRating === v ? A_TOKENS.accent : A_TOKENS.border}`,
              background: minRating === v ? A_TOKENS.accentSoft : A_TOKENS.surface,
              color: minRating === v ? A_TOKENS.accent : A_TOKENS.text,
              fontFamily: A_TOKENS.mono, fontSize: 11, fontWeight: 600, borderRadius: 5, cursor: "pointer",
            }}>{v === 0 ? "Tất cả" : "≥ " + v}</button>
          ))}
        </div>

        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 10 }}>XÁC THỰC</div>
        <label style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 4px", cursor: "pointer" }}>
          <input type="checkbox" checked={verified} onChange={e => setVerified(e.target.checked)} style={{ accentColor: A_TOKENS.accent }} />
          <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text }}>Đã KYC & License</span>
        </label>
        <label style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 4px", cursor: "pointer" }}>
          <input type="checkbox" defaultChecked style={{ accentColor: A_TOKENS.accent }} />
          <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text }}>Liên kết thương hiệu</span>
        </label>
        <label style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 4px", cursor: "pointer" }}>
          <input type="checkbox" style={{ accentColor: A_TOKENS.accent }} />
          <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text }}>Có đánh giá ≥ 100</span>
        </label>

        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginTop: 22, marginBottom: 10 }}>THƯƠNG HIỆU</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {Object.values(BRANDS).map(b => (
            <label key={b.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 4px", cursor: "pointer" }}>
              <input type="checkbox" checked={brandFilter.includes(b.id)} onChange={() => toggleBrand(b.id)} style={{ accentColor: A_TOKENS.accent }} />
              <span style={{ width: 10, height: 10, borderRadius: 2, background: b.color, flexShrink: 0 }} />
              <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, flex: 1 }}>{b.name}</span>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>{b.agents}</span>
            </label>
          ))}
          <label style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 4px", cursor: "pointer" }}>
            <input type="checkbox" checked={brandFilter.includes("__none")} onChange={() => toggleBrand("__none")} style={{ accentColor: A_TOKENS.accent }} />
            <span style={{ width: 10, height: 10, borderRadius: 2, background: "transparent", border: `1px dashed ${A_TOKENS.text3}`, flexShrink: 0 }} />
            <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, fontStyle: "italic", flex: 1 }}>Chưa thuộc brand</span>
            <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>fr</span>
          </label>
          {brandFilter.length > 0 && (
            <button onClick={() => setBrandFilter([])} style={{ marginTop: 4, padding: "3px 6px", border: "none", background: "transparent", color: A_TOKENS.accent, fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 500, cursor: "pointer", textAlign: "left" }}>Xóa {brandFilter.length} lựa chọn</button>
          )}
        </div>

        <div style={{ marginTop: 28, padding: 12, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6 }}>
          <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>SCHEMA COMPLIANCE</div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, lineHeight: 1.5 }}>
            100% records tuân thủ schema <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.accent }}>LocalBusiness</span> · <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.accent }}>Person</span> theo chuẩn Google Local SEO.
          </div>
        </div>
      </aside>

      {/* Main results */}
      <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "14px 28px 0", background: A_TOKENS.surface, flexShrink: 0 }}>
          <div style={{ display: "flex", gap: 0, borderBottom: `1px solid ${A_TOKENS.border}`, marginBottom: 0 }}>
            {[
              ["agents", "Agents", AGENTS.length],
              ["products", "Sản phẩm", PRODUCTS_EXT.length],
              ["locations", "Địa điểm", LOCATIONS.length],
              ["brands", "Thương hiệu", Object.keys(BRANDS).length],
            ].map(([k, lbl, n]) => (
              <button key={k} onClick={() => setEntityType(k)} style={{
                border: "none", background: "transparent", padding: "8px 14px",
                fontFamily: A_TOKENS.font, fontWeight: entityType === k ? 600 : 500, fontSize: 13,
                color: entityType === k ? A_TOKENS.text : A_TOKENS.text2, cursor: "pointer",
                borderBottom: `2px solid ${entityType === k ? A_TOKENS.text : "transparent"}`, marginBottom: -1,
              }}>{lbl} <span style={{ fontFamily: A_TOKENS.mono, fontWeight: 500, fontSize: 11, color: A_TOKENS.text3 }}>{n}</span></button>
            ))}
          </div>
        </div>
        <div style={{ padding: "16px 28px 16px", borderBottom: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 8 }}>
            <h1 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>
              {entityType === "agents" ? "Sales agents" : entityType === "products" ? "Sản phẩm" : entityType === "locations" ? "Địa điểm kinh doanh" : "Thương hiệu"}
            </h1>
            <span style={{ fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text3 }}>
              {entityType === "agents" ? `${filtered.length} / ${AGENTS.length} kết quả` : entityType === "products" ? `${PRODUCTS_EXT.length} sản phẩm` : entityType === "locations" ? `${LOCATIONS.length} địa điểm` : `${Object.keys(BRANDS).length} brands`} · cập nhật {new Date().toLocaleDateString("vi-VN")}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>Sắp xếp</span>
            {[["rating", "Đánh giá cao"], ["reviews", "Nhiều review"], ["exp", "Kinh nghiệm"]].map(([k, lbl]) => (
              <button key={k} onClick={() => setSort(k)} style={{
                border: `1px solid ${sort === k ? A_TOKENS.text : A_TOKENS.border}`,
                background: sort === k ? A_TOKENS.text : A_TOKENS.surface,
                color: sort === k ? "#fff" : A_TOKENS.text2,
                fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, padding: "4px 10px", borderRadius: 4, cursor: "pointer",
              }}>{lbl}</button>
            ))}
            <div style={{ flex: 1 }} />
            <div style={{ display: "flex", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, overflow: "hidden" }}>
              {[["list", "Danh sách"], ["table", "Bảng"]].map(([k, lbl]) => (
                <button key={k} onClick={() => setView(k)} style={{
                  border: "none", background: view === k ? "#FAFAF9" : A_TOKENS.surface,
                  color: view === k ? A_TOKENS.text : A_TOKENS.text2,
                  fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, padding: "4px 12px", cursor: "pointer",
                }}>{lbl}</button>
              ))}
            </div>
          </div>
        </div>

        {entityType === "agents" && (
          <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: view === "list" ? "12px 28px 28px" : "0 28px 28px" }}>
            {view === "list" && filtered.map(a => (
              <AAgentRow key={a.id} agent={a} onClick={() => onSelectAgent(a.id)} />
            ))}
            {view === "table" && <AAgentTable agents={filtered} onSelect={onSelectAgent} />}
            {filtered.length === 0 && <div style={{ padding: 40, textAlign: "center", color: A_TOKENS.text3, fontFamily: A_TOKENS.font, fontSize: 13 }}>Không có kết quả khớp filter.</div>}
          </div>
        )}
        {entityType === "products" && <AProductsResults query={query} brandFilter={brandFilter} onSelectProduct={onSelectProduct} />}
        {entityType === "locations" && <ALocationsResults query={query} brandFilter={brandFilter} onSelectLocation={onSelectLocation} />}
        {entityType === "brands" && <ABrandsResults query={query} />}
      </main>
    </div>
  );
}

function AAgentRow({ agent, onClick }) {
  const brand = BRANDS[agent.brand];
  return (
    <div onClick={onClick} style={{
      display: "flex", gap: 16, padding: "14px 16px", marginBottom: 8,
      background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8,
      cursor: "pointer", transition: "border-color .15s, box-shadow .15s",
    }} onMouseEnter={e => { e.currentTarget.style.borderColor = A_TOKENS.borderStrong; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,.04)"; }}
       onMouseLeave={e => { e.currentTarget.style.borderColor = A_TOKENS.border; e.currentTarget.style.boxShadow = "none"; }}>
      <div style={{ width: 52, height: 52, borderRadius: 8, background: agent.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 18, flexShrink: 0 }}>{agent.avatar}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
          <span style={{ fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 14, color: A_TOKENS.text }}>{agent.name}</span>
          {agent.verified && <AVerifiedDot />}
          <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>·  ID {agent.id.toUpperCase()}</span>
        </div>
        <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, marginBottom: 6 }}>
          {agent.title} {brand && <>· <span style={{ color: A_TOKENS.accent, fontWeight: 500 }}>{brand.name}</span></>} {agent.freelance && <span style={{ color: A_TOKENS.amber }}>· Freelance</span>}
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
          {agent.specialty.slice(0, 3).map(s => (
            <span key={s} style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, padding: "2px 7px", borderRadius: 3 }}>{s}</span>
          ))}
        </div>
        <div style={{ display: "flex", gap: 16, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>
          <span>📍 {agent.location}</span>
          <span>🕒 {agent.responseTime}</span>
          <span>💼 {agent.yearsExp} năm</span>
        </div>
      </div>
      <div style={{ width: 144, textAlign: "right", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 4, justifyContent: "flex-end", marginBottom: 4 }}>
          <AStars value={agent.rating} size={12} />
          <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{fmtRating(agent.rating)}</span>
        </div>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3, marginBottom: 8 }}>{agent.reviewCount} đánh giá</div>
        <div style={{ display: "flex", gap: 4, justifyContent: "flex-end", flexWrap: "wrap" }}>
          {agent.badges.includes("kyc") && <ABadge kind="kyc">KYC</ABadge>}
          {agent.badges.includes("license") && <ABadge kind="license">LICENSE</ABadge>}
          {agent.badges.includes("topagent2024") && <ABadge kind="top">TOP 2024</ABadge>}
          {agent.badges.includes("mdrt") && <ABadge kind="top">MDRT</ABadge>}
        </div>
      </div>
    </div>
  );
}

function AAgentTable({ agents, onSelect }) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", background: A_TOKENS.surface, marginTop: 12, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, overflow: "hidden" }}>
      <thead>
        <tr style={{ background: "#FAFAF9", borderBottom: `1px solid ${A_TOKENS.border}` }}>
          {["AGENT", "BRAND", "LOCATIONS", "★ ĐÁNH GIÁ", "KINH NGHIỆM", "RESPONSE"].map(h => (
            <th key={h} style={{ textAlign: "left", padding: "10px 12px", fontFamily: A_TOKENS.mono, fontSize: 10, fontWeight: 600, color: A_TOKENS.text3, letterSpacing: 0.8 }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {agents.map(a => {
          const brand = BRANDS[a.brand];
          return (
            <tr key={a.id} onClick={() => onSelect(a.id)} style={{ cursor: "pointer", borderBottom: `1px solid ${A_TOKENS.border}` }}>
              <td style={{ padding: "10px 12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 5, background: a.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 11 }}>{a.avatar}</div>
                  <div>
                    <div style={{ fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 13, color: A_TOKENS.text }}>{a.name}</div>
                    <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>{a.id.toUpperCase()}</div>
                  </div>
                </div>
              </td>
              <td style={{ padding: "10px 12px", fontFamily: A_TOKENS.font, fontSize: 13, color: brand ? A_TOKENS.accent : A_TOKENS.text3 }}>{brand ? brand.name : "— Freelance"}</td>
              <td style={{ padding: "10px 12px", fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text }}>{a.locationsCount}</td>
              <td style={{ padding: "10px 12px" }}>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{fmtRating(a.rating)}</span>
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3, marginLeft: 4 }}>({a.reviewCount})</span>
              </td>
              <td style={{ padding: "10px 12px", fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2 }}>{a.yearsExp} năm</td>
              <td style={{ padding: "10px 12px", fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.green }}>{a.responseRate}% · {a.responseTime}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

// ─── Screen 2 · Agent Profile ──────────────────────────────────────
function AAgentScreen({ agentId, onBack }) {
  const agent = AGENTS.find(a => a.id === agentId) || AGENTS[0];
  const brand = BRANDS[agent.brand];
  const [tab, setTab] = React.useState("overview");
  const reviews = REVIEWS.filter(r => r.agentId === agent.id);
  const products = PRODUCTS.filter(p => p.agentId === agent.id);

  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", background: A_TOKENS.bg }}>
      {/* Breadcrumb */}
      <div style={{ padding: "14px 28px", borderBottom: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>
        <button onClick={onBack} style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: "inherit", fontSize: "inherit", cursor: "pointer", padding: 0 }}>Tra cứu</button>
        <span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span>
        {brand ? <><span>{brand.name}</span><span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span></> : null}
        <span style={{ color: A_TOKENS.text }}>{agent.name}</span>
      </div>

      {/* Hero card v2 — cover + large avatar + trust badges + social proof */}
      <div style={{ padding: "24px 28px 0" }}>
        <AAgentHeroV2 agent={agent} brand={brand} onPlayVideo={() => {}} />
      </div>

      {/* Tabs */}
      <div style={{ padding: "20px 28px 0", position: "sticky", top: 0 }}>
        <div style={{ display: "flex", gap: 0, borderBottom: `1px solid ${A_TOKENS.border}` }}>
          {[
            ["overview", "Tổng quan"],
            ["products", `Sản phẩm (${products.length})`],
            ["reviews", `Đánh giá (${reviews.length})`],
            ["schema", "Thông tin Local SEO"],
          ].map(([k, lbl]) => (
            <button key={k} onClick={() => setTab(k)} style={{
              border: "none", background: "transparent", padding: "10px 16px",
              fontFamily: A_TOKENS.font, fontWeight: tab === k ? 600 : 500, fontSize: 13,
              color: tab === k ? A_TOKENS.text : A_TOKENS.text2, cursor: "pointer",
              borderBottom: `2px solid ${tab === k ? A_TOKENS.text : "transparent"}`,
              marginBottom: -1,
            }}>{lbl}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "20px 28px 28px", display: "grid", gridTemplateColumns: "1fr 320px", gap: 20, alignItems: "start" }}>
        <div>
          {tab === "overview" && <AOverviewTab agent={agent} />}
          {tab === "products" && <AProductsTab products={products} />}
          {tab === "reviews" && <AReviewsTab reviews={reviews} agent={agent} />}
          {tab === "schema" && <ASchemaTab agent={agent} brand={brand} />}
        </div>
        <ASidebarContact agent={agent} brand={brand} />
      </div>
    </div>
  );
}

function AKpi({ label, value, sub, icon, highlight, last }) {
  return (
    <div style={{ padding: "0 16px", borderRight: last ? "none" : `1px solid ${A_TOKENS.border}` }}>
      <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.6, marginBottom: 4, textTransform: "uppercase" }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 2 }}>
        <span style={{ fontFamily: A_TOKENS.font, fontSize: 20, fontWeight: 700, color: highlight ? A_TOKENS.green : A_TOKENS.text, letterSpacing: -0.4 }}>{value}</span>
        {icon}
      </div>
      <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>{sub}</div>
    </div>
  );
}

function AOverviewTab({ agent }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <ACard title="Chuyên môn">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {agent.specialty.map(s => (
            <span key={s} style={{ fontFamily: A_TOKENS.font, fontSize: 13, padding: "5px 10px", background: A_TOKENS.accentSoft, color: A_TOKENS.accent, borderRadius: 4, fontWeight: 500 }}>{s}</span>
          ))}
        </div>
      </ACard>
      <ACard title="Chứng chỉ & giấy phép hành nghề">
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {agent.certs.map((c, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 12px", background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5 }}>
              <span style={{ width: 24, height: 24, borderRadius: 4, background: A_TOKENS.green, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><ACheck size={12} /></span>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, fontWeight: 500 }}>{c}</div>
                <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, marginTop: 2 }}>Đã xác minh qua API cơ quan cấp</div>
              </div>
            </div>
          ))}
        </div>
      </ACard>
      <ACard title="Hoạt động trên các địa điểm">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {LOCATIONS.filter(l => l.brand === agent.brand).slice(0, agent.locationsCount).map(l => (
            <div key={l.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5 }}>
              <div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, fontWeight: 500 }}>{l.name}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginTop: 2 }}>{l.address}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <ABadge kind={l.openNow ? "verified" : "neutral"}>{l.openNow ? "● Đang mở" : "○ Đóng cửa"}</ABadge>
                <div style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3, marginTop: 4 }}>{l.hours.mon}</div>
              </div>
            </div>
          ))}
          {agent.locationsCount === 0 && (
            <div style={{ padding: "12px", background: "#FEF3C7", border: "1px solid #FDE68A", borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: "#92400E" }}>
              Agent freelance — không cố định địa điểm. Hoạt động trên toàn TP.HCM.
            </div>
          )}
        </div>
      </ACard>
    </div>
  );
}

function AProductsTab({ products }) {
  return (
    <ACard title={`${products.length} sản phẩm đang phụ trách`}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${A_TOKENS.border}` }}>
            {["SẢN PHẨM", "LOẠI", "DIỆN TÍCH", "GIÁ", "TRẠNG THÁI"].map(h => (
              <th key={h} style={{ textAlign: "left", padding: "8px 8px", fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.6 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id} style={{ borderBottom: `1px solid ${A_TOKENS.border}` }}>
              <td style={{ padding: "10px 8px" }}>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, fontWeight: 500 }}>{p.name}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>{p.location} {p.brand ? `· ${BRANDS[p.brand].name}` : "· Chính chủ"}</div>
              </td>
              <td style={{ padding: "10px 8px", fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>{p.type}</td>
              <td style={{ padding: "10px 8px", fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text }}>{p.area}</td>
              <td style={{ padding: "10px 8px", fontFamily: A_TOKENS.mono, fontSize: 13, color: A_TOKENS.text, fontWeight: 600 }}>{p.price}</td>
              <td style={{ padding: "10px 8px" }}><ABadge kind={p.status === "Mới" ? "kyc" : "verified"}>{p.status}</ABadge></td>
            </tr>
          ))}
        </tbody>
      </table>
    </ACard>
  );
}

function AReviewsTab({ reviews, agent }) {
  const dist = [5, 4, 3, 2, 1].map(s => ({ s, n: reviews.filter(r => r.rating === s).length }));
  const total = reviews.length;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <ACard title="Tổng quan đánh giá">
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <div style={{ textAlign: "center", paddingRight: 24, borderRight: `1px solid ${A_TOKENS.border}` }}>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 44, fontWeight: 700, color: A_TOKENS.text, lineHeight: 1, letterSpacing: -1 }}>{fmtRating(agent.rating)}</div>
            <AStars value={agent.rating} size={16} />
            <div style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3, marginTop: 4 }}>{agent.reviewCount} đánh giá</div>
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
            {dist.map(({ s, n }) => (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text2, width: 16 }}>{s}★</span>
                <div style={{ flex: 1, height: 6, background: "#F5F5F4", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ width: `${total ? (n / total) * 100 : 0}%`, height: "100%", background: s >= 4 ? A_TOKENS.green : s === 3 ? A_TOKENS.amber : A_TOKENS.rose }} />
                </div>
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3, width: 24, textAlign: "right" }}>{n}</span>
              </div>
            ))}
          </div>
        </div>
      </ACard>
      {reviews.map(r => (
        <div key={r.id} style={{ padding: 16, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 16, background: "#E7E5E4", color: A_TOKENS.text2, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>{r.authorAvatar}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{r.author}</span>
                {r.verified && <ABadge kind="verified">Đã xác minh giao dịch</ABadge>}
              </div>
              <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 2 }}>
                <AStars value={r.rating} size={11} />
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3 }}>{r.date}</span>
              </div>
            </div>
          </div>
          <p style={{ margin: "0 0 6px", fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, lineHeight: 1.55 }}>{r.content}</p>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>{r.helpful} người thấy hữu ích</div>
        </div>
      ))}
    </div>
  );
}

function ASchemaTab({ agent, brand }) {
  const rows = [
    ["@type", "Person · Sales agent"],
    ["@id", `https://thodia.vn/a/${agent.id}`],
    ["name", agent.name],
    ["jobTitle", agent.title],
    ["worksFor.@type", "Organization"],
    ["worksFor.name", brand ? brand.name : "— (independent)"],
    ["worksFor.@id", brand ? `https://thodia.vn/b/${brand.id}` : "—"],
    ["address.@type", "PostalAddress"],
    ["address.addressLocality", agent.location.split("·")[0].trim()],
    ["address.addressRegion", agent.location.split("·")[1]?.trim()],
    ["address.addressCountry", "VN"],
    ["telephone", "+84 90 xxx xxxx"],
    ["email", `${agent.id}@thodia.vn`],
    ["knowsLanguage", agent.languages.join(", ")],
    ["hasCredential", agent.certs[0]],
    ["aggregateRating.ratingValue", fmtRating(agent.rating)],
    ["aggregateRating.reviewCount", String(agent.reviewCount)],
    ["aggregateRating.bestRating", "5"],
    ["sameAs[0]", `https://facebook.com/thodia.${agent.id}`],
    ["sameAs[1]", `https://linkedin.com/in/thodia-${agent.id}`],
    ["sameAs[2]", `https://zalo.me/thodia-${agent.id}`],
  ];
  return (
    <ACard title="Schema.org Person · markup tự sinh">
      <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginBottom: 12 }}>
        Mỗi profile trên Thodia được tự động markup theo schema chuẩn Google. Đã pass Google Rich Results Test ngày 12/05/2026.
      </div>
      <div style={{ border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, overflow: "hidden" }}>
        {rows.map(([k, v], i) => (
          <div key={k} style={{ display: "grid", gridTemplateColumns: "200px 1fr", fontFamily: A_TOKENS.mono, fontSize: 11, borderBottom: i === rows.length - 1 ? "none" : `1px solid ${A_TOKENS.border}`, background: i % 2 ? "#FAFAF9" : A_TOKENS.surface }}>
            <div style={{ padding: "7px 12px", color: A_TOKENS.accent, fontWeight: 500 }}>{k}</div>
            <div style={{ padding: "7px 12px", color: A_TOKENS.text, borderLeft: `1px solid ${A_TOKENS.border}` }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <ABadge kind="verified"><ACheck size={10}/> JSON-LD valid</ABadge>
        <ABadge kind="verified"><ACheck size={10}/> Rich Results eligible</ABadge>
        <ABadge kind="kyc">Crawled 2h ago</ABadge>
      </div>
    </ACard>
  );
}

function ACard({ title, children }) {
  return (
    <div style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, padding: 18 }}>
      <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text, marginBottom: 14, letterSpacing: -0.1 }}>{title}</div>
      {children}
    </div>
  );
}

function ASidebarContact({ agent, brand }) {
  return (
    <div style={{ position: "sticky", top: 16, display: "flex", flexDirection: "column", gap: 14 }}>
      <ACard title="Thông tin liên hệ">
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            ["Điện thoại", "+84 90 xxx xxxx", true],
            ["Email", `${agent.id}@thodia.vn`, true],
            ["Zalo", `0903.xxx.${agent.id.slice(0,3)}`, true],
            ["Khu vực", agent.location, false],
            ["Giờ làm việc", "T2-T7 · 08:30–18:00", false],
          ].map(([k, v, copy]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, letterSpacing: 0.5, textTransform: "uppercase" }}>{k}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, marginTop: 2 }}>{v}</div>
              </div>
              {copy && <button style={{ border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text2, padding: "2px 6px", borderRadius: 3, cursor: "pointer" }}>COPY</button>}
            </div>
          ))}
        </div>
      </ACard>
      {brand && (
        <ACard title="Thuộc thương hiệu">
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: 6, background: brand.cover }} />
            <div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{brand.name}</div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>{brand.tagline}</div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontFamily: A_TOKENS.font, fontSize: 12 }}>
            <div><span style={{ color: A_TOKENS.text3 }}>Agents</span> <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text }}>{brand.agents}</span></div>
            <div><span style={{ color: A_TOKENS.text3 }}>Locations</span> <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text }}>{brand.locations}</span></div>
            <div><span style={{ color: A_TOKENS.text3 }}>Đánh giá</span> <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text }}>{fmtRating(brand.rating)}</span></div>
            <div><span style={{ color: A_TOKENS.text3 }}>Từ</span> <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text }}>{brand.founded}</span></div>
          </div>
        </ACard>
      )}
      <ACard title="Tin cậy & xác minh">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            ["KYC cá nhân", "12/03/2024"],
            ["Giấy phép hành nghề", "Còn hiệu lực · 2027"],
            ["Liên kết brand", "Verified by " + (brand ? brand.name : "—")],
            ["Lần đăng nhập cuối", "2 giờ trước"],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", fontFamily: A_TOKENS.font, fontSize: 12 }}>
              <span style={{ color: A_TOKENS.text2, display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ color: A_TOKENS.green }}><ACheck size={11}/></span> {k}</span>
              <span style={{ color: A_TOKENS.text, fontFamily: A_TOKENS.mono, fontSize: 11 }}>{v}</span>
            </div>
          ))}
        </div>
      </ACard>
    </div>
  );
}

// ─── Screen 3 · Merchant Dashboard ─────────────────────────────────
function AMerchantScreen({ tab = "overview", onTab }) {
  const [internalTab, setInternalTab] = React.useState(tab);
  const activeTab = onTab ? tab : internalTab;
  const setTab = onTab || setInternalTab;
  React.useEffect(() => { if (!onTab) setInternalTab(tab); }, [tab, onTab]);
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: A_TOKENS.bg, minHeight: 0 }}>
      <div style={{ background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}`, padding: "14px 28px 0", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 10 }}>
          <div>
            <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1 }}>MERCHANT WORKSPACE · NHATOT-HOLDINGS</div>
            <h1 style={{ margin: "4px 0 0", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>Nhà Tốt Holdings</h1>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button style={{ padding: "6px 12px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, borderRadius: 5, cursor: "pointer" }}>Xuất báo cáo</button>
            <button style={{ padding: "6px 12px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>+ Thêm location</button>
          </div>
        </div>
        <div style={{ display: "flex", gap: 0, marginTop: 8, overflowX: "auto" }} className="scroll-y">
          {[
            ["overview", "Tổng quan"],
            ["orders", `Đơn hàng (${ORDERS.length})`],
            ["inbox", `Inbox (${CONTACTS.filter(c => c.status === "new").length} mới)`],
            ["reviews-mod", `Reviews (${REVIEW_QUEUE.filter(r => r.status === "flagged" || r.status === "pending-merchant-reply").length})`],
            ["qa", `Q&A (${QUESTIONS.filter(q => !q.answers.length).length})`],
            ["posts", `Posts (${POSTS.length})`],
            ["products", `Sản phẩm (${PRODUCTS_EXT.length})`],
            ["agents", `Agents (${AGENTS.filter(a => a.brand === "nhatot").length})`],
            ["locations", `Locations (${LOCATIONS.filter(l => l.brand === "nhatot").length})`],
          ].map(([k, lbl]) => (
            <button key={k} onClick={() => setTab(k)} style={{
              border: "none", background: "transparent", padding: "10px 14px",
              fontFamily: A_TOKENS.font, fontWeight: activeTab === k ? 600 : 500, fontSize: 13,
              color: activeTab === k ? A_TOKENS.text : A_TOKENS.text2, cursor: "pointer",
              borderBottom: `2px solid ${activeTab === k ? A_TOKENS.text : "transparent"}`, marginBottom: -1, whiteSpace: "nowrap", flexShrink: 0,
            }}>{lbl}</button>
          ))}
        </div>
      </div>
      {activeTab === "overview" && <AMerchantOverview />}
      {activeTab === "orders" && <AMerchantOrdersPanel />}
      {activeTab === "inbox" && <AMerchantInboxPanel />}
      {activeTab === "reviews-mod" && <AMerchantReviewsModPanel />}
      {activeTab === "qa" && <AMerchantQAModPanel />}
      {activeTab === "posts" && <AMerchantPostsPanel />}
      {activeTab === "products" && <AMerchantProductsPanel />}
      {activeTab === "agents" && <AMerchantAgentsPanel />}
      {activeTab === "locations" && <AMerchantLocationsPanel />}
    </div>
  );
}

function AMerchantProductsPanel() {
  return <div style={{ padding: "20px 28px", background: A_TOKENS.bg, flex: 1, overflow: "auto" }} className="scroll-y"><AProductsResults query="" brandFilter={["nhatot"]} /></div>;
}
function AMerchantAgentsPanel() {
  return <div style={{ padding: "20px 28px", background: A_TOKENS.bg, flex: 1, overflow: "auto" }} className="scroll-y">
    {AGENTS.filter(a => a.brand === "nhatot").map(a => <AAgentRow key={a.id} agent={a} onClick={() => {}} />)}
  </div>;
}
function AMerchantLocationsPanel() {
  return <div style={{ padding: "20px 28px", background: A_TOKENS.bg, flex: 1, overflow: "auto" }} className="scroll-y"><ALocationsResults query="" brandFilter={["nhatot"]} /></div>;
}

function AMerchantOverview() {
  const brand = BRANDS.nhatot;
  const brandAgents = AGENTS.filter(a => a.brand === brand.id);
  const completedOrders = ORDERS.filter(o => o.status === "completed");
  const revenue = completedOrders.reduce((s, o) => s + o.amountNum, 0);

  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", background: A_TOKENS.bg }}>
      <div style={{ padding: "20px 28px 0" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3 }}>Tổng quan · 30 ngày qua</h2>
          <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>{brand.tagline}</span>
        </div>
      </div>

      <div style={{ padding: "0 28px 12px", display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
        <ADashKpi label="Lượt xem" value="48.2K" delta="+12.4%" />
        <ADashKpi label="Lead inbound" value={String(CONTACTS.length)} delta="+8.2%" />
        <ADashKpi label="Đơn hoàn thành" value={String(completedOrders.length)} delta="+22%" green />
        <ADashKpi label="Doanh thu" value={"₫" + (revenue / 1e9).toFixed(1) + "B"} delta="+18%" />
        <ADashKpi label="Schema health" value="98 / 100" delta="+0.4" green />
      </div>

      <div style={{ padding: "12px 28px", display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 16 }}>
        <ACard title="Hiệu suất agents (top 6)">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${A_TOKENS.border}` }}>
                {["AGENT", "LOCATIONS", "VIEWS 30D", "LEADS", "★", "TRẠNG THÁI"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "8px 6px", fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.6 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {brandAgents.map((a, i) => (
                <tr key={a.id} style={{ borderBottom: i === brandAgents.length - 1 ? "none" : `1px solid ${A_TOKENS.border}` }}>
                  <td style={{ padding: "10px 6px" }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <div style={{ width: 26, height: 26, borderRadius: 5, background: a.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontSize: 10, fontWeight: 600 }}>{a.avatar}</div>
                      <div>
                        <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, color: A_TOKENS.text }}>{a.name}</div>
                        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>{a.id.toUpperCase()}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text }}>{a.locationsCount}</td>
                  <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text }}>{(Math.random() * 8000 + 2000).toFixed(0)}</td>
                  <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text }}>{(Math.random() * 40 + 5).toFixed(0)}</td>
                  <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text, fontWeight: 600 }}>{fmtRating(a.rating)}</td>
                  <td style={{ padding: "10px 6px" }}><ABadge kind="verified">● Active</ABadge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </ACard>

        <ACard title="Local SEO health · 12 locations">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              ["NAP consistency", 100, "Tên · Địa chỉ · SĐT khớp 100% trên 12 chi nhánh"],
              ["Hours up-to-date", 98, "11 / 12 có giờ T2-CN đầy đủ"],
              ["Categories filled", 100, "Primary + secondary"],
              ["Attributes", 92, "Đậu xe · Wifi · Wheelchair..."],
              ["Photos ≥ 30", 75, "9 / 12 đạt"],
              ["Q&A active", 67, "8 / 12 trả lời ≤ 48h"],
              ["Posts 7d", 50, "6 / 12 đăng ≥ 1 bài/tuần"],
            ].map(([k, v, hint]) => (
              <div key={k}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: A_TOKENS.font, fontSize: 12, marginBottom: 3 }}>
                  <span style={{ color: A_TOKENS.text }}>{k}</span>
                  <span style={{ fontFamily: A_TOKENS.mono, fontWeight: 600, color: v >= 90 ? A_TOKENS.green : v >= 70 ? A_TOKENS.amber : A_TOKENS.rose }}>{v}%</span>
                </div>
                <div style={{ height: 4, background: "#F5F5F4", borderRadius: 2, overflow: "hidden", marginBottom: 3 }}>
                  <div style={{ width: `${v}%`, height: "100%", background: v >= 90 ? A_TOKENS.green : v >= 70 ? A_TOKENS.amber : A_TOKENS.rose }} />
                </div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3 }}>{hint}</div>
              </div>
            ))}
          </div>
        </ACard>
      </div>

      <div style={{ padding: "0 28px 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <ACard title="Reviews stream · 7 ngày qua">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {REVIEWS.slice(0, 3).map(r => (
              <div key={r.id} style={{ padding: 10, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
                  <AStars value={r.rating} size={11} />
                  <span style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text }}>{r.author}</span>
                  <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>{r.date}</span>
                </div>
                <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.5 }}>{r.content.slice(0, 100)}…</p>
              </div>
            ))}
          </div>
        </ACard>
        <ACard title="Cảnh báo & hành động">
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              ["amber", "3 location thiếu giờ làm việc T7"],
              ["rose", "Q&A chưa trả lời tại Nhà Tốt Đà Nẵng (6 câu)"],
              ["amber", "Agent KIMOANH chưa update certificate 2025"],
              ["kyc", "Đề xuất: bật posts tự động cho 6 location"],
            ].map(([k, v], i) => (
              <div key={i} style={{ display: "flex", gap: 10, padding: 10, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5 }}>
                <span style={{ width: 6, borderRadius: 3, background: k === "rose" ? A_TOKENS.rose : k === "amber" ? A_TOKENS.amber : A_TOKENS.accent, flexShrink: 0 }} />
                <span style={{ flex: 1, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text }}>{v}</span>
                <button style={{ border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text, padding: "3px 8px", borderRadius: 3, cursor: "pointer" }}>Xử lý</button>
              </div>
            ))}
          </div>
        </ACard>
      </div>
    </div>
  );
}

function ADashKpi({ label, value, delta, green }) {
  const up = delta.startsWith("+");
  return (
    <div style={{ padding: 16, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8 }}>
      <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.6, textTransform: "uppercase", marginBottom: 8 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <span style={{ fontFamily: A_TOKENS.font, fontSize: 28, fontWeight: 700, color: green ? A_TOKENS.green : A_TOKENS.text, letterSpacing: -0.6 }}>{value}</span>
        <span style={{ fontFamily: A_TOKENS.mono, fontSize: 12, color: up ? A_TOKENS.green : A_TOKENS.rose, fontWeight: 600 }}>{delta}</span>
      </div>
    </div>
  );
}

// ─── Root for Option A ─────────────────────────────────────────────
// Modes:
//   public (default) — top nav, customer-facing discovery
//   workspace       — Notion-style sidebar, merchant/personal/platform mgmt
//   auth            — full-screen email/OTP flow
function OptionA({
  initialScreen = "search",
  initialAgent = "minhanh",
  initialMerchantTab = "overview",
  initialLocation = "nhatot-q1",
  initialBrand = "nhatot",
  initialProduct = "p101",
  initialProject = "vh-grand-park",
  initialOnboardingStep = 0,
  initialMerchantOnbStep = 0,
  initialWorkspaceId = "ws-personal-quan",
  initialWorkspaceItem = "search",
  initialPlatformSection = "applications",
  initialAuthStep = "email",
  mode = "public",
  searchVariant = "mixed", // mixed | tabs (legacy)
}) {
  const [screen, setScreen] = React.useState(initialScreen);
  const [agentId, setAgentId] = React.useState(initialAgent);
  const [locationId, setLocationId] = React.useState(initialLocation);
  const [brandId, setBrandId] = React.useState(initialBrand);
  const [productId, setProductId] = React.useState(initialProduct);
  const [projectId, setProjectId] = React.useState(initialProject);
  const [merchantTab, setMerchantTab] = React.useState(initialMerchantTab);
  const [query, setQuery] = React.useState("");
  const [workspaceId, setWorkspaceId] = React.useState(initialWorkspaceId);
  const [workspaceItem, setWorkspaceItem] = React.useState(initialWorkspaceItem);
  const [platformSection, setPlatformSection] = React.useState(initialPlatformSection);

  const goAgent = (id) => { setAgentId(id); setScreen("agent"); };
  const goLocation = (id) => { setLocationId(id); setScreen("location"); };
  const goBrand = (id) => { setBrandId(id); setScreen("brand"); };
  const goProduct = (id) => { setProductId(id); setScreen("product"); };
  const goProject = (id) => { setProjectId(id); setScreen("project"); };

  // ─── Auth mode ────────────────────────────────────────────────
  if (mode === "auth") {
    return (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: A_TOKENS.bg, fontFamily: A_TOKENS.font, color: A_TOKENS.text }}>
        <AAuthScreenV2 onBack={() => {}} initialStep={initialAuthStep} />
      </div>
    );
  }

  // ─── Workspace mode (Notion-style sidebar) ─────────────────────
  if (mode === "workspace") {
    const workspace = WORKSPACES.find(w => w.id === workspaceId) || WORKSPACES[0];
    // Map sidebar items to right-pane content
    const renderWorkspaceMain = () => {
      // Personal workspace
      if (workspace.type === "personal") {
        if (workspaceItem === "search") return <ASearchMixedScreenV3 query={query} onQuery={setQuery} onSelectAgent={goAgent} onSelectProduct={goProduct} onSelectLocation={goLocation} onSelectBrand={goBrand} onSelectProject={goProject} />;
        if (screen === "agent") return <AAgentScreen agentId={agentId} onBack={() => setScreen("workspace-home")} />;
        if (screen === "location") return <ALocationScreen locId={locationId} onBack={() => setScreen("workspace-home")} onSelectAgent={goAgent} />;
        return <ACustomerScreen onBack={() => {}} onSelectAgent={goAgent} onSelectLocation={goLocation} />;
      }
      // Platform workspace
      if (workspace.type === "platform") {
        return <APlatformAdminScreen section={workspaceItem} />;
      }
      // Merchant workspace
      if (workspaceItem === "members" || workspaceItem === "schema-health" || workspaceItem === "billing") {
        return <AWorkspaceSettingsScreen section={workspaceItem} workspace={workspace} />;
      }
      if (workspaceItem === "projects") {
        return (
          <div style={{ padding: 28, background: A_TOKENS.bg, flex: 1, overflow: "auto" }} className="scroll-y">
            <AIndustryProjectsTab brandId={workspace.merchantId} onSelectProject={goProject} />
          </div>
        );
      }
      if (workspaceItem === "brands-mgmt") {
        return <AMerchantBrandsMgmtPanel />;
      }
      return <AMerchantScreen tab={workspaceItem === "overview" ? "overview" : workspaceItem} onTab={setWorkspaceItem} />;
    };
    const bcLabel = (workspace.type === "platform" ? SIDEBAR_NAV.platform : workspace.type === "personal" ? SIDEBAR_NAV.personal : SIDEBAR_NAV.merchant)
      .flatMap(s => s.items).find(i => i.id === workspaceItem)?.label || workspaceItem;
    return (
      <div style={{ width: "100%", height: "100%", display: "flex", background: A_TOKENS.bg, fontFamily: A_TOKENS.font, color: A_TOKENS.text }}>
        <AWorkspaceSidebar workspace={workspace} onChangeWorkspace={setWorkspaceId} activeItem={workspaceItem} onItem={setWorkspaceItem} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          <AWorkspaceTopBar workspace={workspace} breadcrumbs={[bcLabel]} />
          {renderWorkspaceMain()}
        </div>
      </div>
    );
  }

  // ─── Public mode (default · top nav + customer-facing) ─────────
  const showNav = !["onboarding", "merchant-onboarding"].includes(screen);
  return (
    <CartProvider>
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: A_TOKENS.bg, fontFamily: A_TOKENS.font, color: A_TOKENS.text, position: "relative" }}>
      {showNav && <ANav query={query} onQuery={setQuery} screen={screen} onScreen={setScreen} />}
      <ACartToast />
      {screen === "search" && searchVariant === "mixed" && <ASearchMixedScreenV3 query={query} onQuery={setQuery} onSelectAgent={goAgent} onSelectProduct={goProduct} onSelectLocation={goLocation} onSelectBrand={goBrand} onSelectProject={goProject} />}
      {screen === "search" && searchVariant === "tabs" && <ASearchScreen query={query} onQuery={setQuery} onSelectAgent={goAgent} onSelectProduct={goProduct} onSelectLocation={goLocation} />}
      {screen === "agent" && <AAgentScreen agentId={agentId} onBack={() => setScreen("search")} />}
      {screen === "location" && <ALocationScreen locId={locationId} onBack={() => setScreen("search")} onSelectAgent={goAgent} />}
      {screen === "brand" && <ABrandScreen brandId={brandId} onBack={() => setScreen("search")} onSelectAgent={goAgent} onSelectLocation={goLocation} onSelectProject={goProject} />}
      {screen === "product" && <AProductScreen productId={productId} onBack={() => setScreen("search")} onSelectAgent={goAgent} onSelectLocation={goLocation} onSelectBrand={goBrand} onOpenCart={() => setScreen("cart")} />}
      {screen === "project" && <AProjectScreen projectId={projectId} onBack={() => setScreen("search")} onSelectAgent={goAgent} onSelectBrand={goBrand} onSelectProduct={goProduct} />}
      {screen === "merchant" && <AMerchantScreen tab={merchantTab} onTab={setMerchantTab} />}
      {screen === "customer" && <ACustomerScreen onBack={() => setScreen("search")} onSelectAgent={goAgent} onSelectLocation={goLocation} />}
      {screen === "onboarding" && <ASimpleOnboardingScreen onBack={() => setScreen("search")} role="agent" />}
      {screen === "merchant-onboarding" && <ASimpleMerchantOnbScreen onBack={() => setScreen("search")} />}
      {screen === "order-detail-agent" && <AOrderDetailScreen orderId="ORD-2026-04812" perspective="agent" onBack={() => setScreen("search")} />}
      {screen === "order-detail-merchant" && <AOrderDetailScreen orderId="ORD-2026-04812" perspective="merchant" onBack={() => setScreen("search")} />}
      {screen === "auth-v2" && <AAuthScreenV2 onBack={() => setScreen("search")} initialStep={initialAuthStep} />}
      {screen === "search-v3" && <ASearchMixedScreenV3 query={query} onQuery={setQuery} onSelectAgent={goAgent} onSelectProduct={goProduct} onSelectLocation={goLocation} onSelectBrand={goBrand} onSelectProject={goProject} />}
      {screen === "blog" && <ABlogListScreen onBack={() => setScreen("search")} onOpenPost={(id) => { setProductId(id); setScreen("blog-post"); }} />}
      {screen === "blog-post" && <ABlogPostScreen postId={productId} onBack={() => setScreen("blog")} />}
      {screen === "cart" && <ACartScreen onBack={() => setScreen("search")} onCheckout={() => setScreen("checkout")} />}
      {screen === "checkout" && <ACheckoutScreen onBack={() => setScreen("cart")} />}
      {screen === "simple-onboarding-customer" && <ASimpleOnboardingScreen onBack={() => setScreen("search")} role="customer" />}
      {screen === "simple-onboarding-agent" && <ASimpleOnboardingScreen onBack={() => setScreen("search")} role="agent" />}
      {screen === "simple-merchant-onboarding" && <ASimpleMerchantOnbScreen onBack={() => setScreen("search")} />}
    </div>
    </CartProvider>
  );
}

Object.assign(window, { OptionA, A_TOKENS, AStar, AStars, ABadge, ACheck, AVerifiedDot, ACard, AKpi, ADashKpi, AAgentRow, ANav, ASearchScreen, AAgentScreen, AMerchantScreen });
