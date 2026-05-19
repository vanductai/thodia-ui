// Option A — Search v2 · Mixed feed pattern.
// Replaces tab-based listing with single mixed feed + filter dropdown.
// Each card has entity-type badge so user knows what they're looking at.

const ENTITY_META = {
  agent: { label: "Agent", color: "#9F1239", icon: "👤" },
  location: { label: "Địa điểm", color: "#15803D", icon: "📍" },
  product: { label: "Sản phẩm", color: "#D97706", icon: "🏠" },
  brand: { label: "Brand", color: "#1E40AF", icon: "🏷" },
  project: { label: "Dự án", color: "#5B21B6", icon: "🏗" },
};

function EntityBadge({ kind }) {
  const m = ENTITY_META[kind];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "1px 7px", borderRadius: 4,
      fontSize: 10, fontWeight: 700, letterSpacing: 0.4,
      background: A_TOKENS.surface, color: m.color, border: `1px solid ${m.color}40`,
      fontFamily: A_TOKENS.font, textTransform: "uppercase",
    }}>{m.icon} {m.label}</span>
  );
}

// ─── Build unified feed (one item per entity, sorted) ─────────────
function buildFeed({ query, filter, brandFilter }) {
  const q = (query || "").toLowerCase();
  const items = [];

  if (filter === "all" || filter === "agents") {
    AGENTS.forEach(a => {
      if (q && !(a.name + a.title + a.location).toLowerCase().includes(q)) return;
      if (brandFilter.length && !brandFilter.includes(a.brand || "__none")) return;
      items.push({ type: "agent", id: a.id, entity: a, score: a.rating * 100 + a.reviewCount });
    });
  }
  if (filter === "all" || filter === "products") {
    PRODUCTS_EXT.forEach(p => {
      if (q && !p.name.toLowerCase().includes(q)) return;
      if (brandFilter.length && !brandFilter.includes(p.brand || "__none")) return;
      items.push({ type: "product", id: p.id, entity: p, score: p.views });
    });
  }
  if (filter === "all" || filter === "locations") {
    LOCATIONS.forEach(l => {
      if (q && !(l.name + l.address).toLowerCase().includes(q)) return;
      if (brandFilter.length && !brandFilter.includes(l.brand || "__none")) return;
      items.push({ type: "location", id: l.id, entity: l, score: l.rating * 100 + l.reviewCount });
    });
  }
  if (filter === "all" || filter === "brands") {
    [...Object.values(BRANDS), ...Object.values(PLATFORM_BRANDS)].forEach(b => {
      if (q && !b.name.toLowerCase().includes(q)) return;
      items.push({ type: "brand", id: b.id, entity: b, score: (b.rating || 4) * 100 + (b.reviews || 0) / 10 });
    });
  }
  if (filter === "all" || filter === "projects") {
    PROJECTS.forEach(p => {
      if (q && !p.name.toLowerCase().includes(q)) return;
      items.push({ type: "project", id: p.id, entity: p, score: p.rating * 100 + p.reviews });
    });
  }
  return items.sort((a, b) => b.score - a.score);
}

