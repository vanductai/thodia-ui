// Option A — Product detail (desktop + mobile).
// Schema.org Product · Offer · gắn agent, brand, location

// ─── Desktop · Product detail ─────────────────────────────────────
function AProductScreen({ productId, onBack, onSelectAgent, onSelectLocation, onSelectBrand, onOpenCart }) {
  const product = PRODUCTS_EXT.find(p => p.id === productId) || PRODUCTS_EXT[0];
  const brand = BRANDS[product.brand];
  const agent = AGENTS.find(a => a.id === product.agentId);
  const location = LOCATIONS.find(l => l.id === product.locationId);
  const [tab, setTab] = React.useState("overview");
  const [qty, setQty] = React.useState(1);
  const [variant, setVariant] = React.useState(null);
  const { addItem } = useCart();
  const physical = isPhysicalCategory(product.category);

  // Variant options per F&B sub-type. Empty array → no variant picker.
  const variants = React.useMemo(() => {
    if (!physical) return [];
    if (product.category === "F&B") {
      if (/combo|bàn/i.test(product.type)) return ["Bàn 2 người", "Bàn 4 người", "Bàn 6 người"];
      if (/tiệc/i.test(product.type)) return ["10 bàn", "20 bàn", "30 bàn"];
      if (/B2B|catering/i.test(product.type)) return ["30 suất", "50 suất", "100 suất"];
    }
    return [];
  }, [physical, product]);

  React.useEffect(() => {
    setVariant(variants[0] || null);
    setQty(1);
  }, [product.id, variants]);

  React.useEffect(() => { setTab("overview"); }, [product.id]);

  const handleAdd = () => {
    addItem(product, qty, variant);
  };
  const handleBuyNow = () => {
    addItem(product, qty, variant);
    onOpenCart?.();
  };

  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", background: A_TOKENS.bg }}>
      {/* Breadcrumb */}
      <div style={{ padding: "14px 28px", borderBottom: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>
        <button onClick={onBack} style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: "inherit", fontSize: "inherit", cursor: "pointer", padding: 0 }}>Tra cứu</button>
        <span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span>
        <span>Sản phẩm</span>
        <span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span>
        <span>{product.category}</span>
        {brand && <><span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span><span>{brand.name}</span></>}
        <span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span>
        <span style={{ color: A_TOKENS.text }}>{product.name}</span>
      </div>

      <div style={{ padding: "24px 28px 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 20 }}>
          {/* Gallery */}
          <div>
            <div style={{ aspectRatio: "16/10", background: brand ? brand.cover : "linear-gradient(135deg, #d6d3d1, #a8a29e)", borderRadius: 10, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 14, left: 14, display: "flex", gap: 6 }}>
                <ABadge kind={product.status === "Hot" || product.status === "Bestseller" ? "top" : product.status === "Mới" ? "kyc" : "verified"}>{product.status}</ABadge>
                <ABadge kind="kyc">{product.type}</ABadge>
              </div>
              <div style={{ position: "absolute", bottom: 14, right: 14, padding: "5px 11px", background: "rgba(0,0,0,0.5)", color: "#fff", fontFamily: A_TOKENS.mono, fontSize: 11, borderRadius: 3 }}>1 / 12 ảnh</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6, marginTop: 8 }}>
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} style={{ aspectRatio: "1", background: `linear-gradient(${i * 60}deg, ${A_TOKENS.borderStrong}, #FAFAF9)`, borderRadius: 5, cursor: "pointer" }} />
              ))}
            </div>
          </div>

          {/* Right column — info & CTA */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 10, padding: 20 }}>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>{product.id.toUpperCase()} · {product.category.toUpperCase()}</div>
              <h1 style={{ margin: "0 0 10px", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4, lineHeight: 1.25 }}>{product.name}</h1>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 14 }}>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 32, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.8 }}>{product.price}</span>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>{product.type}</span>
              </div>
              {/* Quick specs */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, padding: "12px 0", borderTop: `1px solid ${A_TOKENS.border}`, borderBottom: `1px solid ${A_TOKENS.border}`, marginBottom: 14 }}>
                {[
                  ["Loại", product.type],
                  ["Diện tích", product.area || "—"],
                  ["Khu vực", product.location],
                ].map(([k, v], i) => (
                  <div key={k} style={{ borderRight: i < 2 ? `1px solid ${A_TOKENS.border}` : "none", paddingLeft: i === 0 ? 0 : 12 }}>
                    <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.6, textTransform: "uppercase" }}>{k}</div>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, fontWeight: 600, marginTop: 2 }}>{v}</div>
                  </div>
                ))}
              </div>
              {physical ? (
                <>
                  {variants.length > 0 && (
                    <div style={{ marginBottom: 12 }}>
                      <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.6, textTransform: "uppercase", marginBottom: 6 }}>Phân loại</div>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {variants.map(v => (
                          <button key={v} onClick={() => setVariant(v)} style={{
                            padding: "7px 12px", border: `1px solid ${variant === v ? A_TOKENS.text : A_TOKENS.border}`,
                            background: variant === v ? A_TOKENS.text : A_TOKENS.surface,
                            color: variant === v ? "#fff" : A_TOKENS.text,
                            fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500,
                            borderRadius: 5, cursor: "pointer",
                          }}>{v}</button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
                    <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.6, textTransform: "uppercase", width: 80 }}>Số lượng</div>
                    <div style={{ display: "flex", alignItems: "center", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, overflow: "hidden" }}>
                      <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: 34, height: 34, border: "none", background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 16, color: A_TOKENS.text2, cursor: "pointer" }}>−</button>
                      <div style={{ minWidth: 40, textAlign: "center", fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, color: A_TOKENS.text }}>{qty}</div>
                      <button onClick={() => setQty(q => q + 1)} style={{ width: 34, height: 34, border: "none", background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 16, color: A_TOKENS.text2, cursor: "pointer" }}>+</button>
                    </div>
                    <div style={{ marginLeft: "auto", fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2 }}>
                      Tạm tính: <strong style={{ color: A_TOKENS.text, fontWeight: 700 }}>{fmtVND(parsePriceVND(product.price) * qty)}</strong>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                    <button onClick={handleAdd} style={{ flex: 1, height: 42, background: A_TOKENS.surface, color: A_TOKENS.text, border: `1px solid ${A_TOKENS.text}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>🛒 Thêm vào giỏ</button>
                    <button onClick={handleBuyNow} style={{ flex: 1, height: 42, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Mua ngay →</button>
                  </div>
                  <button style={{ width: "100%", height: 36, background: "transparent", color: A_TOKENS.text2, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, cursor: "pointer" }}>💬 Chat với agent trước khi đặt</button>
                </>
              ) : (
                <>
                  <button style={{ width: "100%", height: 42, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, cursor: "pointer", marginBottom: 8 }}>Đặt hẹn xem · qua agent</button>
                  <button style={{ width: "100%", height: 38, background: A_TOKENS.surface, color: A_TOKENS.text, border: `1px solid ${A_TOKENS.borderStrong}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Gửi yêu cầu báo giá chi tiết</button>
                </>
              )}
              <div style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 10, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>
                <span>👁 {fmtNum(product.views)} views</span>·<span>📨 {product.leads} leads</span>·<span>🔖 1.2K saves</span>
              </div>
            </div>

            {/* Agent quick card */}
            {agent && (
              <div style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 10, padding: 16 }}>
                <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.6, marginBottom: 10 }}>AGENT PHỤ TRÁCH</div>
                <div onClick={() => onSelectAgent?.(agent.id)} style={{ display: "flex", gap: 12, alignItems: "center", cursor: "pointer", marginBottom: 12 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 8, background: agent.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 17 }}>{agent.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
                      <span style={{ fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 13, color: A_TOKENS.text }}>{agent.name}</span>
                      {agent.verified && <AVerifiedDot />}
                    </div>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginTop: 1 }}>{agent.title}</div>
                    <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 2, fontFamily: A_TOKENS.font, fontSize: 11 }}>
                      <AStars value={agent.rating} size={10}/>
                      <span style={{ fontWeight: 600, color: A_TOKENS.text }}>{fmtRating(agent.rating)}</span>
                      <span style={{ color: A_TOKENS.text3 }}>({agent.reviewCount})</span>
                      <span style={{ color: A_TOKENS.green, fontWeight: 600, marginLeft: "auto" }}>· {agent.responseTime}</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <button style={{ flex: 1, height: 32, background: "#FAFAF9", color: A_TOKENS.text, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, cursor: "pointer" }}>📞 Gọi</button>
                  <button style={{ flex: 1, height: 32, background: "#FAFAF9", color: A_TOKENS.text, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, cursor: "pointer" }}>💬 Chat</button>
                  <button style={{ flex: 1, height: 32, background: "#FAFAF9", color: A_TOKENS.text, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, cursor: "pointer" }}>💼 Hồ sơ</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ padding: "24px 28px 0" }}>
        <div style={{ display: "flex", gap: 0, borderBottom: `1px solid ${A_TOKENS.border}` }}>
          {[
            ["overview", "Mô tả & đặc điểm"],
            ["context", "Brand & địa điểm"],
            ["similar", "Sản phẩm tương tự"],
            ["schema", "Schema · Product/Offer"],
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

      <div style={{ padding: "20px 28px 28px" }}>
        {tab === "overview" && <AProductOverview product={product} />}
        {tab === "context" && <AProductContext product={product} brand={brand} location={location} onSelectBrand={onSelectBrand} onSelectLocation={onSelectLocation} />}
        {tab === "similar" && <AProductSimilar product={product} />}
        {tab === "schema" && <AProductSchema product={product} brand={brand} agent={agent} />}
      </div>
    </div>
  );
}

