// Option A — Search v3 · Categories visible (sidebar pills), city searchable.
// Categories MOVED out of dropdown into a permanent left rail.
// Entity filter is below categories (entity is not a primary filter key).

function ACitySelector({ value, onChange }) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const cities = (typeof CITIES_FULL !== "undefined" ? CITIES_FULL : CITIES) || [];
  const filtered = ["Tất cả", ...cities.filter(c => c.toLowerCase().includes(search.toLowerCase()))];
  return (
    <div style={{ position: "relative" }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: "100%", height: 34, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, background: A_TOKENS.surface, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", textAlign: "left" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}>📍 <span style={{ color: value === "Tất cả" ? A_TOKENS.text2 : A_TOKENS.text }}>{value}</span></span>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={A_TOKENS.text3} strokeWidth="2" strokeLinecap="round" style={{ transform: open ? "rotate(180deg)" : "" }}><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      {open && (
        <div style={{ position: "absolute", top: 38, left: 0, right: 0, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.borderStrong}`, borderRadius: 6, boxShadow: "0 8px 24px rgba(0,0,0,.08)", zIndex: 10, maxHeight: 280, display: "flex", flexDirection: "column" }}>
          <div style={{ padding: 8, borderBottom: `1px solid ${A_TOKENS.border}` }}>
            <input autoFocus value={search} onChange={e => setSearch(e.target.value)} placeholder="Tìm thành phố..." style={{ width: "100%", boxSizing: "border-box", height: 30, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 4, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, outline: "none" }} />
          </div>
          <div className="scroll-y" style={{ flex: 1, overflowY: "auto", padding: 4 }}>
            {filtered.map(c => (
              <button key={c} onClick={() => { onChange(c); setOpen(false); setSearch(""); }} style={{ display: "block", width: "100%", padding: "7px 10px", background: c === value ? A_TOKENS.accentSoft : "transparent", border: "none", borderRadius: 4, fontFamily: A_TOKENS.font, fontSize: 12, color: c === value ? A_TOKENS.accent : A_TOKENS.text, fontWeight: c === value ? 600 : 400, textAlign: "left", cursor: "pointer" }}>{c}</button>
            ))}
            {filtered.length === 1 && <div style={{ padding: 14, textAlign: "center", color: A_TOKENS.text3, fontFamily: A_TOKENS.font, fontSize: 12 }}>Không có tỉnh/TP khớp.</div>}
          </div>
        </div>
      )}
    </div>
  );
}

function ASearchMixedScreenV3({ query = "", onQuery = () => {}, onSelectAgent, onSelectProduct, onSelectLocation, onSelectBrand, onSelectProject }) {
  const [cat, setCat] = React.useState("all");
  const [subcat, setSubcat] = React.useState(null);
  const [entityFilter, setEntityFilter] = React.useState("all");
  const [city, setCity] = React.useState("Tất cả");
  const [brandFilter, setBrandFilter] = React.useState([]);
  const [minRating, setMinRating] = React.useState(0);
  const [verified, setVerified] = React.useState(true);
  const cats = CATEGORIES_FULL;
  const active = cats.find(c => c.id === cat);

  const items = React.useMemo(() => {
    let arr = typeof buildFeed === "function" ? buildFeed({ query, filter: entityFilter, brandFilter }) : [];
    if (cat === "vehicle") {
      // when on vehicles, include vehicle products too
      const vp = (typeof VEHICLE_PRODUCTS !== "undefined" ? VEHICLE_PRODUCTS : []).filter(p => !subcat || p.subcategory === subcat).map(p => ({ type: "product", id: p.id, entity: p, score: p.priceNum || 0 }));
      arr = [...vp, ...arr.filter(i => i.type === "brand" && (BRANDS[i.id]?.industry === "Ô tô" || PLATFORM_BRANDS[i.id]?.industry === "Ô tô"))];
    }
    return arr;
  }, [query, entityFilter, brandFilter, cat, subcat]);

  return (
    <div style={{ display: "flex", flex: 1, minHeight: 0, background: A_TOKENS.bg }}>
      {/* Sidebar */}
      <aside style={{ width: 256, borderRight: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, padding: "14px 14px 24px", flexShrink: 0, overflow: "auto" }} className="scroll-y">
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 8 }}>DANH MỤC</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 1, marginBottom: 18 }}>
          {cats.map(c => (
            <button key={c.id} onClick={() => { setCat(c.id); setSubcat(null); }} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "8px 10px",
              border: "none", background: cat === c.id ? A_TOKENS.accentSoft : "transparent",
              borderLeft: `3px solid ${cat === c.id ? c.color : "transparent"}`,
              borderRadius: 5, cursor: "pointer", textAlign: "left",
            }}>
              <span style={{ fontSize: 14, width: 18 }}>{c.icon}</span>
              <span style={{ flex: 1, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: cat === c.id ? 600 : 500, color: cat === c.id ? c.color : A_TOKENS.text }}>{c.label}</span>
              {c.hot && <span style={{ fontFamily: A_TOKENS.mono, fontSize: 9, padding: "1px 5px", background: A_TOKENS.amber, color: "#fff", borderRadius: 3, fontWeight: 700 }}>HOT</span>}
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>{c.count >= 1000 ? (c.count / 1000).toFixed(1) + "K" : c.count}</span>
            </button>
          ))}
        </div>

        {/* Subcategories (when applicable) */}
        {active?.subcategories && active.subcategories.length > 0 && (
          <>
            <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 8 }}>{active.label.toUpperCase()} · LOẠI</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 1, marginBottom: 18 }}>
              <button onClick={() => setSubcat(null)} style={{ padding: "6px 10px", border: "none", background: subcat === null ? A_TOKENS.accentSoft : "transparent", color: subcat === null ? A_TOKENS.accent : A_TOKENS.text, borderRadius: 5, cursor: "pointer", textAlign: "left", fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: subcat === null ? 600 : 500 }}>Tất cả {active.label.toLowerCase()}</button>
              {active.subcategories.map(s => (
                <button key={s.id} onClick={() => setSubcat(s.id)} style={{ padding: "6px 10px", border: "none", background: subcat === s.id ? A_TOKENS.accentSoft : "transparent", color: subcat === s.id ? A_TOKENS.accent : A_TOKENS.text, borderRadius: 5, cursor: "pointer", textAlign: "left", fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: subcat === s.id ? 600 : 500 }}>{s.label}</button>
              ))}
            </div>
          </>
        )}

        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 8 }}>THÀNH PHỐ</div>
        <div style={{ marginBottom: 18 }}><ACitySelector value={city} onChange={setCity} /></div>

        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 8 }}>ĐÁNH GIÁ</div>
        <div style={{ display: "flex", gap: 4, marginBottom: 18 }}>
          {[0, 3, 4, 4.5].map(v => (
            <button key={v} onClick={() => setMinRating(v)} style={{ flex: 1, height: 28, border: `1px solid ${minRating === v ? A_TOKENS.accent : A_TOKENS.border}`, background: minRating === v ? A_TOKENS.accentSoft : A_TOKENS.surface, color: minRating === v ? A_TOKENS.accent : A_TOKENS.text, fontFamily: A_TOKENS.mono, fontSize: 11, fontWeight: 600, borderRadius: 4, cursor: "pointer" }}>{v === 0 ? "Mọi" : "≥" + v}</button>
          ))}
        </div>

        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 8 }}>XÁC THỰC</div>
        <label style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 4px", cursor: "pointer", marginBottom: 14 }}>
          <input type="checkbox" checked={verified} onChange={e => setVerified(e.target.checked)} style={{ accentColor: A_TOKENS.accent }} />
          <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text }}>Đã KYC & verified</span>
        </label>

        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 8 }}>LOẠI ENTITY</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {[["all", "Tất cả"], ["agents", "Agents"], ["products", "Sản phẩm"], ["locations", "Địa điểm"], ["projects", "Dự án"], ["brands", "Brands"]].map(([k, l]) => (
            <button key={k} onClick={() => setEntityFilter(k)} style={{ padding: "5px 10px", border: "none", background: entityFilter === k ? "#FAFAF9" : "transparent", color: entityFilter === k ? A_TOKENS.text : A_TOKENS.text2, borderRadius: 4, cursor: "pointer", textAlign: "left", fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: entityFilter === k ? 600 : 500 }}>{l}</button>
          ))}
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "14px 28px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}`, flexShrink: 0 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ flex: 1, position: "relative" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={A_TOKENS.text3} strokeWidth="2" style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)" }}>
                <circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3" strokeLinecap="round"/>
              </svg>
              <input value={query} onChange={e => onQuery(e.target.value)} placeholder={`Tìm trong ${active?.label}...`} style={{ width: "100%", boxSizing: "border-box", height: 36, padding: "0 12px 0 34px", background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none" }} />
            </div>
            <select style={{ height: 34, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, background: A_TOKENS.surface }}>
              <option>Liên quan nhất</option><option>Đánh giá cao</option><option>Mới nhất</option><option>Giá thấp → cao</option>
            </select>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 12 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 18 }}>{active?.icon}</span>
              <span style={{ fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3 }}>{active?.label}</span>
              {subcat && <span style={{ fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text2 }}>· {active.subcategories.find(s => s.id === subcat)?.label}</span>}
            </span>
            <span style={{ fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text3 }}>{items.length} kết quả{city !== "Tất cả" ? ` tại ${city}` : ""}</span>
          </div>
        </div>

        <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "14px 28px 28px", display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, alignContent: "start" }}>
          {items.map(it => {
            if (cat === "vehicle" && it.type === "product" && (typeof VEHICLE_PRODUCTS !== "undefined" && VEHICLE_PRODUCTS.find(v => v.id === it.id))) {
              return <AVehicleCard key={it.id} product={it.entity} />;
            }
            return <AMixedCard key={it.type + ":" + it.id} item={it} onSelectAgent={onSelectAgent} onSelectProduct={onSelectProduct} onSelectLocation={onSelectLocation} onSelectBrand={onSelectBrand} onSelectProject={onSelectProject} />;
          })}
          {!items.length && <div style={{ gridColumn: "1/-1", padding: 40, textAlign: "center", color: A_TOKENS.text3, fontFamily: A_TOKENS.font, fontSize: 13 }}>Chưa có kết quả khớp filter.</div>}
        </div>
      </main>
    </div>
  );
}

