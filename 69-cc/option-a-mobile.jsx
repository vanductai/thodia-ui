// Option A — Mobile layout. Same data, same minimal/professional aesthetic,
// adapted for 390×780 phone. Reuses A_TOKENS from option-a-registry.jsx.

// ─── Mobile status bar ─────────────────────────────────────────────
function AMStatusBar() {
  return (
    <div style={{ height: 36, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 18px", background: A_TOKENS.surface, color: A_TOKENS.text, fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 13, flexShrink: 0, borderBottom: `1px solid ${A_TOKENS.border}` }}>
      <span>9:41</span>
      <span style={{ display: "inline-flex", gap: 5, alignItems: "center" }}>
        <svg width="14" height="9" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="6" width="3" height="6"/><rect x="5" y="3.5" width="3" height="8.5"/><rect x="10" y="1" width="3" height="11"/><rect x="15" y="1" width="3" height="11"/></svg>
        <svg width="22" height="10" viewBox="0 0 28 12" fill="none"><rect x="0.5" y="0.5" width="23" height="11" rx="2" stroke="currentColor"/><rect x="2" y="2" width="18" height="8" rx="1" fill="currentColor"/></svg>
      </span>
    </div>
  );
}

// ─── Mobile top bar ────────────────────────────────────────────────
function AMTopBar({ title, onBack, right }) {
  return (
    <div style={{ height: 48, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 8px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}`, flexShrink: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {onBack && (
          <button onClick={onBack} style={{ width: 36, height: 36, border: "none", background: "transparent", color: A_TOKENS.text, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
        )}
        <span style={{ fontFamily: A_TOKENS.font, fontSize: 15, fontWeight: 600, color: A_TOKENS.text, marginLeft: onBack ? 0 : 12 }}>{title}</span>
      </div>
      <div style={{ display: "flex", gap: 2, marginRight: 6 }}>{right}</div>
    </div>
  );
}

// ─── Mobile bottom tab bar ────────────────────────────────────────
function AMTabBar({ screen, onScreen }) {
  const tabs = [
    ["search", "Tra cứu", "M14.5 14.5L19 19M11 17a6 6 0 100-12 6 6 0 000 12z"],
    ["agent", "Profile", "M16 19v-1a4 4 0 00-4-4H8a4 4 0 00-4 4v1M16 7a4 4 0 11-8 0 4 4 0 018 0z"],
    ["merchant", "Workspace", "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"],
    ["me", "Tôi", "M20 21v-2a4 4 0 00-3-3.87M4 21v-2a4 4 0 014-4h4a4 4 0 014 4v2M16 7a4 4 0 11-8 0 4 4 0 018 0z"],
  ];
  return (
    <div style={{ height: 60, display: "flex", justifyContent: "space-around", alignItems: "center", borderTop: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, flexShrink: 0, paddingBottom: 4 }}>
      {tabs.map(([k, l, d]) => {
        const active = screen === k || (k === "agent" && screen === "agent");
        return (
          <button key={k} onClick={() => onScreen(k)} style={{ flex: 1, height: "100%", border: "none", background: "transparent", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, cursor: "pointer", padding: 0 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active ? A_TOKENS.accent : A_TOKENS.text2} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d}/></svg>
            <span style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: active ? A_TOKENS.accent : A_TOKENS.text2, fontWeight: active ? 600 : 500 }}>{l}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── Mobile Search screen ─────────────────────────────────────────
function AMSearchScreen({ onSelectAgent, onSelectLocation, onSelectBrand, onSelectProduct }) {
  const [query, setQuery] = React.useState("");
  const [entity, setEntity] = React.useState("agents");
  const [brandFilter, setBrandFilter] = React.useState([]);
  const [showFilters, setShowFilters] = React.useState(false);

  const toggleBrand = (id) => setBrandFilter(b => b.includes(id) ? b.filter(x => x !== id) : [...b, id]);

  const agents = AGENTS.filter(a => {
    if (query && !(a.name + a.title).toLowerCase().includes(query.toLowerCase())) return false;
    if (brandFilter.length && !brandFilter.includes(a.brand || "__none")) return false;
    return true;
  });
  const products = PRODUCTS_EXT.filter(p => {
    if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
    if (brandFilter.length && !brandFilter.includes(p.brand || "__none")) return false;
    return true;
  });
  const locs = LOCATIONS.filter(l => !brandFilter.length || brandFilter.includes(l.brand || "__none"));

  return (
    <>
      <div style={{ padding: "10px 12px 8px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}`, flexShrink: 0 }}>
        <div style={{ position: "relative" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={A_TOKENS.text3} strokeWidth="2" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}>
            <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Tìm agent, sản phẩm, địa điểm..." style={{ width: "100%", boxSizing: "border-box", height: 38, padding: "0 38px 0 32px", background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text, outline: "none" }} />
          <button onClick={() => setShowFilters(s => !s)} style={{ position: "absolute", right: 6, top: "50%", transform: "translateY(-50%)", width: 30, height: 30, borderRadius: 6, border: "none", background: brandFilter.length ? A_TOKENS.accent : "transparent", color: brandFilter.length ? "#fff" : A_TOKENS.text2, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 6h18M6 12h12M10 18h4"/></svg>
          </button>
        </div>
        <div style={{ display: "flex", gap: 4, marginTop: 10, overflowX: "auto" }} className="scroll-y">
          {[
            ["agents", "Agents", AGENTS.length],
            ["products", "Sản phẩm", PRODUCTS_EXT.length],
            ["locations", "Địa điểm", LOCATIONS.length],
            ["brands", "Brands", Object.keys(BRANDS).length],
          ].map(([k, l, n]) => (
            <button key={k} onClick={() => setEntity(k)} style={{
              flexShrink: 0, padding: "5px 11px", borderRadius: 100, border: `1px solid ${entity === k ? A_TOKENS.text : A_TOKENS.border}`,
              background: entity === k ? A_TOKENS.text : A_TOKENS.surface, color: entity === k ? "#fff" : A_TOKENS.text,
              fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, cursor: "pointer",
            }}>{l} <span style={{ opacity: 0.6, fontFamily: A_TOKENS.mono, fontWeight: 500, fontSize: 10 }}>{n}</span></button>
          ))}
        </div>
      </div>

      {/* Filter drawer */}
      {showFilters && (
        <div style={{ padding: "10px 12px", background: "#FAFAF9", borderBottom: `1px solid ${A_TOKENS.border}` }}>
          <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>LỌC THEO BRAND</div>
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
            {Object.values(BRANDS).map(b => (
              <button key={b.id} onClick={() => toggleBrand(b.id)} style={{
                padding: "5px 10px", borderRadius: 100, border: `1px solid ${brandFilter.includes(b.id) ? b.color : A_TOKENS.border}`,
                background: brandFilter.includes(b.id) ? b.color : A_TOKENS.surface, color: brandFilter.includes(b.id) ? "#fff" : A_TOKENS.text,
                fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, cursor: "pointer",
              }}>{b.name}</button>
            ))}
            <button onClick={() => toggleBrand("__none")} style={{
              padding: "5px 10px", borderRadius: 100, border: `1px dashed ${brandFilter.includes("__none") ? A_TOKENS.text : A_TOKENS.text3}`,
              background: brandFilter.includes("__none") ? A_TOKENS.text : A_TOKENS.surface, color: brandFilter.includes("__none") ? "#fff" : A_TOKENS.text2,
              fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, cursor: "pointer", fontStyle: "italic",
            }}>Chưa thuộc brand</button>
          </div>
        </div>
      )}

      <div className="scroll-y" style={{ flex: 1, overflowY: "auto", background: A_TOKENS.bg, padding: 10 }}>
        {entity === "agents" && agents.map(a => <AMAgentCard key={a.id} agent={a} onClick={() => onSelectAgent(a.id)} />)}
        {entity === "products" && products.map(p => <AMProductCard key={p.id} product={p} onClick={() => onSelectProduct?.(p.id)} />)}
        {entity === "locations" && locs.map(l => <AMLocationCard key={l.id} loc={l} onClick={() => onSelectLocation?.(l.id)} />)}
        {entity === "brands" && Object.values(BRANDS).filter(b => !query || b.name.toLowerCase().includes(query.toLowerCase())).map(b => <AMBrandCard key={b.id} brand={b} onClick={() => onSelectBrand?.(b.id)} />)}
      </div>
    </>
  );
}

function AMAgentCard({ agent, onClick }) {
  const brand = BRANDS[agent.brand];
  return (
    <div onClick={onClick} style={{ display: "flex", gap: 12, padding: 12, marginBottom: 8, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, cursor: "pointer" }}>
      <div style={{ width: 48, height: 48, borderRadius: 8, background: agent.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 17, flexShrink: 0 }}>{agent.avatar}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 2 }}>
          <span style={{ fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 14, color: A_TOKENS.text }}>{agent.name}</span>
          {agent.verified && <AVerifiedDot />}
        </div>
        <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginBottom: 6 }}>{agent.title}{brand && ` · ${brand.name}`}{agent.freelance && " · Freelance"}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: A_TOKENS.font, fontSize: 11 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}><AStars value={agent.rating} size={10}/><span style={{ fontWeight: 600, color: A_TOKENS.text }}>{fmtRating(agent.rating)}</span><span style={{ color: A_TOKENS.text3 }}>({agent.reviewCount})</span></span>
          <span style={{ color: A_TOKENS.text3 }}>· {agent.yearsExp}y</span>
          <span style={{ color: A_TOKENS.green, fontWeight: 600 }}>· {agent.responseRate}%</span>
        </div>
      </div>
    </div>
  );
}
function AMProductCard({ product, onClick }) {
  const brand = BRANDS[product.brand];
  const agent = AGENTS.find(a => a.id === product.agentId);
  return (
    <div onClick={onClick} style={{ display: "flex", gap: 12, padding: 12, marginBottom: 8, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, cursor: onClick ? "pointer" : "default" }}>
      <div style={{ width: 64, height: 64, borderRadius: 6, background: brand ? brand.cover : "linear-gradient(135deg, #d6d3d1, #a8a29e)", flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 13, color: A_TOKENS.text, marginBottom: 2, lineHeight: 1.3 }}>{product.name}</div>
        <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginBottom: 4 }}>{product.type} · {brand ? brand.name : "Chính chủ"}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: A_TOKENS.mono, fontWeight: 600, fontSize: 14, color: A_TOKENS.text }}>{product.price}</span>
          <ABadge kind={product.status === "Hot" || product.status === "Bestseller" ? "top" : "verified"}>{product.status}</ABadge>
        </div>
        {agent && <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3, marginTop: 4 }}>Phụ trách: {agent.name}</div>}
      </div>
    </div>
  );
}
function AMLocationCard({ loc, onClick }) {
  const brand = BRANDS[loc.brand];
  return (
    <div onClick={onClick} style={{ display: "flex", gap: 12, padding: 12, marginBottom: 8, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, cursor: onClick ? "pointer" : "default" }}>
      <div style={{ width: 64, height: 64, borderRadius: 6, background: loc.primaryPhotoBg, flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 13, color: A_TOKENS.text, marginBottom: 2 }}>{loc.name.split("·").slice(-1)[0].trim()}</div>
        <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginBottom: 4 }}>{brand?.name} · {loc.address}</div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", fontFamily: A_TOKENS.font, fontSize: 11 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}><AStars value={loc.rating} size={10}/><span style={{ fontWeight: 600, color: A_TOKENS.text }}>{fmtRating(loc.rating)}</span></span>
          <span style={{ color: loc.openNow ? A_TOKENS.green : A_TOKENS.text3, fontWeight: 600 }}>● {loc.openNow ? "Đang mở" : "Đóng"}</span>
        </div>
      </div>
    </div>
  );
}
function AMBrandCard({ brand, onClick }) {
  return (
    <div onClick={onClick} style={{ marginBottom: 10, borderRadius: 8, overflow: "hidden", background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, cursor: onClick ? "pointer" : "default" }}>
      <div style={{ height: 60, background: brand.cover }} />
      <div style={{ padding: 12 }}>
        <div style={{ fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 14, color: A_TOKENS.text }}>{brand.name}</div>
        <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2 }}>{brand.tagline}</div>
        <div style={{ display: "flex", gap: 14, marginTop: 8, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>
          <span>{brand.agents} agents</span>
          <span>{brand.locations} chi nhánh</span>
          <span>★ {fmtRating(brand.rating)}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Mobile Agent Profile ──────────────────────────────────────────
function AMAgentScreen({ agentId, onBack }) {
  const agent = AGENTS.find(a => a.id === agentId) || AGENTS[0];
  const brand = BRANDS[agent.brand];
  const [tab, setTab] = React.useState("overview");
  const products = PRODUCTS_EXT.filter(p => p.agentId === agent.id);
  const reviews = REVIEWS.filter(r => r.agentId === agent.id);

  return (
    <>
      <AMTopBar onBack={onBack} title={agent.name} right={[
        <button key="share" style={{ width: 36, height: 36, border: "none", background: "transparent", cursor: "pointer", color: A_TOKENS.text2, fontSize: 16 }}>↗</button>,
      ]} />
      <div className="scroll-y" style={{ flex: 1, overflowY: "auto", background: A_TOKENS.bg }}>
        {/* Hero */}
        <div style={{ padding: 16, background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}` }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ width: 68, height: 68, borderRadius: 10, background: agent.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 26, flexShrink: 0 }}>{agent.avatar}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 2 }}>
                <h1 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3 }}>{agent.name}</h1>
                {agent.verified && <AVerifiedDot />}
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>{agent.title}</div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.accent, marginTop: 2, fontWeight: 500 }}>{brand ? brand.name : "Freelance"}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 5, marginTop: 10, flexWrap: "wrap" }}>
            {agent.badges.includes("kyc") && <ABadge kind="kyc">KYC</ABadge>}
            {agent.badges.includes("license") && <ABadge kind="license">LICENSE</ABadge>}
            {agent.badges.includes("topagent2024") && <ABadge kind="top">TOP 2024</ABadge>}
          </div>
          {/* KPI strip */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, marginTop: 14, paddingTop: 12, borderTop: `1px solid ${A_TOKENS.border}` }}>
            {[
              [fmtRating(agent.rating), "★ " + agent.reviewCount],
              [agent.yearsExp + "y", "Hành nghề"],
              [agent.responseRate + "%", "Phản hồi"],
              [String(agent.products), "Sản phẩm"],
            ].map(([v, l], i) => (
              <div key={i} style={{ textAlign: "center", borderRight: i < 3 ? `1px solid ${A_TOKENS.border}` : "none" }}>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 15, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3 }}>{v}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button style={{ flex: 1, height: 38, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Liên hệ</button>
            <button style={{ flex: 1, height: 38, background: A_TOKENS.surface, color: A_TOKENS.text, border: `1px solid ${A_TOKENS.borderStrong}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Đặt lịch</button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", padding: "0 12px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}`, position: "sticky", top: 0, zIndex: 5 }}>
          {[["overview", "Tổng quan"], ["products", `SP ${products.length}`], ["reviews", `★ ${reviews.length}`], ["schema", "SEO"]].map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} style={{
              flex: 1, border: "none", background: "transparent", padding: "10px 4px",
              fontFamily: A_TOKENS.font, fontWeight: tab === k ? 600 : 500, fontSize: 12,
              color: tab === k ? A_TOKENS.text : A_TOKENS.text2, cursor: "pointer",
              borderBottom: `2px solid ${tab === k ? A_TOKENS.text : "transparent"}`, marginBottom: -1,
            }}>{l}</button>
          ))}
        </div>

        <div style={{ padding: 12 }}>
          {tab === "overview" && (
            <>
              <AMSection title="Giới thiệu"><p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, lineHeight: 1.6 }}>{agent.bio}</p></AMSection>
              <AMSection title="Chuyên môn"><div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>{agent.specialty.map(s => <span key={s} style={{ padding: "4px 10px", background: A_TOKENS.accentSoft, color: A_TOKENS.accent, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, borderRadius: 4 }}>{s}</span>)}</div></AMSection>
              <AMSection title="Chứng chỉ">
                {agent.certs.map((c, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", padding: "8px 0", borderBottom: i < agent.certs.length - 1 ? `1px solid ${A_TOKENS.border}` : "none" }}>
                    <span style={{ width: 18, height: 18, borderRadius: 9, background: A_TOKENS.green, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><ACheck size={10}/></span>
                    <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text }}>{c}</span>
                  </div>
                ))}
              </AMSection>
            </>
          )}
          {tab === "products" && (
            <AMSection title={`${products.length} sản phẩm phụ trách`}>
              {products.map(p => <AMProductCard key={p.id} product={p} />)}
              {!products.length && <div style={{ padding: 16, textAlign: "center", color: A_TOKENS.text3, fontFamily: A_TOKENS.font, fontSize: 12 }}>Chưa có sản phẩm.</div>}
            </AMSection>
          )}
          {tab === "reviews" && (
            <AMSection title={`${reviews.length} đánh giá`}>
              {reviews.map(r => (
                <div key={r.id} style={{ padding: "10px 0", borderBottom: `1px solid ${A_TOKENS.border}` }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
                    <AStars value={r.rating} size={11}/>
                    <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text }}>{r.author}</span>
                    {r.verified && <ABadge kind="verified">✓ Xác minh</ABadge>}
                  </div>
                  <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.55 }}>{r.content}</p>
                </div>
              ))}
            </AMSection>
          )}
          {tab === "schema" && (
            <AMSection title="Schema.org Person">
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginBottom: 8 }}>Đã pass Google Rich Results Test.</div>
              {[
                ["@type", "Person · Sales agent"],
                ["@id", `thodia.vn/a/${agent.id}`],
                ["worksFor", brand?.name || "Independent"],
                ["jobTitle", agent.title],
                ["aggregateRating", `${fmtRating(agent.rating)} (${agent.reviewCount})`],
                ["address", agent.location],
                ["knowsLanguage", agent.languages.join(", ")],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "grid", gridTemplateColumns: "100px 1fr", padding: "6px 0", borderBottom: `1px solid ${A_TOKENS.border}`, fontFamily: A_TOKENS.mono, fontSize: 10 }}>
                  <span style={{ color: A_TOKENS.accent }}>{k}</span>
                  <span style={{ color: A_TOKENS.text }}>{v}</span>
                </div>
              ))}
              <div style={{ display: "flex", gap: 5, marginTop: 8 }}>
                <ABadge kind="verified"><ACheck size={9}/> JSON-LD valid</ABadge>
                <ABadge kind="kyc">Crawled 2h ago</ABadge>
              </div>
            </AMSection>
          )}
        </div>
      </div>
    </>
  );
}

function AMSection({ title, children }) {
  return (
    <div style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, padding: 12, marginBottom: 10 }}>
      <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 700, color: A_TOKENS.text, marginBottom: 10, letterSpacing: -0.1, textTransform: "uppercase", letterSpacing: 0.6 }}>{title}</div>
      {children}
    </div>
  );
}

// ─── Mobile Merchant Workspace ────────────────────────────────────
function AMMerchantScreen() {
  const [tab, setTab] = React.useState("overview");
  const brand = BRANDS.nhatot;
  const completedOrders = ORDERS.filter(o => o.status === "completed");
  const revenue = completedOrders.reduce((s, o) => s + o.amountNum, 0);
  const newLeads = CONTACTS.filter(c => c.status === "new");

  return (
    <>
      <div style={{ padding: "12px 14px 10px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}`, flexShrink: 0 }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 4 }}>MERCHANT · NHATOT-HOLDINGS</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <h1 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3 }}>{brand.name}</h1>
          <span style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>30 ngày</span>
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 10, overflowX: "auto" }} className="scroll-y">
          {[["overview", "Tổng quan"], ["orders", `Đơn (${ORDERS.length})`], ["inbox", `Inbox (${newLeads.length})`], ["agents", `Agents`], ["products", `SP`]].map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} style={{
              flexShrink: 0, padding: "5px 11px", borderRadius: 100, border: `1px solid ${tab === k ? A_TOKENS.text : A_TOKENS.border}`,
              background: tab === k ? A_TOKENS.text : A_TOKENS.surface, color: tab === k ? "#fff" : A_TOKENS.text,
              fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, cursor: "pointer",
            }}>{l}</button>
          ))}
        </div>
      </div>

      <div className="scroll-y" style={{ flex: 1, overflowY: "auto", background: A_TOKENS.bg, padding: 10 }}>
        {tab === "overview" && (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
              <AMKpi label="Views" value="48.2K" delta="+12%" />
              <AMKpi label="Leads" value={String(CONTACTS.length)} delta="+8%" />
              <AMKpi label="Đơn HT" value={String(completedOrders.length)} delta="+22%" green />
              <AMKpi label="Doanh thu" value={"₫" + (revenue / 1e9).toFixed(1) + "B"} delta="+18%" />
            </div>
            <AMSection title="Hiệu suất agents (top 4)">
              {AGENTS.filter(a => a.brand === "nhatot").slice(0, 4).map(a => (
                <div key={a.id} style={{ display: "flex", gap: 10, alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${A_TOKENS.border}` }}>
                  <div style={{ width: 32, height: 32, borderRadius: 6, background: a.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 12 }}>{a.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text }}>{a.name}</div>
                    <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>★ {fmtRating(a.rating)} · {a.reviewCount} reviews</div>
                  </div>
                  <ABadge kind="verified">● Active</ABadge>
                </div>
              ))}
            </AMSection>
            <AMSection title="Cảnh báo (4)">
              {[
                ["amber", "3 location thiếu giờ T7"],
                ["rose", "Q&A chưa reply tại Đà Nẵng"],
                ["amber", "Agent KIMOANH chưa update cert 2025"],
              ].map(([c, t], i) => (
                <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", padding: "8px 0", borderBottom: i < 2 ? `1px solid ${A_TOKENS.border}` : "none" }}>
                  <span style={{ width: 5, height: 24, borderRadius: 2, background: c === "rose" ? A_TOKENS.rose : A_TOKENS.amber }} />
                  <span style={{ flex: 1, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text }}>{t}</span>
                  <button style={{ padding: "3px 8px", border: `1px solid ${A_TOKENS.border}`, background: "transparent", borderRadius: 4, fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text, cursor: "pointer" }}>Xử lý</button>
                </div>
              ))}
            </AMSection>
          </>
        )}
        {tab === "orders" && ORDERS.map(o => {
          const st = ORDER_STATUS[o.status];
          return (
            <div key={o.id} style={{ padding: 10, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, marginBottom: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.accent, fontWeight: 500 }}>{o.id}</span>
                <span style={{ display: "inline-block", padding: "2px 7px", borderRadius: 3, fontFamily: A_TOKENS.font, fontSize: 10, fontWeight: 600, background: st.bg, color: st.fg }}>{st.label}</span>
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text, marginBottom: 2 }}>{o.customer}</div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginBottom: 6 }}>{o.product}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{o.amount}</span>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3 }}>{o.date} · {o.channel}</span>
              </div>
            </div>
          );
        })}
        {tab === "inbox" && CONTACTS.map(c => {
          const st = LEAD_STATUS[c.status];
          return (
            <div key={c.id} style={{ padding: 10, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, marginBottom: 8, borderLeft: `3px solid ${c.priority === "high" ? A_TOKENS.rose : c.priority === "medium" ? A_TOKENS.amber : A_TOKENS.text3}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{c.name}</span>
                <span style={{ display: "inline-block", padding: "1px 6px", borderRadius: 3, fontFamily: A_TOKENS.font, fontSize: 10, fontWeight: 600, background: st.bg, color: st.fg }}>{st.label}</span>
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text2, marginBottom: 4 }}>{c.source}</div>
              <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, lineHeight: 1.5, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{c.message}</p>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.text3, marginTop: 5 }}>{c.time}</div>
            </div>
          );
        })}
        {tab === "agents" && AGENTS.filter(a => a.brand === "nhatot").map(a => <AMAgentCard key={a.id} agent={a} onClick={() => {}} />)}
        {tab === "products" && PRODUCTS_EXT.filter(p => p.brand === "nhatot").map(p => <AMProductCard key={p.id} product={p} />)}
      </div>
    </>
  );
}

