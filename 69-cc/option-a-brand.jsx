// Option A — Brand hub (desktop + mobile).
// A brand's public landing on Thodia. Aggregates all agents, locations, products,
// reviews, schema for the brand entity.

// ─── Desktop · Brand hub ──────────────────────────────────────────
function ABrandScreen({ brandId, onBack, onSelectAgent, onSelectLocation, onSelectProject }) {
  const brand = PLATFORM_BRANDS[brandId] || BRANDS[brandId] || BRANDS.nhatot;
  const isPlatform = brand.ownership === "platform";
  const isBDS = brand.industry === "Bất động sản";
  const isBH = brand.industry === "Bảo hiểm";
  const isTC = brand.industry === "Tài chính";
  const [tab, setTab] = React.useState("overview");
  const brandAgents = AGENTS.filter(a => a.brand === brand.id);
  const brandLocations = LOCATIONS.filter(l => l.brand === brand.id);
  const brandProducts = PRODUCTS_EXT.filter(p => p.brand === brand.id);
  const brandProjects = PROJECTS.filter(p => p.brandId === brand.id);

  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", background: A_TOKENS.bg }}>
      {/* Breadcrumb */}
      <div style={{ padding: "14px 28px", borderBottom: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>
        <button onClick={onBack} style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: "inherit", fontSize: "inherit", cursor: "pointer", padding: 0 }}>Tra cứu</button>
        <span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span>
        <span>Thương hiệu</span>
        <span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span>
        <span style={{ color: A_TOKENS.text }}>{brand.name}</span>
      </div>

      {/* Hero */}
      <div style={{ padding: "24px 28px 0" }}>
        <div style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 10, overflow: "hidden" }}>
          <div style={{ height: 140, background: brand.cover, position: "relative" }}>
            <div style={{ position: "absolute", top: 14, right: 14, display: "flex", gap: 6 }}>
              <ABadge kind={isPlatform ? "license" : "kyc"}>{isPlatform ? "PLATFORM BRAND" : "Verified merchant"}</ABadge>
              <ABadge kind="verified">Crawl 4h ago</ABadge>
            </div>
            <div style={{ position: "absolute", bottom: -28, left: 24, width: 80, height: 80, borderRadius: 14, background: brand.cover, border: `4px solid ${A_TOKENS.surface}`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: A_TOKENS.font, fontWeight: 800, fontSize: 32, letterSpacing: -1 }}>{brand.name.charAt(0)}</div>
          </div>
          <div style={{ padding: "40px 24px 22px", display: "flex", gap: 24 }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <h1 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 26, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.5 }}>{brand.name}</h1>
                <AVerifiedDot />
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3, marginLeft: 4 }}>thodia.vn/b/{brand.id}</span>
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 15, color: A_TOKENS.text2, marginBottom: 8 }}>{brand.tagline}</div>
              <div style={{ display: "flex", gap: 14, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>
                <span>Ngành: <span style={{ color: A_TOKENS.text, fontWeight: 500 }}>{brand.industry}</span></span>
                <span>·</span>
                <span>Thành lập <span style={{ color: A_TOKENS.text, fontFamily: A_TOKENS.mono }}>{brand.founded}</span></span>
                <span>·</span>
                <span>HQ <span style={{ color: A_TOKENS.text }}>TP. Hồ Chí Minh</span></span>
              </div>
            </div>
            <div style={{ width: 200, display: "flex", flexDirection: "column", gap: 8 }}>
              <button style={{ width: "100%", height: 40, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Liên hệ thương hiệu</button>
              <button style={{ width: "100%", height: 40, background: A_TOKENS.surface, color: A_TOKENS.text, border: `1px solid ${A_TOKENS.borderStrong}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Theo dõi brand</button>
              <button style={{ width: "100%", height: 32, background: "transparent", color: A_TOKENS.text2, border: "none", fontFamily: A_TOKENS.font, fontSize: 12, cursor: "pointer" }}>Chia sẻ · Báo cáo</button>
            </div>
          </div>

          {/* Platform vs merchant explainer */}
          {isPlatform && (
            <div style={{ margin: "0 24px 16px", padding: 14, background: "#F5F3FF", border: "1px solid #DDD6FE", borderRadius: 6, display: "flex", gap: 12 }}>
              <span style={{ fontSize: 18 }}>🏷</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: "#5B21B6", marginBottom: 4 }}>Platform brand · Thodia maintain</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: "#5B21B6", lineHeight: 1.55 }}>
                  <strong>{brand.mappedMerchants} merchant</strong> đang phân phối sản phẩm/dự án của {brand.name}. Brand profile, schema, lịch sử do Thodia ops team quản lý — mọi merchant mapping đều thấy dữ liệu thống nhất.
                </div>
              </div>
            </div>
          )}

          {/* KPI strip */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 0, padding: "16px 24px", borderTop: `1px solid ${A_TOKENS.border}` }}>
            <AKpi label="Đánh giá" value={fmtRating(brand.rating)} sub={`${fmtNum(brand.reviews)} reviews`} icon={<AStars value={5} size={11}/>} />
            <AKpi label="Agents" value={String(brand.agents)} sub="đã KYC" />
            <AKpi label="Chi nhánh" value={String(brand.locations)} sub={`${brandLocations.filter(l => l.openNow).length} đang mở`} />
            <AKpi label="Sản phẩm" value={fmtNum(brand.products)} sub="đang bán" />
            <AKpi label="Năm hoạt động" value={String(2026 - brand.founded)} sub={`từ ${brand.founded}`} />
            <AKpi label="Schema health" value="100%" sub="Local SEO" highlight last />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ padding: "20px 28px 0" }}>
        <div style={{ display: "flex", gap: 0, borderBottom: `1px solid ${A_TOKENS.border}` }}>
          {[
            ["overview", "Tổng quan"],
            ...(isBDS && brandProjects.length ? [["projects", `Dự án (${brandProjects.length})`]] : []),
            ...(isBH ? [["plans", "Gói sản phẩm"]] : []),
            ...(isTC ? [["portfolio", "Quỹ & Hiệu suất"]] : []),
            ["agents", `Agents (${brandAgents.length})`],
            ["locations", `Chi nhánh (${brandLocations.length})`],
            ["products", `Sản phẩm (${brandProducts.length})`],
            ["reviews", `Đánh giá (${fmtNum(brand.reviews)})`],
            ["schema", "Local SEO"],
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
          {tab === "overview" && <ABrandOverview brand={brand} agents={brandAgents} locations={brandLocations} onSelectAgent={onSelectAgent} onSelectLocation={onSelectLocation} />}
          {tab === "projects" && <AIndustryProjectsTab brandId={brand.id} onSelectProject={onSelectProject} />}
          {tab === "plans" && <AIndustryPlansTab brandId={brand.id} />}
          {tab === "portfolio" && <AIndustryPortfolioTab brandId={brand.id} />}
          {tab === "agents" && (
            <ACard title={`${brandAgents.length} agents thuộc thương hiệu`}>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {brandAgents.map(a => <AAgentRow key={a.id} agent={a} onClick={() => onSelectAgent?.(a.id)} />)}
                {!brandAgents.length && <div style={{ padding: 24, textAlign: "center", color: A_TOKENS.text3, fontFamily: A_TOKENS.font, fontSize: 13 }}>Chưa có agent KYC.</div>}
              </div>
            </ACard>
          )}
          {tab === "locations" && (
            <ACard title={`${brandLocations.length} chi nhánh`}>
              <ALocationsResults query="" brandFilter={[brand.id]} onSelectLocation={onSelectLocation} />
            </ACard>
          )}
          {tab === "products" && (
            <ACard title={`${brandProducts.length} sản phẩm`}>
              <AProductsResults query="" brandFilter={[brand.id]} />
            </ACard>
          )}
          {tab === "reviews" && <ABrandReviewsTab brand={brand} />}
          {tab === "schema" && <ABrandSchema brand={brand} />}
        </div>
        <ABrandSidebar brand={brand} agents={brandAgents} locations={brandLocations} />
      </div>
    </div>
  );
}

function ABrandOverview({ brand, agents, locations, onSelectAgent, onSelectLocation }) {
  const topAgents = agents.slice().sort((a, b) => b.rating - a.rating).slice(0, 3);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <ACard title="Giới thiệu">
        <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text, lineHeight: 1.65 }}>
          {brand.name} là một trong những thương hiệu hàng đầu ngành <strong>{brand.industry}</strong> tại Việt Nam, hoạt động từ năm {brand.founded}.
          Hiện sở hữu mạng lưới <strong>{brand.locations} chi nhánh</strong> trên toàn quốc với <strong>{brand.agents} agents</strong> đã được KYC và cấp phép hành nghề chính thức.
          {" "}
          Hệ thống dữ liệu công khai 100% theo chuẩn Local SEO của Google.
        </p>
      </ACard>
      <ACard title="Top agents tiêu biểu">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {topAgents.map(a => (
            <div key={a.id} onClick={() => onSelectAgent?.(a.id)} style={{ padding: 14, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, cursor: "pointer" }}>
              <div style={{ width: 44, height: 44, borderRadius: 8, background: a.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 16, marginBottom: 10 }}>{a.avatar}</div>
              <div style={{ display: "flex", gap: 5, alignItems: "center", marginBottom: 2 }}>
                <span style={{ fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 13, color: A_TOKENS.text }}>{a.name}</span>
                {a.verified && <AVerifiedDot />}
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginBottom: 8 }}>{a.title}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: A_TOKENS.font, fontSize: 11 }}>
                <span style={{ display: "inline-flex", gap: 3, alignItems: "center" }}><AStars value={a.rating} size={10}/><span style={{ fontWeight: 600 }}>{fmtRating(a.rating)}</span></span>
                <span style={{ color: A_TOKENS.text3, fontFamily: A_TOKENS.mono }}>{a.reviewCount}</span>
              </div>
            </div>
          ))}
        </div>
      </ACard>
      <ACard title={`${locations.length} chi nhánh trên cả nước`}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {locations.map(l => (
            <div key={l.id} onClick={() => onSelectLocation?.(l.id)} style={{ display: "flex", gap: 12, padding: 10, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, cursor: "pointer" }}>
              <div style={{ width: 48, height: 48, borderRadius: 6, background: l.primaryPhotoBg, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{l.name.split("·").slice(-1)[0].trim()}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2 }}>{l.address}</div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ display: "flex", gap: 4, alignItems: "center", justifyContent: "flex-end" }}><AStars value={l.rating} size={10}/><span style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>{fmtRating(l.rating)}</span></div>
                <div style={{ marginTop: 4 }}><ABadge kind={l.openNow ? "verified" : "neutral"}>{l.openNow ? "● Mở" : "○ Đóng"}</ABadge></div>
              </div>
            </div>
          ))}
        </div>
      </ACard>
      <ACard title="Hoạt động truyền thông">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
          {[
            ["Đối tác báo chí", "12", "Vietnamnet · VnExpress · CafeF"],
            ["Awards 2023-2025", "6", "Top BĐS · Most Trusted"],
            ["Followers tổng", "284K", "FB + LinkedIn + Zalo"],
            ["Quỹ thiện nguyện", "₫1.8B", "Đã đóng góp 2024"],
          ].map(([k, v, sub]) => (
            <div key={k} style={{ padding: 12, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6 }}>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, letterSpacing: 0.6, textTransform: "uppercase" }}>{k}</div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3, marginTop: 4 }}>{v}</div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2, lineHeight: 1.4 }}>{sub}</div>
            </div>
          ))}
        </div>
      </ACard>
    </div>
  );
}

function ABrandReviewsTab({ brand }) {
  const dist = [5, 4, 3, 2, 1].map(s => ({ s, n: Math.round(brand.reviews * [0.72, 0.18, 0.06, 0.03, 0.01][5 - s]) }));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <ACard title="Tổng quan đánh giá brand">
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <div style={{ textAlign: "center", paddingRight: 24, borderRight: `1px solid ${A_TOKENS.border}` }}>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 44, fontWeight: 700, color: A_TOKENS.text, lineHeight: 1, letterSpacing: -1 }}>{fmtRating(brand.rating)}</div>
            <AStars value={brand.rating} size={16}/>
            <div style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3, marginTop: 4 }}>{fmtNum(brand.reviews)} đánh giá tổng hợp</div>
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
            {dist.map(({ s, n }) => (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text2, width: 16 }}>{s}★</span>
                <div style={{ flex: 1, height: 6, background: "#F5F5F4", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ width: `${(n / brand.reviews) * 100}%`, height: "100%", background: s >= 4 ? A_TOKENS.green : s === 3 ? A_TOKENS.amber : A_TOKENS.rose }} />
                </div>
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3, width: 40, textAlign: "right" }}>{fmtNum(n)}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 14, padding: 12, background: A_TOKENS.accentSoft, border: "1px solid #BFDBFE", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.accent, lineHeight: 1.55 }}>
          📊 Đây là <strong>aggregateRating</strong> tổng hợp từ {brand.agents} agents · {brand.locations} chi nhánh. Mỗi review được gán cho 1 entity cụ thể bên dưới.
        </div>
      </ACard>
      {REVIEWS.slice(0, 3).map(r => (
        <div key={r.id} style={{ padding: 16, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8 }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 16, background: "#E7E5E4", color: A_TOKENS.text2, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>{r.authorAvatar}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600 }}>{r.author}</span>
                {r.verified && <ABadge kind="verified">Đã xác minh giao dịch</ABadge>}
              </div>
              <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 2 }}>
                <AStars value={r.rating} size={11}/>
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3 }}>{r.date}</span>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.accent }}>· về agent Minh Anh</span>
              </div>
            </div>
          </div>
          <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, lineHeight: 1.55 }}>{r.content}</p>
        </div>
      ))}
    </div>
  );
}

function ABrandSchema({ brand }) {
  const rows = [
    ["@type", "Organization · Corporation"],
    ["@id", `https://thodia.vn/b/${brand.id}`],
    ["legalName", brand.name],
    ["alternateName", brand.name.split(" ")[0]],
    ["foundingDate", String(brand.founded)],
    ["foundingLocation", "Thành phố Hồ Chí Minh, Việt Nam"],
    ["address.@type", "PostalAddress"],
    ["address.streetAddress", "Tầng 12, Toà Nhà ABC"],
    ["address.addressLocality", "Quận 1, TP. Hồ Chí Minh"],
    ["address.addressCountry", "VN"],
    ["taxID", "0312***982"],
    ["url", `https://${brand.id}.vn`],
    ["telephone", "+84 28 3xxx xxxx"],
    ["industry", brand.industry],
    ["numberOfEmployees", String(brand.agents)],
    ["areaServed[]", "Việt Nam · 12 thành phố"],
    ["hasOfferCatalog", `${brand.products} sản phẩm trong catalog`],
    ["subOrganization[]", `${brand.locations} LocalBusiness (chi nhánh)`],
    ["employee[]", `${brand.agents} Person (sales agents)`],
    ["aggregateRating.ratingValue", fmtRating(brand.rating)],
    ["aggregateRating.reviewCount", String(brand.reviews)],
    ["sameAs[]", `facebook.com/${brand.id}, linkedin.com/company/${brand.id}`],
  ];
  return (
    <ACard title="Schema.org Organization · markup tự sinh">
      <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginBottom: 12 }}>
        Brand entity được markup theo schema Organization + tổng hợp aggregateRating từ tất cả entities con.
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
        <ABadge kind="verified"><ACheck size={10}/> Organization JSON-LD valid</ABadge>
        <ABadge kind="verified">Knowledge Graph eligible</ABadge>
        <ABadge kind="kyc">Tax ID verified · MST 0312***982</ABadge>
      </div>
    </ACard>
  );
}

function ABrandSidebar({ brand, agents, locations }) {
  return (
    <div style={{ position: "sticky", top: 16, display: "flex", flexDirection: "column", gap: 14 }}>
      <ACard title="Liên hệ trụ sở">
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            ["Hotline", "1900 1234", true],
            ["Website", brand.id + ".vn", true],
            ["Email", `hello@${brand.id}.vn`, true],
            ["HQ", "Q.1, TP.HCM", false],
            ["Thuế", "0312***982", false],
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
      <ACard title="Mạng lưới">
        <div style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: A_TOKENS.font, fontSize: 12 }}>
          {[["TP.HCM", Math.round(locations.length * 0.5)], ["Hà Nội", Math.round(locations.length * 0.3)], ["Đà Nẵng", Math.round(locations.length * 0.1)], ["Tỉnh khác", Math.max(1, Math.round(locations.length * 0.1))]].map(([c, n]) => (
            <div key={c} style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: A_TOKENS.text2 }}>{c}</span>
              <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text, fontWeight: 500 }}>{n} chi nhánh</span>
            </div>
          ))}
        </div>
      </ACard>
      <ACard title="Mạng xã hội">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            ["Facebook", "184K", "FB"],
            ["LinkedIn", "42K", "LI"],
            ["Zalo OA", "68K", "ZA"],
            ["YouTube", "12K", "YT"],
          ].map(([k, n, i]) => (
            <a key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, textDecoration: "none", cursor: "pointer" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 22, height: 22, borderRadius: 4, background: A_TOKENS.text, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.mono, fontSize: 9, fontWeight: 600 }}>{i}</span>
                {k}
              </span>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3 }}>{n} ↗</span>
            </a>
          ))}
        </div>
      </ACard>
    </div>
  );
}