function AProductOverview({ product }) {
  const sampleSpecs = [
    ["Tình trạng", product.status, "kyc"],
    ["Loại", product.type, "neutral"],
    ["Diện tích", product.area || "—", "neutral"],
    ["Khu vực", product.location, "neutral"],
    ["Hướng", "Đông Nam", "neutral"],
    ["Số phòng ngủ", "2", "neutral"],
    ["Số WC", "2", "neutral"],
    ["Pháp lý", "Sổ hồng riêng", "verified"],
    ["Bàn giao", "Hoàn thiện cao cấp", "verified"],
    ["Sở hữu", "Lâu dài", "verified"],
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20, alignItems: "start" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <ACard title="Mô tả">
          <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text, lineHeight: 1.7 }}>
            <strong>{product.name}</strong> nằm tại {product.location}, đây là sản phẩm thuộc phân khúc {product.type.toLowerCase()} với diện tích {product.area || "—"}.
            Vị trí thuận lợi gần các tiện ích tiêu biểu của khu vực. Sản phẩm phù hợp với khách hàng đang tìm kiếm cơ hội đầu tư hoặc an cư.
          </p>
          <p style={{ margin: "12px 0 0", fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text, lineHeight: 1.7 }}>
            Đã được agent xác minh pháp lý đầy đủ trước khi niêm yết. Báo giá chi tiết và tư vấn pháp lý miễn phí khi liên hệ trực tiếp agent phụ trách.
          </p>
        </ACard>
        <ACard title="Đặc điểm chi tiết">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 0, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, overflow: "hidden" }}>
            {sampleSpecs.map(([k, v, kind], i) => (
              <div key={k} style={{ display: "flex", padding: "10px 12px", borderBottom: i < sampleSpecs.length - 2 ? `1px solid ${A_TOKENS.border}` : "none", borderRight: i % 2 === 0 ? `1px solid ${A_TOKENS.border}` : "none", background: i % 4 === 0 || i % 4 === 3 ? "#FAFAF9" : A_TOKENS.surface }}>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, width: 110 }}>{k}</span>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </div>
        </ACard>
        <ACard title="Tiện ích lân cận">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
            {[
              ["🏫", "Trường quốc tế", "ISHCMC · BIS · 1.2km"],
              ["🏥", "Bệnh viện", "FV Hospital · 800m"],
              ["🛒", "Trung tâm TM", "Vincom · 500m"],
              ["🚇", "Metro", "Tuyến 1 · 3 phút đi bộ"],
              ["🍽️", "F&B", "Vincom · The Crescent"],
              ["🌳", "Công viên", "Park · 400m"],
            ].map(([icon, k, v]) => (
              <div key={k} style={{ display: "flex", gap: 10, padding: 10, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6 }}>
                <span style={{ fontSize: 22 }}>{icon}</span>
                <div>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text }}>{k}</div>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2 }}>{v}</div>
                </div>
              </div>
            ))}
          </div>
        </ACard>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <ACard title="Form liên hệ nhanh">
          <input placeholder="Họ tên" style={{ width: "100%", boxSizing: "border-box", height: 36, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none", marginBottom: 8 }} />
          <input placeholder="Số điện thoại" style={{ width: "100%", boxSizing: "border-box", height: 36, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none", marginBottom: 8 }} />
          <textarea placeholder="Lời nhắn cho agent" defaultValue="Tôi quan tâm đến sản phẩm này, vui lòng liên hệ tư vấn." style={{ width: "100%", boxSizing: "border-box", minHeight: 64, padding: 10, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none", resize: "vertical", marginBottom: 8 }} />
          <button style={{ width: "100%", height: 38, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Gửi yêu cầu</button>
          <div style={{ marginTop: 8, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, textAlign: "center" }}>Thodia sẽ chuyển lead tới agent · {product.leads} người đã liên hệ</div>
        </ACard>
        <ACard title="Trust signal">
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              "Sản phẩm đã verify pháp lý bởi agent",
              "Agent KYC + license hành nghề",
              "Brand verified merchant",
              "Giá niêm yết công khai, không phụ phí ẩn",
              "Hỗ trợ pháp lý miễn phí qua Thodia",
            ].map(t => (
              <div key={t} style={{ display: "flex", gap: 8, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text }}>
                <span style={{ color: A_TOKENS.green, flexShrink: 0 }}><ACheck size={14}/></span>
                {t}
              </div>
            ))}
          </div>
        </ACard>
      </div>
    </div>
  );
}

function AProductContext({ product, brand, location, onSelectBrand, onSelectLocation }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {brand && (
        <ACard title="Thuộc thương hiệu">
          <div onClick={() => onSelectBrand?.(brand.id)} style={{ display: "flex", gap: 14, alignItems: "center", padding: 14, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, cursor: "pointer" }}>
            <div style={{ width: 60, height: 60, borderRadius: 8, background: brand.cover, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4 }}>
                <span style={{ fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 16, color: A_TOKENS.text }}>{brand.name}</span>
                <AVerifiedDot />
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>{brand.tagline}</div>
              <div style={{ display: "flex", gap: 14, marginTop: 6, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>
                <span>{brand.agents} agents</span>·<span>{brand.locations} chi nhánh</span>·<span>★ {fmtRating(brand.rating)}</span>·<span>từ {brand.founded}</span>
              </div>
            </div>
            <button style={{ padding: "6px 12px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, borderRadius: 5, cursor: "pointer" }}>Xem brand hub →</button>
          </div>
        </ACard>
      )}
      {!brand && (
        <ACard title="Sản phẩm chính chủ (không thuộc brand)">
          <div style={{ padding: 12, background: "#FEF3C7", border: "1px solid #FDE68A", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, color: "#92400E", lineHeight: 1.55 }}>
            Sản phẩm này không thuộc thương hiệu nào — agent niêm yết trực tiếp. Vẫn đảm bảo agent đã KYC và pháp lý đầy đủ qua Thodia.
          </div>
        </ACard>
      )}
      {location && (
        <ACard title="Tại địa điểm">
          <div onClick={() => onSelectLocation?.(location.id)} style={{ display: "flex", gap: 14, padding: 14, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, cursor: "pointer" }}>
            <div style={{ width: 80, height: 64, borderRadius: 6, background: location.primaryPhotoBg, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 14, color: A_TOKENS.text }}>{location.name}</div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginTop: 4 }}>📍 {location.address}</div>
              <div style={{ display: "flex", gap: 10, marginTop: 6, fontFamily: A_TOKENS.font, fontSize: 11 }}>
                <span style={{ display: "inline-flex", gap: 3, alignItems: "center" }}><AStars value={location.rating} size={10}/><span style={{ fontWeight: 600 }}>{fmtRating(location.rating)}</span></span>
                <span style={{ color: A_TOKENS.text3 }}>· {location.agents} agents thường trực</span>
              </div>
            </div>
          </div>
        </ACard>
      )}
    </div>
  );
}

function AProductSimilar({ product }) {
  const similar = PRODUCTS_EXT.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);
  return (
    <ACard title={`${similar.length} sản phẩm tương tự`}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
        {similar.map(p => {
          const b = BRANDS[p.brand];
          return (
            <div key={p.id} style={{ display: "flex", gap: 12, padding: 12, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, cursor: "pointer" }}>
              <div style={{ width: 80, height: 80, borderRadius: 5, background: b ? b.cover : "linear-gradient(135deg, #d6d3d1, #a8a29e)", flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, lineHeight: 1.35, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{p.name}</div>
                <div style={{ fontFamily: A_TOKENS.mono, fontSize: 14, color: A_TOKENS.text, fontWeight: 700, marginTop: 6 }}>{p.price}</div>
                <div style={{ display: "flex", gap: 8, marginTop: 6, fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3 }}>
                  <span>{p.type}</span>·<span>{p.area}</span>·<span>{p.location}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </ACard>
  );
}

function AProductSchema({ product, brand, agent }) {
  const rows = [
    ["@type", "Product · Offer"],
    ["@id", `https://thodia.vn/p/${product.id}`],
    ["name", product.name],
    ["category", product.category],
    ["brand.@type", "Brand"],
    ["brand.name", brand ? brand.name : "— (chính chủ)"],
    ["offers.@type", "Offer"],
    ["offers.price", product.price],
    ["offers.priceCurrency", "VND"],
    ["offers.availability", `https://schema.org/InStock`],
    ["offers.seller.@type", "Person"],
    ["offers.seller.name", agent ? agent.name : "—"],
    ["offers.seller.@id", agent ? `https://thodia.vn/a/${agent.id}` : "—"],
    ["areaServed", product.location],
    ["additionalProperty[area]", product.area || "—"],
    ["additionalProperty[type]", product.type],
    ["aggregateRating.ratingValue", agent ? fmtRating(agent.rating) : "—"],
    ["aggregateRating.reviewCount", agent ? String(agent.reviewCount) : "0"],
    ["url", `https://thodia.vn/p/${product.id}`],
    ["image[]", "12 ảnh được verify"],
  ];
  return (
    <ACard title="Schema.org Product · Offer markup">
      <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginBottom: 12 }}>
        Mỗi sản phẩm trên Thodia có 2 schema chính: <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.accent }}>Product</span> (thông tin sản phẩm) và <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.accent }}>Offer</span> (giá · seller · availability). Eligibility cho rich snippet trên Google Search.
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
        <ABadge kind="verified"><ACheck size={10}/> Product schema valid</ABadge>
        <ABadge kind="verified"><ACheck size={10}/> Offer markup valid</ABadge>
        <ABadge kind="kyc">Eligible · Product rich snippet</ABadge>
      </div>
    </ACard>
  );
}

// ─── Mobile · Product detail ──────────────────────────────────────
function AMProductScreen({ productId, onBack, onSelectAgent, onOpenCart }) {
  const product = PRODUCTS_EXT.find(p => p.id === productId) || PRODUCTS_EXT[0];
  const brand = BRANDS[product.brand];
  const agent = AGENTS.find(a => a.id === product.agentId);
  const [tab, setTab] = React.useState("overview");
  const [qty, setQty] = React.useState(1);
  const { addItem } = useCart();
  const physical = isPhysicalCategory(product.category);

  return (
    <>
      <AMTopBar onBack={onBack} title="Sản phẩm" right={[
        <button key="save" style={{ width: 36, height: 36, border: "none", background: "transparent", color: A_TOKENS.text2, fontSize: 14, cursor: "pointer" }}>🔖</button>,
        <button key="share" style={{ width: 36, height: 36, border: "none", background: "transparent", color: A_TOKENS.text2, fontSize: 14, cursor: "pointer" }}>↗</button>,
      ]} />
      <div className="scroll-y" style={{ flex: 1, overflowY: "auto", background: A_TOKENS.bg, paddingBottom: 100 }}>
        {/* Hero gallery */}
        <div style={{ height: 220, background: brand ? brand.cover : "linear-gradient(135deg, #d6d3d1, #a8a29e)", position: "relative" }}>
          <div style={{ position: "absolute", top: 12, left: 12, display: "flex", gap: 5 }}>
            <ABadge kind={product.status === "Hot" || product.status === "Bestseller" ? "top" : "verified"}>{product.status}</ABadge>
          </div>
          <div style={{ position: "absolute", bottom: 12, right: 12, padding: "3px 8px", background: "rgba(0,0,0,0.55)", color: "#fff", fontFamily: A_TOKENS.mono, fontSize: 10, borderRadius: 3 }}>1 / 12 ảnh</div>
        </div>

        {/* Title + price */}
        <div style={{ padding: 14, background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}` }}>
          <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 4 }}>{product.id.toUpperCase()} · {product.category.toUpperCase()}</div>
          <h1 style={{ margin: "0 0 8px", fontFamily: A_TOKENS.font, fontSize: 16, fontWeight: 700, color: A_TOKENS.text, lineHeight: 1.3 }}>{product.name}</h1>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 10 }}>
            <span style={{ fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.5 }}>{product.price}</span>
            <span style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>{product.type}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, padding: "10px 0", borderTop: `1px solid ${A_TOKENS.border}`, borderBottom: `1px solid ${A_TOKENS.border}` }}>
            {[["Loại", product.type], ["DT", product.area || "—"], ["KV", product.location]].map(([k, v], i) => (
              <div key={k} style={{ textAlign: "center", borderRight: i < 2 ? `1px solid ${A_TOKENS.border}` : "none" }}>
                <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.text3, letterSpacing: 0.5 }}>{k}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, fontWeight: 600, marginTop: 2 }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 8, fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3 }}>
            <span>👁 {fmtNum(product.views)}</span>·<span>📨 {product.leads} leads</span>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", padding: "0 4px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}` }}>
          {[["overview", "Mô tả"], ["context", "Brand & nơi"], ["schema", "Schema"]].map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} style={{
              flex: 1, border: "none", background: "transparent", padding: "10px 4px",
              fontFamily: A_TOKENS.font, fontWeight: tab === k ? 600 : 500, fontSize: 12,
              color: tab === k ? A_TOKENS.text : A_TOKENS.text2, cursor: "pointer",
              borderBottom: `2px solid ${tab === k ? A_TOKENS.text : "transparent"}`, marginBottom: -1,
            }}>{l}</button>
          ))}
        </div>

        <div style={{ padding: 10 }}>
          {tab === "overview" && (
            <>
              <AMSection title="Mô tả">
                <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, lineHeight: 1.65 }}>
                  <strong>{product.name}</strong> nằm tại {product.location}. Sản phẩm thuộc phân khúc {product.type.toLowerCase()}, vị trí thuận lợi. Đã được agent verify pháp lý đầy đủ.
                </p>
              </AMSection>
              <AMSection title="Đặc điểm">
                {[["Hướng", "Đông Nam"], ["Pháp lý", "Sổ hồng riêng"], ["Sở hữu", "Lâu dài"], ["Bàn giao", "Hoàn thiện cao cấp"]].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${A_TOKENS.border}`, fontFamily: A_TOKENS.font, fontSize: 12 }}>
                    <span style={{ color: A_TOKENS.text2 }}>{k}</span>
                    <span style={{ color: A_TOKENS.text, fontWeight: 500 }}>{v}</span>
                  </div>
                ))}
              </AMSection>
            </>
          )}
          {tab === "context" && (
            <>
              {brand && (
                <AMSection title="Thương hiệu">
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <div style={{ width: 44, height: 44, borderRadius: 6, background: brand.cover, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 13 }}>{brand.name}</div>
                      <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>{brand.tagline}</div>
                    </div>
                  </div>
                </AMSection>
              )}
              {agent && (
                <AMSection title="Agent phụ trách">
                  <AMAgentCard agent={agent} onClick={() => onSelectAgent?.(agent.id)} />
                </AMSection>
              )}
            </>
          )}
          {tab === "schema" && (
            <AMSection title="Schema.org Product · Offer">
              {[
                ["@type", "Product · Offer"],
                ["name", product.name],
                ["price", product.price],
                ["priceCurrency", "VND"],
                ["availability", "InStock"],
                ["brand", brand?.name || "—"],
                ["seller", agent?.name || "—"],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "grid", gridTemplateColumns: "90px 1fr", padding: "6px 0", borderBottom: `1px solid ${A_TOKENS.border}`, fontFamily: A_TOKENS.mono, fontSize: 10 }}>
                  <span style={{ color: A_TOKENS.accent }}>{k}</span>
                  <span style={{ color: A_TOKENS.text, overflow: "hidden", textOverflow: "ellipsis" }}>{v}</span>
                </div>
              ))}
            </AMSection>
          )}
        </div>

        {/* Sticky bottom CTA */}
        {physical ? (
          <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, padding: 10, background: A_TOKENS.surface, borderTop: `1px solid ${A_TOKENS.border}`, display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, overflow: "hidden", height: 40 }}>
              <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: 28, height: 40, border: "none", background: A_TOKENS.surface, fontSize: 14, color: A_TOKENS.text2 }}>−</button>
              <div style={{ minWidth: 24, textAlign: "center", fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 700, color: A_TOKENS.text }}>{qty}</div>
              <button onClick={() => setQty(q => q + 1)} style={{ width: 28, height: 40, border: "none", background: A_TOKENS.surface, fontSize: 14, color: A_TOKENS.text2 }}>+</button>
            </div>
            <button onClick={() => addItem(product, qty)} style={{ flex: 1, height: 40, background: A_TOKENS.surface, color: A_TOKENS.text, border: `1px solid ${A_TOKENS.text}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>🛒 Thêm</button>
            <button onClick={() => { addItem(product, qty); onOpenCart?.(); }} style={{ flex: 1.4, height: 40, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 700 }}>Mua ngay</button>
          </div>
        ) : (
          <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, padding: 10, background: A_TOKENS.surface, borderTop: `1px solid ${A_TOKENS.border}`, display: "flex", gap: 8 }}>
            <button style={{ flex: 1, height: 40, background: "#FAFAF9", color: A_TOKENS.text, border: `1px solid ${A_TOKENS.borderStrong}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>📞 Gọi agent</button>
            <button style={{ flex: 2, height: 40, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600 }}>Đặt hẹn xem · {product.price}</button>
          </div>
        )}
      </div>
    </>
  );
}

Object.assign(window, { AProductScreen, AMProductScreen });