// ─── Desktop · Mixed feed search ──────────────────────────────────
function ASearchMixedScreen({ query, onQuery, onSelectAgent, onSelectProduct, onSelectLocation, onSelectBrand, onSelectProject }) {
  const [filter, setFilter] = React.useState("all"); // all | agents | products | locations | brands | projects
  const [cat, setCat] = React.useState("all");
  const [brandFilter, setBrandFilter] = React.useState([]);
  const [minRating, setMinRating] = React.useState(0);
  const [verified, setVerified] = React.useState(true);
  const [city, setCity] = React.useState("Tất cả");

  const catMap = { all: null, bds: "nhatot", baohiem: "baoan", fnb: "huongviet", taichinh: "anphu" };
  const catBrand = catMap[cat];

  const items = React.useMemo(() => {
    let arr = buildFeed({ query, filter, brandFilter });
    if (catBrand) arr = arr.filter(it => (it.entity.brand || it.entity.brandId) === catBrand);
    return arr;
  }, [query, filter, brandFilter, catBrand]);

  const counts = {
    all: items.length,
    agents: items.filter(i => i.type === "agent").length,
    products: items.filter(i => i.type === "product").length,
    locations: items.filter(i => i.type === "location").length,
    brands: items.filter(i => i.type === "brand").length,
    projects: items.filter(i => i.type === "project").length,
  };

  return (
    <div style={{ display: "flex", flex: 1, minHeight: 0, background: A_TOKENS.bg }}>
      {/* Filter sidebar */}
      <aside style={{ width: 240, borderRight: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, padding: "16px 16px 24px", flexShrink: 0, overflow: "auto" }} className="scroll-y">
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 8 }}>HIỂN THỊ</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 1, marginBottom: 18 }}>
          {[["all", "Tất cả entity", counts.all], ["agents", "Agents", counts.agents], ["locations", "Địa điểm", counts.locations], ["products", "Sản phẩm", counts.products], ["projects", "Dự án", counts.projects], ["brands", "Brands", counts.brands]].map(([k, lbl, n]) => (
            <button key={k} onClick={() => setFilter(k)} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              border: "none", background: filter === k ? A_TOKENS.accentSoft : "transparent",
              color: filter === k ? A_TOKENS.accent : A_TOKENS.text,
              fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: filter === k ? 600 : 500,
              padding: "7px 10px", borderRadius: 5, cursor: "pointer", textAlign: "left",
            }}>
              <span>{lbl}</span>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: filter === k ? A_TOKENS.accent : A_TOKENS.text3 }}>{n}</span>
            </button>
          ))}
        </div>

        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 8 }}>DANH MỤC</div>
        <select value={cat} onChange={e => setCat(e.target.value)} style={{ width: "100%", boxSizing: "border-box", height: 32, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, padding: "0 8px", fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, background: A_TOKENS.surface, marginBottom: 18 }}>
          <option value="all">Tất cả</option>
          <option value="bds">Bất động sản</option>
          <option value="baohiem">Bảo hiểm</option>
          <option value="fnb">F&B</option>
          <option value="taichinh">Tài chính</option>
        </select>

        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 8 }}>THÀNH PHỐ</div>
        <select value={city} onChange={e => setCity(e.target.value)} style={{ width: "100%", boxSizing: "border-box", height: 32, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, padding: "0 8px", fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, background: A_TOKENS.surface, marginBottom: 18 }}>
          {CITIES.map(c => <option key={c}>{c}</option>)}
        </select>

        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 8 }}>ĐÁNH GIÁ TỐI THIỂU</div>
        <div style={{ display: "flex", gap: 4, marginBottom: 18 }}>
          {[0, 3, 4, 4.5].map(v => (
            <button key={v} onClick={() => setMinRating(v)} style={{
              flex: 1, height: 28, border: `1px solid ${minRating === v ? A_TOKENS.accent : A_TOKENS.border}`,
              background: minRating === v ? A_TOKENS.accentSoft : A_TOKENS.surface,
              color: minRating === v ? A_TOKENS.accent : A_TOKENS.text,
              fontFamily: A_TOKENS.mono, fontSize: 11, fontWeight: 600, borderRadius: 4, cursor: "pointer",
            }}>{v === 0 ? "Tất cả" : "≥ " + v}</button>
          ))}
        </div>

        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 8 }}>XÁC THỰC</div>
        <label style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 4px", cursor: "pointer", marginBottom: 14 }}>
          <input type="checkbox" checked={verified} onChange={e => setVerified(e.target.checked)} style={{ accentColor: A_TOKENS.accent }} />
          <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text }}>Đã KYC & verified</span>
        </label>

        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 8 }}>THƯƠNG HIỆU</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {Object.values(BRANDS).map(b => (
            <label key={b.id} style={{ display: "flex", alignItems: "center", gap: 7, padding: "4px 4px", cursor: "pointer" }}>
              <input type="checkbox" checked={brandFilter.includes(b.id)} onChange={() => setBrandFilter(bf => bf.includes(b.id) ? bf.filter(x => x !== b.id) : [...bf, b.id])} style={{ accentColor: A_TOKENS.accent }} />
              <span style={{ width: 9, height: 9, borderRadius: 2, background: b.color, flexShrink: 0 }} />
              <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, flex: 1 }}>{b.name}</span>
            </label>
          ))}
          <label style={{ display: "flex", alignItems: "center", gap: 7, padding: "4px 4px", cursor: "pointer" }}>
            <input type="checkbox" checked={brandFilter.includes("__none")} onChange={() => setBrandFilter(bf => bf.includes("__none") ? bf.filter(x => x !== "__none") : [...bf, "__none"])} style={{ accentColor: A_TOKENS.accent }} />
            <span style={{ width: 9, height: 9, borderRadius: 2, border: `1px dashed ${A_TOKENS.text3}`, flexShrink: 0 }} />
            <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, fontStyle: "italic", flex: 1 }}>Chưa thuộc brand</span>
          </label>
        </div>

        <div style={{ marginTop: 20, padding: 10, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5 }}>
          <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 5 }}>MIXED FEED</div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, lineHeight: 1.5 }}>
            Mặc định hiện thị tất cả entities ngang hàng. Mỗi card có badge loại entity. Filter bên trên để focus 1 loại.
          </div>
        </div>
      </aside>

      {/* Main feed */}
      <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        {/* Search bar in main area */}
        <div style={{ padding: "14px 28px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}`, flexShrink: 0 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ flex: 1, position: "relative" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={A_TOKENS.text3} strokeWidth="2" style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)" }}>
                <circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3" strokeLinecap="round"/>
              </svg>
              <input value={query} onChange={e => onQuery(e.target.value)} placeholder="Tìm agent, sản phẩm, địa điểm, brand, dự án..." style={{ width: "100%", boxSizing: "border-box", height: 36, padding: "0 12px 0 34px", background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none" }} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>
              <span>Sắp xếp:</span>
              <select style={{ height: 30, padding: "0 8px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 4, fontFamily: A_TOKENS.font, fontSize: 12, background: A_TOKENS.surface }}>
                <option>Liên quan nhất</option>
                <option>Đánh giá cao</option>
                <option>Mới nhất</option>
                <option>Gần tôi nhất</option>
              </select>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 10 }}>
            <span style={{ fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3 }}>
              {filter === "all" ? "Tất cả kết quả" : ENTITY_META[filter.slice(0, -1)]?.label || filter}
            </span>
            <span style={{ fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text3 }}>{items.length} kết quả · cập nhật {new Date().toLocaleDateString("vi-VN")}</span>
          </div>
        </div>

        {filter === "all" && !query && (
          <ABandedFeed items={items} brandFilter={brandFilter} onSelectAgent={onSelectAgent} onSelectProduct={onSelectProduct} onSelectLocation={onSelectLocation} onSelectBrand={onSelectBrand} onSelectProject={onSelectProject} />
        )}
        {(filter !== "all" || query) && (
          <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "14px 28px 28px", display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, alignContent: "start" }}>
            {items.map(it => <AMixedCard key={it.type + ":" + it.id} item={it} onSelectAgent={onSelectAgent} onSelectProduct={onSelectProduct} onSelectLocation={onSelectLocation} onSelectBrand={onSelectBrand} onSelectProject={onSelectProject} />)}
            {!items.length && <div style={{ gridColumn: "1/-1", padding: 40, textAlign: "center", color: A_TOKENS.text3, fontFamily: A_TOKENS.font, fontSize: 13 }}>Không có kết quả khớp filter.</div>}
          </div>
        )}
      </main>
    </div>
  );
}

