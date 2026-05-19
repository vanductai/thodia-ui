// Option A — Location profile (desktop + mobile).
// Reuses A_TOKENS, ABadge, AStars, ACard, ACheck, AVerifiedDot, AKpi from option-a-registry.

// ─── Hours helper ─────────────────────────────────────────────────
const DAY_LABELS = { mon: "Thứ Hai", tue: "Thứ Ba", wed: "Thứ Tư", thu: "Thứ Năm", fri: "Thứ Sáu", sat: "Thứ Bảy", sun: "Chủ Nhật" };
const DAY_SHORT = { mon: "T2", tue: "T3", wed: "T4", thu: "T5", fri: "T6", sat: "T7", sun: "CN" };

// ─── Map placeholder (subtle stripes + pin) ───────────────────────
function ALocationMap({ height = 220, coords = "10.7717°N, 106.6986°E" }) {
  return (
    <div style={{
      height, borderRadius: 8, border: `1px solid ${A_TOKENS.border}`, overflow: "hidden",
      position: "relative",
      background: "repeating-linear-gradient(45deg, #F0EFEC, #F0EFEC 6px, #F5F4F1 6px, #F5F4F1 12px)",
    }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 55%, rgba(30, 64, 175, 0.06), transparent 60%)" }} />
      <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -100%)" }}>
        <div style={{
          width: 28, height: 28, borderRadius: "50% 50% 50% 0", background: A_TOKENS.accent,
          transform: "rotate(-45deg)", boxShadow: "0 4px 12px rgba(30, 64, 175, 0.3)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <div style={{ transform: "rotate(45deg)", color: "#fff", fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 700 }}>📍</div>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 8, left: 8, fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text2, background: "rgba(255,255,255,0.9)", padding: "3px 8px", borderRadius: 3, border: `1px solid ${A_TOKENS.border}` }}>{coords}</div>
      <button style={{ position: "absolute", top: 8, right: 8, padding: "5px 10px", background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 500, color: A_TOKENS.text, cursor: "pointer" }}>Mở trên Google Maps ↗</button>
    </div>
  );
}

// ─── Photo strip ──────────────────────────────────────────────────
function ALocationPhotos({ loc, count = 5 }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gridTemplateRows: "repeat(2, 120px)", gap: 4, borderRadius: 8, overflow: "hidden" }}>
      <div style={{ gridRow: "span 2", background: loc.primaryPhotoBg, position: "relative" }}>
        <div style={{ position: "absolute", bottom: 10, left: 10, fontFamily: A_TOKENS.mono, fontSize: 10, color: "#fff", background: "rgba(0,0,0,0.4)", padding: "3px 7px", borderRadius: 3, letterSpacing: 0.4 }}>PHOTO · CHÍNH</div>
      </div>
      {[1, 2, 3, 4].map(i => (
        <div key={i} style={{ background: `linear-gradient(${i * 60}deg, ${A_TOKENS.borderStrong}, #FAFAF9)`, position: "relative" }}>
          {i === 4 && <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 14 }}>+{loc.photos - 4} ảnh</div>}
        </div>
      ))}
    </div>
  );
}