function AMKpi({ label, value, delta, green }) {
  const up = delta && delta.startsWith("+");
  return (
    <div style={{ padding: 12, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8 }}>
      <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.6, textTransform: "uppercase" }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 4 }}>
        <span style={{ fontFamily: A_TOKENS.font, fontSize: 20, fontWeight: 700, color: green ? A_TOKENS.green : A_TOKENS.text, letterSpacing: -0.5 }}>{value}</span>
        <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: up ? A_TOKENS.green : A_TOKENS.rose, fontWeight: 600 }}>{delta}</span>
      </div>
    </div>
  );
}

// ─── Root for mobile ──────────────────────────────────────────────
function OptionAMobile({ initialScreen = "search", initialAgent = "minhanh", initialLocation = "nhatot-q1", initialBrand = "nhatot", initialProduct = "p101", initialOnboardingStep = 0 }) {
  const [screen, setScreen] = React.useState(initialScreen);
  const [agentId, setAgentId] = React.useState(initialAgent);
  const [locationId, setLocationId] = React.useState(initialLocation);
  const [brandId, setBrandId] = React.useState(initialBrand);
  const [productId, setProductId] = React.useState(initialProduct);

  const goAgent = (id) => { setAgentId(id); setScreen("agent"); };
  const goLocation = (id) => { setLocationId(id); setScreen("location"); };
  const goBrand = (id) => { setBrandId(id); setScreen("brand"); };
  const goProduct = (id) => { setProductId(id); setScreen("product"); };

  return (
    <CartProvider>
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: A_TOKENS.bg, fontFamily: A_TOKENS.font, color: A_TOKENS.text, overflow: "hidden", position: "relative" }}>
      {screen !== "onboarding" && <AMStatusBar />}
      <ACartToast />
      {screen === "search" && <AMSearchScreen onSelectAgent={goAgent} onSelectLocation={goLocation} onSelectBrand={goBrand} onSelectProduct={goProduct} />}
      {screen === "agent" && <AMAgentScreen agentId={agentId} onBack={() => setScreen("search")} />}
      {screen === "location" && <AMLocationScreen locId={locationId} onBack={() => setScreen("search")} onSelectAgent={goAgent} />}
      {screen === "brand" && <AMBrandScreen brandId={brandId} onBack={() => setScreen("search")} onSelectAgent={goAgent} onSelectLocation={goLocation} />}
      {screen === "product" && <AMProductScreen productId={productId} onBack={() => setScreen("search")} onSelectAgent={goAgent} onOpenCart={() => {}} />}
      {screen === "merchant" && <AMMerchantScreen />}
      {screen === "onboarding" && <AMOnboardingScreen onBack={() => setScreen("me")} initialStep={initialOnboardingStep} />}
      {screen === "me" && <AMCustomerScreen onSelectAgent={goAgent} onSelectLocation={goLocation} />}
      {screen !== "onboarding" && <AMTabBar screen={screen} onScreen={setScreen} />}
    </div>
    </CartProvider>
  );
}

Object.assign(window, { OptionAMobile, AMSection, AMTopBar, AMStatusBar, AMTabBar, AMAgentCard, AMProductCard, AMLocationCard, AMBrandCard });