// ─── Banded layout (default · all view · no query) ────────────────
// Each entity type gets its own band/row · top 3-4 · "Xem tất cả →"
function ABandedFeed({ items, brandFilter, onSelectAgent, onSelectProduct, onSelectLocation, onSelectBrand, onSelectProject }) {
  const bandData = [
    { key: "agent", title: "Agents tiêu biểu", subtitle: "Cá nhân có KYC + license + ≥ 100 reviews", icon: "👤" },
    { key: "project", title: "Dự án BĐS lớn", subtitle: "Khu đô thị · căn hộ · cross-merchant", icon: "🏗" },
    { key: "location", title: "Địa điểm gần bạn", subtitle: "Văn phòng môi giới · nhà hàng · cửa hàng", icon: "📍" },
    { key: "product", title: "Sản phẩm hot", subtitle: "Lượt xem & lead cao trong 7 ngày", icon: "🏠" },
    { key: "brand", title: "Thương hiệu uy tín", subtitle: "Merchant brand + platform brand", icon: "🏷" },
  ];
  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "20px 28px 28px" }}>
      {bandData.map(b => {
        const bandItems = items.filter(it => it.type === b.key).slice(0, 4);
        if (!bandItems.length) return null;
        const meta = ENTITY_META[b.key];
        return (
          <section key={b.key} style={{ marginBottom: 26 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 16 }}>{b.icon}</span>
                  <h2 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 16, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.2 }}>{b.title}</h2>
                  <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: meta.color, fontWeight: 600, padding: "1px 6px", borderRadius: 3, border: `1px solid ${meta.color}40`, marginLeft: 2 }}>{items.filter(it => it.type === b.key).length}</span>
                </div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginTop: 3 }}>{b.subtitle}</div>
              </div>
              <button style={{ border: "none", background: "transparent", color: A_TOKENS.accent, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Xem tất cả →</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
              {bandItems.map(it => <AMixedCard key={it.type + ":" + it.id} item={it} onSelectAgent={onSelectAgent} onSelectProduct={onSelectProduct} onSelectLocation={onSelectLocation} onSelectBrand={onSelectBrand} onSelectProject={onSelectProject} />)}
            </div>
          </section>
        );
      })}
    </div>
  );
}