function AVehicleCard({ product }) {
  return (
    <div style={{ position: "relative", padding: 12, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, cursor: "pointer", transition: "border-color .15s, box-shadow .15s" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "#a82828" + "60"; e.currentTarget.style.boxShadow = "0 2px 8px #a8282810"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = A_TOKENS.border; e.currentTarget.style.boxShadow = "none"; }}>
      <div style={{ position: "absolute", top: 8, right: 8, display: "flex", gap: 4 }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "1px 7px", borderRadius: 4, fontSize: 10, fontWeight: 700, letterSpacing: 0.4, background: A_TOKENS.surface, color: "#a82828", border: "1px solid #a8282840", fontFamily: A_TOKENS.font, textTransform: "uppercase" }}>🚗 Xe</span>
      </div>
      <div style={{ display: "flex", gap: 12 }}>
        <div style={{ width: 84, height: 64, borderRadius: 6, background: product.image, flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 13, color: A_TOKENS.text, lineHeight: 1.3, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{product.name}</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 5 }}>
            <span style={{ fontFamily: A_TOKENS.mono, fontSize: 14, fontWeight: 700, color: A_TOKENS.text }}>{product.price}</span>
            {product.popular && <ABadge kind="top">Hot</ABadge>}
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 6, fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3, flexWrap: "wrap" }}>
            <span>{product.year}</span>·<span>{product.km > 0 ? product.km.toLocaleString() + " km" : "Mới"}</span>·<span>{product.color}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ASearchMixedScreenV3, ACitySelector, AVehicleCard });