// ─── Mobile · Brand hub ───────────────────────────────────────────
function AMBrandScreen({ brandId, onBack, onSelectAgent, onSelectLocation }) {
  const brand = BRANDS[brandId] || BRANDS.nhatot;
  const [tab, setTab] = React.useState("overview");
  const brandAgents = AGENTS.filter(a => a.brand === brand.id);
  const brandLocations = LOCATIONS.filter(l => l.brand === brand.id);
  const brandProducts = PRODUCTS_EXT.filter(p => p.brand === brand.id);

  return (
    <>
      <AMTopBar onBack={onBack} title="Thương hiệu" />
      <div className="scroll-y" style={{ flex: 1, overflowY: "auto", background: A_TOKENS.bg }}>
        {/* Cover */}
        <div style={{ height: 120, background: brand.cover, position: "relative" }}>
          <div style={{ position: "absolute", bottom: -28, left: 14, width: 64, height: 64, borderRadius: 12, background: brand.cover, border: `4px solid ${A_TOKENS.surface}`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: A_TOKENS.font, fontWeight: 800, fontSize: 26 }}>{brand.name.charAt(0)}</div>
          <div style={{ position: "absolute", top: 10, right: 10 }}><ABadge kind="kyc">✓ Verified</ABadge></div>
        </div>
        <div style={{ padding: "36px 14px 14px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}` }}>
          <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4 }}>
            <h1 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3 }}>{brand.name}</h1>
            <AVerifiedDot />
          </div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>{brand.tagline}</div>
          <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, marginTop: 6 }}>{brand.industry} · từ {brand.founded}</div>
          {/* KPI strip */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, marginTop: 14, paddingTop: 12, borderTop: `1px solid ${A_TOKENS.border}` }}>
            {[
              [fmtRating(brand.rating), "★ Đánh giá"],
              [String(brand.agents), "Agents"],
              [String(brand.locations), "Chi nhánh"],
              [fmtNum(brand.products), "Sản phẩm"],
            ].map(([v, l], i) => (
              <div key={i} style={{ textAlign: "center", borderRight: i < 3 ? `1px solid ${A_TOKENS.border}` : "none" }}>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 15, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3 }}>{v}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
            <button style={{ flex: 1, height: 38, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600 }}>Liên hệ</button>
            <button style={{ flex: 1, height: 38, background: A_TOKENS.surface, color: A_TOKENS.text, border: `1px solid ${A_TOKENS.borderStrong}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500 }}>Theo dõi</button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", padding: "0 4px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}`, overflowX: "auto" }} className="scroll-y">
          {[
            ["overview", "Tổng quan"],
            ["agents", `Agents ${brandAgents.length}`],
            ["locations", `Chi nhánh ${brandLocations.length}`],
            ["products", `SP ${brandProducts.length}`],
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
              <AMSection title="Giới thiệu">
                <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, lineHeight: 1.6 }}>
                  Một trong những thương hiệu hàng đầu ngành <strong>{brand.industry}</strong> tại Việt Nam, hoạt động từ {brand.founded}. Mạng lưới {brand.locations} chi nhánh · {brand.agents} agents KYC.
                </p>
              </AMSection>
              <AMSection title="Top agents">
                {brandAgents.slice(0, 3).map(a => <AMAgentCard key={a.id} agent={a} onClick={() => onSelectAgent?.(a.id)} />)}
              </AMSection>
              <AMSection title="Chi nhánh tiêu biểu">
                {brandLocations.slice(0, 3).map(l => <AMLocationCard key={l.id} loc={l} />)}
              </AMSection>
            </>
          )}
          {tab === "agents" && brandAgents.map(a => <AMAgentCard key={a.id} agent={a} onClick={() => onSelectAgent?.(a.id)} />)}
          {tab === "locations" && brandLocations.map(l => <AMLocationCard key={l.id} loc={l} />)}
          {tab === "products" && brandProducts.map(p => <AMProductCard key={p.id} product={p} />)}
          {tab === "schema" && (
            <AMSection title="Schema.org Organization">
              {[
                ["@type", "Organization"],
                ["@id", `thodia.vn/b/${brand.id}`],
                ["legalName", brand.name],
                ["foundingDate", String(brand.founded)],
                ["taxID", "0312***982"],
                ["aggregateRating", `${fmtRating(brand.rating)} (${fmtNum(brand.reviews)})`],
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

Object.assign(window, { ABrandScreen, AMBrandScreen });