// ─── Unified mixed card · works for all entity types ──────────────
function AMixedCard({ item, onSelectAgent, onSelectProduct, onSelectLocation, onSelectBrand, onSelectProject }) {
  const e = item.entity;
  if (item.type === "agent") {
    const brand = BRANDS[e.brand];
    return (
      <AMixedCardShell type="agent" onClick={() => onSelectAgent?.(e.id)}>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ width: 50, height: 50, borderRadius: 8, background: e.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 17, flexShrink: 0 }}>{e.avatar}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
              <span style={{ fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 14, color: A_TOKENS.text }}>{e.name}</span>
              {e.verified && <AVerifiedDot />}
            </div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginTop: 2 }}>{e.title}{brand && ` · ${brand.name}`}{e.freelance && " · Freelance"}</div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 6, fontFamily: A_TOKENS.font, fontSize: 11 }}>
              <AStars value={e.rating} size={10}/>
              <span style={{ fontWeight: 600, color: A_TOKENS.text }}>{fmtRating(e.rating)}</span>
              <span style={{ color: A_TOKENS.text3 }}>({e.reviewCount})</span>
              <span style={{ color: A_TOKENS.green, fontWeight: 600, marginLeft: "auto" }}>{e.responseRate}%</span>
            </div>
          </div>
        </div>
      </AMixedCardShell>
    );
  }
  if (item.type === "product") {
    const brand = BRANDS[e.brand];
    return (
      <AMixedCardShell type="product" onClick={() => onSelectProduct?.(e.id)}>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ width: 60, height: 60, borderRadius: 6, background: brand ? brand.cover : "linear-gradient(135deg, #d6d3d1, #a8a29e)", flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 13, color: A_TOKENS.text, lineHeight: 1.35, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{e.name}</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 6 }}>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 14, fontWeight: 700, color: A_TOKENS.text }}>{e.price}</span>
              <span style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3 }}>{e.location} · {e.area}</span>
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
              <ABadge kind={e.status === "Hot" || e.status === "Bestseller" ? "top" : "verified"}>{e.status}</ABadge>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>{e.leads} leads · {fmtNum(e.views)} views</span>
            </div>
          </div>
        </div>
      </AMixedCardShell>
    );
  }
  if (item.type === "location") {
    const brand = BRANDS[e.brand];
    return (
      <AMixedCardShell type="location" onClick={() => onSelectLocation?.(e.id)}>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ width: 64, height: 64, borderRadius: 6, background: e.primaryPhotoBg, flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
              <span style={{ fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 13, color: A_TOKENS.text }}>{e.name.split("·").slice(-1)[0].trim()}</span>
              {e.verified && <AVerifiedDot />}
            </div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2 }}>{e.type} · {brand?.name}</div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3, marginTop: 2 }}>📍 {e.address.split(",").slice(0, 2).join(",")}</div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 6, fontFamily: A_TOKENS.font, fontSize: 11 }}>
              <AStars value={e.rating} size={10}/>
              <span style={{ fontWeight: 600, color: A_TOKENS.text }}>{fmtRating(e.rating)}</span>
              <span style={{ color: A_TOKENS.text3 }}>({fmtNum(e.reviewCount)})</span>
              <span style={{ color: e.openNow ? A_TOKENS.green : A_TOKENS.text3, fontWeight: 600, marginLeft: "auto" }}>● {e.openNow ? "Mở" : "Đóng"}</span>
            </div>
          </div>
        </div>
      </AMixedCardShell>
    );
  }
  if (item.type === "brand") {
    const isPlatform = e.ownership === "platform";
    return (
      <AMixedCardShell type="brand" onClick={() => onSelectBrand?.(e.id)}>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ width: 60, height: 60, borderRadius: 8, background: e.cover, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: A_TOKENS.font, fontWeight: 800, fontSize: 24 }}>{e.name.charAt(0)}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
              <span style={{ fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 14, color: A_TOKENS.text }}>{e.name}</span>
              {e.verified && <AVerifiedDot />}
              {isPlatform && <ABadge kind="license">PLATFORM</ABadge>}
            </div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2 }}>{e.tagline}</div>
            <div style={{ display: "flex", gap: 10, marginTop: 6, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>
              <span>{e.agents || e.mappedMerchants + " merchants"}</span>
              <span>{e.locations || e.projects + " projects"} {e.locations ? "chi nhánh" : ""}</span>
              <span style={{ marginLeft: "auto", display: "inline-flex", gap: 4, alignItems: "center" }}><AStars value={e.rating} size={10}/><span style={{ fontWeight: 600 }}>{fmtRating(e.rating)}</span></span>
            </div>
          </div>
        </div>
      </AMixedCardShell>
    );
  }
  if (item.type === "project") {
    return (
      <AMixedCardShell type="project" onClick={() => onSelectProject?.(e.id)}>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ width: 64, height: 64, borderRadius: 6, background: e.cover, flexShrink: 0, position: "relative" }}>
            <div style={{ position: "absolute", bottom: 4, left: 4, fontFamily: A_TOKENS.mono, fontSize: 9, color: "#fff", background: "rgba(0,0,0,.5)", padding: "1px 5px", borderRadius: 3 }}>{e.progress}%</div>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
              <span style={{ fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 13, color: A_TOKENS.text }}>{e.name}</span>
              {e.verified && <AVerifiedDot />}
            </div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2 }}>{e.type} · {e.cityArea}</div>
            <div style={{ display: "flex", gap: 8, marginTop: 6, fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3 }}>
              <span>{fmtNum(e.totalUnits)} căn</span>·<span>{e.agents} agents</span>·<span style={{ color: A_TOKENS.accent, fontWeight: 600 }}>{e.priceRange.min < 1000 ? e.priceRange.min + "tr" : (e.priceRange.min/1000).toFixed(1) + " tỷ"}+</span>
            </div>
          </div>
        </div>
      </AMixedCardShell>
    );
  }
  return null;
}