// ─── Hours block (7 days) ─────────────────────────────────────────
function AHoursBlock({ hours, openNow }) {
  const todayKey = "mon"; // mock
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <span style={{ width: 8, height: 8, borderRadius: 4, background: openNow ? A_TOKENS.green : A_TOKENS.rose }} />
        <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: openNow ? A_TOKENS.green : A_TOKENS.rose }}>{openNow ? "Đang mở cửa" : "Đã đóng cửa"}</span>
        <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>· Đóng cửa lúc 18:00</span>
      </div>
      {Object.entries(hours).map(([day, time]) => (
        <div key={day} style={{ display: "grid", gridTemplateColumns: "80px 1fr", padding: "4px 0", borderTop: day === "mon" ? "none" : `1px dashed ${A_TOKENS.border}`, fontFamily: A_TOKENS.font, fontSize: 12, color: day === todayKey ? A_TOKENS.text : A_TOKENS.text2, fontWeight: day === todayKey ? 600 : 400 }}>
          <span>{DAY_LABELS[day]}</span>
          <span style={{ fontFamily: A_TOKENS.mono }}>{time}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Schema rows for Location ─────────────────────────────────────
function ALocationSchema({ loc, brand }) {
  const rows = [
    ["@type", "LocalBusiness · " + loc.type],
    ["@id", `https://thodia.vn/l/${loc.id}`],
    ["name", loc.name],
    ["parentOrganization", brand ? brand.name : "—"],
    ["address.@type", "PostalAddress"],
    ["address.streetAddress", loc.address.split(",")[0]],
    ["address.addressLocality", loc.address.split(",").slice(-2, -1)[0]?.trim()],
    ["address.addressRegion", loc.address.split(",").slice(-1)[0]?.trim()],
    ["address.postalCode", "70000"],
    ["address.addressCountry", "VN"],
    ["geo.@type", "GeoCoordinates"],
    ["geo.latitude", loc.coords.split(",")[0].trim()],
    ["geo.longitude", loc.coords.split(",")[1].trim()],
    ["telephone", loc.phone],
    ["email", loc.email],
    ["url", "https://" + loc.website],
    ["openingHoursSpecification[]", "7 ngày · DayOfWeek + opens + closes"],
    ["aggregateRating.ratingValue", fmtRating(loc.rating)],
    ["aggregateRating.reviewCount", String(loc.reviewCount)],
    ["amenityFeature[]", loc.attributes.join(", ")],
    ["additionalType[]", loc.categories.slice(1).join(", ")],
    ["sameAs[]", `facebook.com/thodia.${loc.id}, zalo.me/${loc.id}`],
  ];
  return (
    <ACard title="Schema.org LocalBusiness · markup tự sinh">
      <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginBottom: 12 }}>
        Pass Google Rich Results Test 12/05/2026. Crawled 4 giờ trước.
      </div>
      <div style={{ border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, overflow: "hidden" }}>
        {rows.map(([k, v], i) => (
          <div key={k} style={{ display: "grid", gridTemplateColumns: "220px 1fr", fontFamily: A_TOKENS.mono, fontSize: 11, borderBottom: i === rows.length - 1 ? "none" : `1px solid ${A_TOKENS.border}`, background: i % 2 ? "#FAFAF9" : A_TOKENS.surface }}>
            <div style={{ padding: "7px 12px", color: A_TOKENS.accent, fontWeight: 500 }}>{k}</div>
            <div style={{ padding: "7px 12px", color: A_TOKENS.text, borderLeft: `1px solid ${A_TOKENS.border}` }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <ABadge kind="verified"><ACheck size={10}/> JSON-LD valid</ABadge>
        <ABadge kind="verified"><ACheck size={10}/> Rich Results eligible</ABadge>
        <ABadge kind="kyc">Crawled 4h ago</ABadge>
      </div>
    </ACard>
  );
}

// ─── Desktop · Location profile screen ────────────────────────────
function ALocationScreen({ locId, onBack, onSelectAgent }) {
  const loc = LOCATIONS.find(l => l.id === locId) || LOCATIONS[0];
  const brand = BRANDS[loc.brand];
  const [tab, setTab] = React.useState("overview");
  const locAgents = AGENTS.filter(a => a.brand === loc.brand).slice(0, loc.agents);
  const locProducts = PRODUCTS_EXT.filter(p => p.locationId === loc.id);
  const locQuestions = QUESTIONS.filter(q => q.entityType === "location" && q.entityId === loc.id);
  const locPosts = POSTS.filter(p => p.entityType === "location" && p.entityId === loc.id);

  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", background: A_TOKENS.bg }}>
      {/* Breadcrumb */}
      <div style={{ padding: "14px 28px", borderBottom: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>
        <button onClick={onBack} style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: "inherit", fontSize: "inherit", cursor: "pointer", padding: 0 }}>Tra cứu</button>
        <span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span>
        <span>Địa điểm</span>
        {brand && <><span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span><span>{brand.name}</span></>}
        <span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span>
        <span style={{ color: A_TOKENS.text }}>{loc.name.split("·").slice(-1)[0].trim()}</span>
      </div>

      <div style={{ padding: "24px 28px 0" }}>
        <ALocationPhotos loc={loc} />

        {/* Hero card */}
        <div style={{ marginTop: 16, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 10, padding: 24 }}>
          <div style={{ display: "flex", gap: 24 }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <h1 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 26, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.5 }}>{loc.name}</h1>
                {loc.verified && <AVerifiedDot />}
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3, marginLeft: 4 }}>thodia.vn/l/{loc.id}</span>
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text2, marginBottom: 10 }}>
                {loc.type} {brand && <>· <span style={{ color: A_TOKENS.accent, fontWeight: 500 }}>{brand.name}</span></>}
              </div>
              <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
                {loc.badges.includes("business-verified") && <ABadge kind="kyc"><ACheck size={10}/> Business verified</ABadge>}
                {loc.badges.includes("google-trusted") && <ABadge kind="verified">Google trusted</ABadge>}
                {loc.badges.includes("michelin-bib") && <ABadge kind="top">Michelin Bib Gourmand</ABadge>}
                {loc.badges.includes("kyc") && <ABadge kind="kyc">KYC merchant</ABadge>}
              </div>
              <div style={{ display: "flex", gap: 18, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, lineHeight: 1.6 }}>
                <span>📍 {loc.address}</span>
              </div>
              <div style={{ display: "flex", gap: 18, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, lineHeight: 1.6, marginTop: 4 }}>
                <span>📞 {loc.phone}</span>
                <span>🌐 {loc.website}</span>
                <span>✉️ {loc.email}</span>
              </div>
            </div>
            <div style={{ width: 220, display: "flex", flexDirection: "column", gap: 8, flexShrink: 0 }}>
              <button style={{ width: "100%", height: 40, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Liên hệ ngay</button>
              <button style={{ width: "100%", height: 40, background: A_TOKENS.surface, color: A_TOKENS.text, border: `1px solid ${A_TOKENS.borderStrong}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Đặt lịch hẹn</button>
              <button style={{ width: "100%", height: 36, background: "transparent", color: A_TOKENS.text2, border: "none", fontFamily: A_TOKENS.font, fontSize: 12, cursor: "pointer" }}>Chỉ đường · Lưu · Chia sẻ</button>
            </div>
          </div>

          {/* KPI strip */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 0, marginTop: 22, padding: "16px 0 0", borderTop: `1px solid ${A_TOKENS.border}` }}>
            <AKpi label="Đánh giá" value={fmtRating(loc.rating)} sub={`${fmtNum(loc.reviewCount)} reviews`} icon={<AStars value={5} size={11}/>} />
            <AKpi label="Agents thường trực" value={String(loc.agents)} sub="đang hoạt động" />
            <AKpi label="Năm tại địa chỉ" value={loc.yearsAtLocation + " năm"} sub="từ 2020" />
            <AKpi label="Ảnh" value={fmtNum(loc.photos)} sub="đã verify" />
            <AKpi label="Trạng thái" value={loc.openNow ? "Mở" : "Đóng"} sub="đến 18:00" highlight={loc.openNow} />
            <AKpi label="Schema" value="100%" sub="Local SEO ready" last />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ padding: "20px 28px 0" }}>
        <div style={{ display: "flex", gap: 0, borderBottom: `1px solid ${A_TOKENS.border}` }}>
          {[
            ["overview", "Tổng quan"],
            ...(brand?.industry === "F&B" ? [["menu", `Menu · Đặt bàn`]] : []),
            ["products", `Sản phẩm (${locProducts.length})`],
            ["reviews", `Đánh giá (${REVIEWS.length})`],
            ["qa", `Hỏi & đáp (${locQuestions.length})`],
            ["posts", `Updates (${locPosts.length})`],
            ["agents", `Agents (${locAgents.length})`],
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
          {tab === "overview" && <ALocOverviewTab loc={loc} brand={brand} agents={locAgents} />}
          {tab === "menu" && <AIndustryMenuTab locationId={loc.id} />}
          {tab === "products" && (
            <ACard title={`${locProducts.length} sản phẩm tại địa điểm này`}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
                {locProducts.map(p => <AProductMiniCard key={p.id} product={p} />)}
                {!locProducts.length && <div style={{ gridColumn: "1/-1", padding: 24, textAlign: "center", color: A_TOKENS.text3, fontFamily: A_TOKENS.font, fontSize: 13 }}>Chưa có sản phẩm gắn với địa điểm.</div>}
              </div>
            </ACard>
          )}
          {tab === "reviews" && <ALocReviewsTab loc={loc} />}
          {tab === "qa" && <ALocQATab questions={locQuestions} />}
          {tab === "posts" && <ALocPostsTab posts={locPosts} />}
          {tab === "agents" && <ALocAgentsTab agents={locAgents} onSelectAgent={onSelectAgent} />}
          {tab === "schema" && <ALocationSchema loc={loc} brand={brand} />}
        </div>
        <ALocSidebar loc={loc} brand={brand} />
      </div>
    </div>
  );
}

function AProductMiniCard({ product }) {
  const brand = BRANDS[product.brand];
  return (
    <div style={{ display: "flex", gap: 10, padding: 10, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, cursor: "pointer" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = A_TOKENS.borderStrong; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = A_TOKENS.border; }}>
      <div style={{ width: 56, height: 56, borderRadius: 4, background: brand ? brand.cover : "linear-gradient(135deg, #d6d3d1, #a8a29e)", flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, lineHeight: 1.3, marginBottom: 4, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{product.name}</div>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text, fontWeight: 600, marginBottom: 4 }}>{product.price}</div>
        <div style={{ display: "flex", gap: 6, fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3 }}>
          <span>{product.type}</span>·<span>{product.leads} leads</span>
        </div>
      </div>
    </div>
  );
}

function ALocOverviewTab({ loc, brand, agents }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <ACard title="Vị trí & chỉ đường">
        <ALocationMap height={220} coords={loc.coords} />
        <div style={{ marginTop: 12, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2 }}>{loc.address}</div>
      </ACard>
      <ACard title="Giờ làm việc">
        <AHoursBlock hours={loc.hours} openNow={loc.openNow} />
      </ACard>
      <ACard title="Danh mục dịch vụ">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {loc.categories.map(c => (
            <span key={c} style={{ fontFamily: A_TOKENS.font, fontSize: 13, padding: "5px 11px", background: A_TOKENS.accentSoft, color: A_TOKENS.accent, borderRadius: 4, fontWeight: 500 }}>{c}</span>
          ))}
        </div>
      </ACard>
      <ACard title="Thuộc tính & tiện ích">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
          {loc.attributes.map(a => (
            <div key={a} style={{ display: "flex", gap: 8, alignItems: "center", fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text }}>
              <span style={{ color: A_TOKENS.green }}><ACheck size={13}/></span>{a}
            </div>
          ))}
        </div>
      </ACard>
      <ACard title="Dịch vụ cung cấp">
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {loc.services.map(s => (
            <div key={s} style={{ display: "flex", justifyContent: "space-between", padding: "8px 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text }}>
              <span>{s}</span>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3 }}>Có sẵn</span>
            </div>
          ))}
        </div>
      </ACard>
    </div>
  );
}

function ALocReviewsTab({ loc }) {
  const dist = [5, 4, 3, 2, 1].map(s => ({ s, n: Math.round(loc.reviewCount * [0.68, 0.21, 0.07, 0.03, 0.01][5 - s]) }));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <ACard title="Tổng quan đánh giá">
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <div style={{ textAlign: "center", paddingRight: 24, borderRight: `1px solid ${A_TOKENS.border}` }}>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 44, fontWeight: 700, color: A_TOKENS.text, lineHeight: 1, letterSpacing: -1 }}>{fmtRating(loc.rating)}</div>
            <AStars value={loc.rating} size={16}/>
            <div style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3, marginTop: 4 }}>{fmtNum(loc.reviewCount)} đánh giá</div>
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
            {dist.map(({ s, n }) => (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text2, width: 16 }}>{s}★</span>
                <div style={{ flex: 1, height: 6, background: "#F5F5F4", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ width: `${(n / loc.reviewCount) * 100}%`, height: "100%", background: s >= 4 ? A_TOKENS.green : s === 3 ? A_TOKENS.amber : A_TOKENS.rose }} />
                </div>
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3, width: 36, textAlign: "right" }}>{fmtNum(n)}</span>
              </div>
            ))}
          </div>
        </div>
      </ACard>
      {REVIEWS.slice(0, 4).map(r => (
        <div key={r.id} style={{ padding: 16, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8 }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 16, background: "#E7E5E4", color: A_TOKENS.text2, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>{r.authorAvatar}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600 }}>{r.author}</span>
                {r.verified && <ABadge kind="verified">Đã xác minh ăn tại đây</ABadge>}
              </div>
              <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 2 }}>
                <AStars value={r.rating} size={11}/>
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3 }}>{r.date}</span>
              </div>
            </div>
          </div>
          <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, lineHeight: 1.55 }}>{r.content}</p>
        </div>
      ))}
    </div>
  );
}

function ALocQATab({ questions }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <ACard title="Đặt câu hỏi cho doanh nghiệp">
        <textarea placeholder="Vd: Có chỗ đậu xe ô tô không? Có giảm giá cho khách doanh nghiệp?" style={{ width: "100%", boxSizing: "border-box", minHeight: 64, padding: 12, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none", resize: "vertical" }} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, alignItems: "center" }}>
          <span style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>Câu hỏi sẽ public · phản hồi trung bình trong 4h</span>
          <button style={{ padding: "6px 14px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>Gửi câu hỏi</button>
        </div>
      </ACard>
      {questions.map(q => <AQACard key={q.id} q={q} />)}
      {!questions.length && <div style={{ padding: 24, textAlign: "center", color: A_TOKENS.text3, fontFamily: A_TOKENS.font, fontSize: 13 }}>Chưa có câu hỏi cho địa điểm này.</div>}
    </div>
  );
}

function AQACard({ q }) {
  return (
    <div style={{ padding: 14, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8 }}>
      <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
        <div style={{ width: 30, height: 30, borderRadius: 15, background: "#E7E5E4", color: A_TOKENS.text2, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600 }}>{q.authorAvatar}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{q.author}</span>
            <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3 }}>{q.askedAt}</span>
          </div>
          <p style={{ margin: "4px 0 0", fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, lineHeight: 1.55 }}>{q.question}</p>
        </div>
      </div>
      {q.answers.map(a => (
        <div key={a.id} style={{ marginLeft: 40, marginTop: 8, padding: 12, background: a.isBusiness ? A_TOKENS.accentSoft : "#FAFAF9", border: `1px solid ${a.isBusiness ? "#BFDBFE" : A_TOKENS.border}`, borderRadius: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
            <div style={{ width: 22, height: 22, borderRadius: 11, background: a.isBusiness ? A_TOKENS.accent : "#A8A29E", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontSize: 10, fontWeight: 600 }}>{a.authorAvatar}</div>
            <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text }}>{a.author}</span>
            {a.isBusiness && <ABadge kind="kyc">Trả lời chính thức</ABadge>}
            <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, marginLeft: "auto" }}>{a.repliedAt}</span>
          </div>
          <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, lineHeight: 1.55 }}>{a.content}</p>
        </div>
      ))}
      {!q.answers.length && (
        <div style={{ marginLeft: 40, marginTop: 8, padding: "10px 12px", background: "#FEF3C7", border: "1px solid #FDE68A", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 12, color: "#92400E" }}>
          Đang chờ doanh nghiệp trả lời · {q.pendingFlag && <span style={{ color: A_TOKENS.amber, fontWeight: 600 }}>Quá hạn 48h</span>}
        </div>
      )}
      <div style={{ display: "flex", gap: 14, marginTop: 10, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>
        <button style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: "inherit", fontSize: "inherit", cursor: "pointer", padding: 0 }}>👍 Hữu ích ({q.helpful})</button>
        <button style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: "inherit", fontSize: "inherit", cursor: "pointer", padding: 0 }}>Báo cáo</button>
      </div>
    </div>
  );
}

function ALocPostsTab({ posts }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {posts.map(p => <APostCard key={p.id} post={p} />)}
      {!posts.length && <div style={{ padding: 24, textAlign: "center", color: A_TOKENS.text3, fontFamily: A_TOKENS.font, fontSize: 13 }}>Chưa có bài đăng.</div>}
    </div>
  );
}

function APostCard({ post }) {
  const typeMeta = { offer: { label: "ƯU ĐÃI", kind: "top" }, update: { label: "CẬP NHẬT", kind: "kyc" }, event: { label: "SỰ KIỆN", kind: "license" }, menu: { label: "MENU", kind: "top" } }[post.type] || { label: post.type.toUpperCase(), kind: "neutral" };
  return (
    <div style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, overflow: "hidden", cursor: "pointer", transition: "border-color .15s, box-shadow .15s" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = A_TOKENS.borderStrong; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,.04)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = A_TOKENS.border; e.currentTarget.style.boxShadow = "none"; }}>
      <div style={{ height: 120, background: post.cover, position: "relative" }}>
        <div style={{ position: "absolute", top: 10, left: 10 }}><ABadge kind={typeMeta.kind}>{typeMeta.label}</ABadge></div>
        {post.validUntil && <div style={{ position: "absolute", bottom: 10, right: 10, padding: "3px 8px", background: "rgba(0,0,0,0.5)", color: "#fff", fontFamily: A_TOKENS.mono, fontSize: 10, borderRadius: 3 }}>Đến {post.validUntil}</div>}
      </div>
      <div style={{ padding: 14 }}>
        <h3 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 15, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.2 }}>{post.title}</h3>
        <p style={{ margin: "6px 0 10px", fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, lineHeight: 1.55 }}>{post.body}</p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button style={{ padding: "6px 12px", background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>{post.cta} →</button>
          <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>{post.publishedAt} · {fmtNum(post.views)} views · {post.clicks} clicks</span>
        </div>
      </div>
    </div>
  );
}

function ALocAgentsTab({ agents, onSelectAgent }) {
  return (
    <ACard title={`${agents.length} agents thường trực`}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {agents.map(a => (
          <div key={a.id} onClick={() => onSelectAgent?.(a.id)} style={{ display: "flex", gap: 14, padding: 12, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, cursor: "pointer" }}>
            <div style={{ width: 44, height: 44, borderRadius: 6, background: a.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 15 }}>{a.avatar}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <span style={{ fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 13, color: A_TOKENS.text }}>{a.name}</span>
                {a.verified && <AVerifiedDot />}
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginTop: 2 }}>{a.title}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ display: "flex", gap: 4, alignItems: "center", justifyContent: "flex-end" }}><AStars value={a.rating} size={11}/><span style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>{fmtRating(a.rating)}</span></div>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>{a.reviewCount} reviews</div>
            </div>
          </div>
        ))}
      </div>
    </ACard>
  );
}

function ALocSidebar({ loc, brand }) {
  return (
    <div style={{ position: "sticky", top: 16, display: "flex", flexDirection: "column", gap: 14 }}>
      <ACard title="Đặt lịch nhanh">
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <select style={{ width: "100%", boxSizing: "border-box", height: 36, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, background: A_TOKENS.surface }}>
            <option>Hôm nay · 16:00</option>
            <option>Hôm nay · 17:30</option>
            <option>Ngày mai · 09:00</option>
            <option>Ngày mai · 14:00</option>
            <option>T7 · 10:00</option>
          </select>
          <input placeholder="Số điện thoại của bạn" style={{ width: "100%", boxSizing: "border-box", height: 36, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none" }} />
          <button style={{ width: "100%", height: 36, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Đặt lịch</button>
        </div>
      </ACard>
      {brand && (
        <ACard title="Thuộc thương hiệu">
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: 6, background: brand.cover }} />
            <div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600 }}>{brand.name}</div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>{brand.tagline}</div>
            </div>
          </div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.55 }}>{brand.locations} chi nhánh · {brand.agents} agents · từ {brand.founded}</div>
        </ACard>
      )}
      <ACard title="Tin cậy & xác minh">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            ["Business KYC", "Verified " + (brand?.founded || "2018")],
            ["Google trusted partner", "Confirmed"],
            ["Tax ID", "0312***982"],
            ["Last NAP sync", "4 giờ trước"],
            ["Schema health", "100%"],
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

// ─── Mobile · Location profile ────────────────────────────────────
function AMLocationScreen({ locId, onBack, onSelectAgent }) {
  const loc = LOCATIONS.find(l => l.id === locId) || LOCATIONS[0];
  const brand = BRANDS[loc.brand];
  const [tab, setTab] = React.useState("overview");
  const locProducts = PRODUCTS_EXT.filter(p => p.locationId === loc.id);
  const locQuestions = QUESTIONS.filter(q => q.entityType === "location" && q.entityId === loc.id);
  const locPosts = POSTS.filter(p => p.entityType === "location" && p.entityId === loc.id);
  const locAgents = AGENTS.filter(a => a.brand === loc.brand).slice(0, loc.agents);

  return (
    <>
      <AMTopBar onBack={onBack} title="Địa điểm" right={[<button key="s" style={{ width: 36, height: 36, border: "none", background: "transparent", color: A_TOKENS.text2, fontSize: 16, cursor: "pointer" }}>↗</button>]} />
      <div className="scroll-y" style={{ flex: 1, overflowY: "auto", background: A_TOKENS.bg }}>
        {/* Photo */}
        <div style={{ height: 180, background: loc.primaryPhotoBg, position: "relative" }}>
          <div style={{ position: "absolute", top: 12, right: 12, padding: "3px 8px", background: "rgba(0,0,0,0.55)", color: "#fff", fontFamily: A_TOKENS.mono, fontSize: 10, borderRadius: 3 }}>{loc.photos} ảnh</div>
        </div>
        {/* Header info */}
        <div style={{ padding: 14, background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}` }}>
          <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 6 }}>
            <h1 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3, flex: 1 }}>{loc.name.split("·").slice(-1)[0].trim()}</h1>
            {loc.verified && <AVerifiedDot />}
          </div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginBottom: 4 }}>{loc.type}</div>
          {brand && <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.accent, fontWeight: 500 }}>{brand.name}</div>}
          <div style={{ display: "flex", gap: 5, marginTop: 8, flexWrap: "wrap" }}>
            {loc.badges.includes("google-trusted") && <ABadge kind="verified">Google trusted</ABadge>}
            {loc.badges.includes("business-verified") && <ABadge kind="kyc">Business verified</ABadge>}
            {loc.badges.includes("michelin-bib") && <ABadge kind="top">Michelin Bib</ABadge>}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 10, fontFamily: A_TOKENS.font, fontSize: 12 }}>
            <AStars value={loc.rating} size={11}/>
            <span style={{ fontWeight: 700, color: A_TOKENS.text }}>{fmtRating(loc.rating)}</span>
            <span style={{ color: A_TOKENS.text3 }}>({fmtNum(loc.reviewCount)} reviews)</span>
            <span style={{ marginLeft: "auto", color: loc.openNow ? A_TOKENS.green : A_TOKENS.rose, fontWeight: 600 }}>● {loc.openNow ? "Đang mở" : "Đóng"}</span>
          </div>
          {/* Address */}
          <div style={{ marginTop: 12, padding: 10, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, display: "flex", gap: 8 }}>
            <span style={{ fontSize: 14 }}>📍</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, lineHeight: 1.45 }}>{loc.address}</div>
              <button style={{ marginTop: 4, padding: 0, border: "none", background: "transparent", color: A_TOKENS.accent, fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, cursor: "pointer" }}>Chỉ đường ↗</button>
            </div>
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
            <button style={{ flex: 1, height: 38, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600 }}>Gọi điện</button>
            <button style={{ flex: 1, height: 38, background: A_TOKENS.surface, color: A_TOKENS.text, border: `1px solid ${A_TOKENS.borderStrong}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500 }}>Đặt lịch</button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", padding: "0 4px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}`, overflowX: "auto", position: "sticky", top: 0, zIndex: 5 }} className="scroll-y">
          {[
            ["overview", "Tổng quan"],
            ["products", `SP ${locProducts.length}`],
            ["reviews", "Đánh giá"],
            ["qa", `Q&A ${locQuestions.length}`],
            ["posts", `Updates`],
            ["agents", `Agents`],
            ["schema", "SEO"],
          ].map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} style={{
              flexShrink: 0, border: "none", background: "transparent", padding: "10px 12px",
              fontFamily: A_TOKENS.font, fontWeight: tab === k ? 600 : 500, fontSize: 12,
              color: tab === k ? A_TOKENS.text : A_TOKENS.text2, cursor: "pointer",
              borderBottom: `2px solid ${tab === k ? A_TOKENS.text : "transparent"}`, marginBottom: -1, whiteSpace: "nowrap",
            }}>{l}</button>
          ))}
        </div>

        <div style={{ padding: 10 }}>
          {tab === "overview" && (
            <>
              <AMSection title="Vị trí"><ALocationMap height={140} coords={loc.coords} /></AMSection>
              <AMSection title="Giờ làm việc"><AHoursBlock hours={loc.hours} openNow={loc.openNow} /></AMSection>
              <AMSection title="Danh mục">
                <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                  {loc.categories.map(c => <span key={c} style={{ padding: "4px 9px", background: A_TOKENS.accentSoft, color: A_TOKENS.accent, fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, borderRadius: 4 }}>{c}</span>)}
                </div>
              </AMSection>
              <AMSection title="Tiện ích">
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                  {loc.attributes.map(a => (
                    <div key={a} style={{ display: "flex", gap: 6, alignItems: "center", fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text }}>
                      <span style={{ color: A_TOKENS.green }}><ACheck size={11}/></span>{a}
                    </div>
                  ))}
                </div>
              </AMSection>
            </>
          )}
          {tab === "products" && locProducts.map(p => <AMProductCard key={p.id} product={p} />)}
          {tab === "reviews" && REVIEWS.slice(0, 4).map(r => (
            <div key={r.id} style={{ padding: 12, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, marginBottom: 8 }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
                <AStars value={r.rating} size={11}/>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>{r.author}</span>
              </div>
              <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.5 }}>{r.content}</p>
            </div>
          ))}
          {tab === "qa" && locQuestions.map(q => <AQACard key={q.id} q={q} />)}
          {tab === "posts" && locPosts.map(p => <APostCard key={p.id} post={p} />)}
          {tab === "agents" && locAgents.map(a => <AMAgentCard key={a.id} agent={a} onClick={() => onSelectAgent?.(a.id)} />)}
          {tab === "schema" && (
            <AMSection title="Schema.org">
              {[
                ["@type", "LocalBusiness"],
                ["@id", `thodia.vn/l/${loc.id}`],
                ["name", loc.name],
                ["geo", loc.coords],
                ["telephone", loc.phone],
                ["aggregateRating", `${fmtRating(loc.rating)} (${fmtNum(loc.reviewCount)})`],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "grid", gridTemplateColumns: "90px 1fr", padding: "6px 0", borderBottom: `1px solid ${A_TOKENS.border}`, fontFamily: A_TOKENS.mono, fontSize: 10 }}>
                  <span style={{ color: A_TOKENS.accent }}>{k}</span>
                  <span style={{ color: A_TOKENS.text, overflow: "hidden", textOverflow: "ellipsis" }}>{v}</span>
                </div>
              ))}
            </AMSection>
          )}
        </div>
      </div>
    </>
  );
}

Object.assign(window, { ALocationScreen, ALocationMap, AHoursBlock, AQACard, APostCard, AMLocationScreen });