function AMixedCardShell({ type, onClick, children }) {
  const meta = ENTITY_META[type];
  return (
    <div onClick={onClick} style={{
      position: "relative", padding: 12, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`,
      borderRadius: 8, cursor: "pointer", transition: "border-color .15s, box-shadow .15s",
    }} onMouseEnter={e => { e.currentTarget.style.borderColor = meta.color + "60"; e.currentTarget.style.boxShadow = `0 2px 8px ${meta.color}10`; }}
       onMouseLeave={e => { e.currentTarget.style.borderColor = A_TOKENS.border; e.currentTarget.style.boxShadow = "none"; }}>
      <div style={{ position: "absolute", top: 8, right: 8 }}><EntityBadge kind={type} /></div>
      {children}
    </div>
  );
}

// ─── Mobile · Mixed feed ──────────────────────────────────────────
function AMSearchMixedScreen({ onSelectAgent, onSelectProduct, onSelectLocation, onSelectBrand, onSelectProject }) {
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState("all");
  const items = React.useMemo(() => buildFeed({ query, filter, brandFilter: [] }), [query, filter]);

  return (
    <>
      <div style={{ padding: "10px 12px 8px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}`, flexShrink: 0 }}>
        <div style={{ position: "relative", marginBottom: 10 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={A_TOKENS.text3} strokeWidth="2" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}>
            <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Tìm tất cả entity..." style={{ width: "100%", boxSizing: "border-box", height: 38, padding: "0 12px 0 32px", background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text, outline: "none" }} />
        </div>
        <div style={{ display: "flex", gap: 4, overflowX: "auto" }} className="scroll-y">
          {[["all", "Tất cả"], ["agents", "Agents"], ["locations", "Địa điểm"], ["products", "Sản phẩm"], ["projects", "Dự án"], ["brands", "Brands"]].map(([k, l]) => (
            <button key={k} onClick={() => setFilter(k)} style={{
              flexShrink: 0, padding: "5px 11px", borderRadius: 100,
              border: `1px solid ${filter === k ? A_TOKENS.text : A_TOKENS.border}`,
              background: filter === k ? A_TOKENS.text : A_TOKENS.surface,
              color: filter === k ? "#fff" : A_TOKENS.text,
              fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, cursor: "pointer",
            }}>{l}</button>
          ))}
        </div>
      </div>
      <div className="scroll-y" style={{ flex: 1, overflowY: "auto", background: A_TOKENS.bg, padding: 10 }}>
        {items.map(it => (
          <div key={it.type + ":" + it.id} style={{ marginBottom: 8 }}>
            <AMixedCard item={it} onSelectAgent={onSelectAgent} onSelectProduct={onSelectProduct} onSelectLocation={onSelectLocation} onSelectBrand={onSelectBrand} onSelectProject={onSelectProject} />
          </div>
        ))}
      </div>
    </>
  );
}

Object.assign(window, { ASearchMixedScreen, AMSearchMixedScreen, AMixedCard, EntityBadge, ENTITY_META, buildFeed });
