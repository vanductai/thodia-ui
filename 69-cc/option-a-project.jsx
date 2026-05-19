// Option A — Project entity (BĐS development) · desktop + mobile.
// Vinhomes Grand Park style: cross-merchant project where many agents
// from different brands can sell units. Belongs to platform brand
// (Vinhomes) or merchant brand (Empire City).

// ─── Desktop · Project hub ────────────────────────────────────────
function AProjectScreen({ projectId, onBack, onSelectAgent, onSelectBrand, onSelectProduct }) {
  const project = PROJECTS.find(p => p.id === projectId) || PROJECTS[0];
  const brand = PLATFORM_BRANDS[project.brandId] || BRANDS[project.brandId];
  const [tab, setTab] = React.useState("overview");
  const projectAgents = AGENTS.slice(0, project.keyMerchants?.length ? 4 : 0);
  const projectProducts = PRODUCTS_EXT.slice(0, 4); // mock — filter by project ideally

  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", background: A_TOKENS.bg }}>
      <div style={{ padding: "14px 28px", borderBottom: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>
        <button onClick={onBack} style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: "inherit", fontSize: "inherit", cursor: "pointer", padding: 0 }}>Tra cứu</button>
        <span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span>
        <span>Dự án BĐS</span>
        {brand && <><span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span><span>{brand.name}</span></>}
        <span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span>
        <span style={{ color: A_TOKENS.text }}>{project.name}</span>
      </div>

      {/* Hero */}
      <div style={{ padding: "24px 28px 0" }}>
        <div style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 10, overflow: "hidden" }}>
          <div style={{ height: 200, background: project.cover, position: "relative" }}>
            <div style={{ position: "absolute", top: 14, left: 14, display: "flex", gap: 6 }}>
              <ABadge kind="kyc"><ACheck size={10}/> Verified project</ABadge>
              <ABadge kind="license">{project.status}</ABadge>
              {brand?.ownership === "platform" && <ABadge kind="top">Platform brand · {brand.name}</ABadge>}
            </div>
            <div style={{ position: "absolute", bottom: 14, right: 14, padding: "4px 10px", background: "rgba(0,0,0,.55)", color: "#fff", fontFamily: A_TOKENS.mono, fontSize: 11, borderRadius: 4 }}>{project.photos} ảnh · drone & 360°</div>
            <div style={{ position: "absolute", bottom: 14, left: 14, padding: "6px 12px", background: "rgba(255,255,255,.95)", borderRadius: 5, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600 }}>TIẾN ĐỘ</span>
              <div style={{ width: 140, height: 6, background: "#F5F5F4", borderRadius: 3, overflow: "hidden" }}>
                <div style={{ width: `${project.progress}%`, height: "100%", background: A_TOKENS.green }} />
              </div>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text, fontWeight: 700 }}>{project.progress}%</span>
            </div>
          </div>
          <div style={{ padding: 24, display: "flex", gap: 24 }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <h1 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 28, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.6 }}>{project.name}</h1>
                {project.verified && <AVerifiedDot />}
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3, marginLeft: 4 }}>thodia.vn/dx/{project.id}</span>
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text2, marginBottom: 10 }}>
                {project.type} · Chủ đầu tư <button onClick={() => onSelectBrand?.(project.brandId)} style={{ border: "none", background: "transparent", color: A_TOKENS.accent, fontFamily: "inherit", fontSize: "inherit", cursor: "pointer", fontWeight: 500, padding: 0 }}>{project.developer}</button>
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, marginBottom: 6 }}>📍 {project.address}</div>
              <div style={{ display: "flex", gap: 14, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginTop: 8 }}>
                <span>Diện tích: <strong style={{ color: A_TOKENS.text }}>{project.landArea}</strong></span>
                <span>·</span>
                <span>Tổng số căn: <strong style={{ color: A_TOKENS.text, fontFamily: A_TOKENS.mono }}>{fmtNum(project.totalUnits)}</strong></span>
                <span>·</span>
                <span>Đã bán: <strong style={{ color: A_TOKENS.green, fontFamily: A_TOKENS.mono }}>{fmtNum(project.soldUnits)} ({Math.round(project.soldUnits / project.totalUnits * 100)}%)</strong></span>
                <span>·</span>
                <span>Bàn giao: <strong style={{ color: A_TOKENS.text }}>{project.handoverFrom} – {project.handoverTo}</strong></span>
              </div>
            </div>
            <div style={{ width: 220, display: "flex", flexDirection: "column", gap: 8, flexShrink: 0 }}>
              <button style={{ width: "100%", height: 40, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Đặt lịch tham quan</button>
              <button style={{ width: "100%", height: 40, background: A_TOKENS.surface, color: A_TOKENS.text, border: `1px solid ${A_TOKENS.borderStrong}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Nhận bảng giá</button>
              <button style={{ width: "100%", height: 32, background: "transparent", color: A_TOKENS.text2, border: "none", fontFamily: A_TOKENS.font, fontSize: 12, cursor: "pointer" }}>So sánh với dự án khác</button>
            </div>
          </div>

          {/* Cross-merchant notice */}
          <div style={{ margin: "0 24px 16px", padding: 14, background: A_TOKENS.accentSoft, border: "1px solid #BFDBFE", borderRadius: 6, display: "flex", gap: 12 }}>
            <span style={{ fontSize: 18 }}>💡</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.accent, marginBottom: 4 }}>Dự án cross-merchant</div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.accent, lineHeight: 1.55 }}>
                {project.name} được phân phối bởi <strong>{project.agents} agents từ {project.keyMerchants?.length || 1} merchant khác nhau</strong>. Khách có thể chọn agent tin tưởng nhất — giá niêm yết là 1, không có chênh lệch giữa các kênh.
              </div>
            </div>
          </div>

          {/* KPI strip */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 0, padding: "16px 24px", borderTop: `1px solid ${A_TOKENS.border}` }}>
            <AKpi label="Đánh giá" value={fmtRating(project.rating)} sub={`${fmtNum(project.reviews)} reviews`} icon={<AStars value={5} size={11}/>} />
            <AKpi label="Khoảng giá" value={(project.priceRange.min < 1000 ? project.priceRange.min + "tr" : (project.priceRange.min/1000).toFixed(1) + "B") + "+"} sub={`đến ₫${(project.priceRange.max/1000).toFixed(1)} tỷ`} />
            <AKpi label="Agents phụ trách" value={String(project.agents)} sub={`từ ${project.keyMerchants?.length || 1} merchants`} />
            <AKpi label="Số loại sản phẩm" value={String(project.productTypes.length)} sub="phân khu" />
            <AKpi label="Tiến độ" value={project.progress + "%"} sub={project.status} highlight={project.progress >= 70} />
            <AKpi label="Schema" value="Place + RES" sub="Local SEO ready" last />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ padding: "20px 28px 0" }}>
        <div style={{ display: "flex", gap: 0, borderBottom: `1px solid ${A_TOKENS.border}`, overflowX: "auto" }} className="scroll-y">
          {[
            ["overview", "Tổng quan"],
            ["units", `Sản phẩm · căn (${projectProducts.length})`],
            ["floorplans", "Mặt bằng & phân khu"],
            ["timeline", "Tiến độ xây dựng"],
            ["amenities", "Tiện ích nội khu"],
            ["agents", `Agents (${project.agents})`],
            ["financing", "Tài chính & ngân hàng"],
            ["schema", "Local SEO"],
          ].map(([k, lbl]) => (
            <button key={k} onClick={() => setTab(k)} style={{
              border: "none", background: "transparent", padding: "10px 16px",
              fontFamily: A_TOKENS.font, fontWeight: tab === k ? 600 : 500, fontSize: 13,
              color: tab === k ? A_TOKENS.text : A_TOKENS.text2, cursor: "pointer",
              borderBottom: `2px solid ${tab === k ? A_TOKENS.text : "transparent"}`,
              marginBottom: -1, flexShrink: 0, whiteSpace: "nowrap",
            }}>{lbl}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "20px 28px 28px" }}>
        {tab === "overview" && <AProjectOverview project={project} />}
        {tab === "units" && <AProjectUnits project={project} products={projectProducts} onSelectProduct={onSelectProduct} />}
        {tab === "floorplans" && <AProjectFloorplans project={project} />}
        {tab === "timeline" && <AProjectTimeline project={project} />}
        {tab === "amenities" && <AProjectAmenities project={project} />}
        {tab === "agents" && <AProjectAgents agents={projectAgents} onSelectAgent={onSelectAgent} project={project} />}
        {tab === "financing" && <AProjectFinancing project={project} />}
        {tab === "schema" && <AProjectSchema project={project} brand={brand} />}
      </div>
    </div>
  );
}

function AProjectOverview({ project }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20, alignItems: "start" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <ACard title="Mô tả dự án">
          <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text, lineHeight: 1.7 }}>
            <strong>{project.name}</strong> là {project.type.toLowerCase()} quy mô {project.landArea}, tọa lạc tại {project.cityArea}.
            Dự án có <strong>{fmtNum(project.totalUnits)} căn</strong> thuộc {project.productTypes.length} phân khu chính, dự kiến hoàn tất {project.handoverTo}.
          </p>
          <p style={{ margin: "12px 0 0", fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text, lineHeight: 1.7 }}>
            Chủ đầu tư <strong>{project.developer}</strong> được Thodia xác minh tư cách pháp lý và lịch sử dự án. Tất cả agent phụ trách dự án đều có KYC và license hành nghề.
          </p>
        </ACard>

        <ACard title="Phân khu dự án">
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {project.productTypes.map((t, i) => {
              const minPrice = Math.round(project.priceRange.min * (1 + i * 0.2));
              const sold = Math.round((project.soldUnits / project.totalUnits) * 100 - i * 5);
              return (
                <div key={t} style={{ display: "flex", gap: 14, alignItems: "center", padding: "12px 14px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 6, background: project.cover, opacity: 0.7 - i * 0.1, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{t}</div>
                    <div style={{ display: "flex", gap: 14, marginTop: 4, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>
                      <span>Từ <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text, fontWeight: 600 }}>{minPrice < 1000 ? minPrice + "tr" : (minPrice/1000).toFixed(1) + " tỷ"}</span></span>
                      <span>·</span>
                      <span>Đã bán <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.green, fontWeight: 600 }}>{Math.max(0, sold)}%</span></span>
                    </div>
                  </div>
                  <div style={{ width: 60, height: 4, background: "#F5F5F4", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ width: `${Math.max(0, sold)}%`, height: "100%", background: A_TOKENS.green }} />
                  </div>
                </div>
              );
            })}
          </div>
        </ACard>

        <ACard title="Vị trí & kết nối">
          <ALocationMap height={220} coords={project.coords} />
          <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text }}>
            {[
              ["🚇", "Metro Line 1", "Bến xe Suối Tiên · 2.4km"],
              ["🛫", "Sân bay TSN", "32km · 45 phút"],
              ["🏙", "Trung tâm Q.1", "18km · 35 phút cao tốc"],
              ["🛒", "Vincom Mega Mall", "Trong dự án · 5 phút"],
            ].map(([i, k, v]) => (
              <div key={k} style={{ display: "flex", gap: 8, padding: 10, background: "#FAFAF9", borderRadius: 5 }}>
                <span style={{ fontSize: 18 }}>{i}</span>
                <div><div style={{ fontWeight: 600 }}>{k}</div><div style={{ fontSize: 11, color: A_TOKENS.text2 }}>{v}</div></div>
              </div>
            ))}
          </div>
        </ACard>
      </div>

      <div style={{ position: "sticky", top: 16, display: "flex", flexDirection: "column", gap: 14 }}>
        <ACard title="Tìm căn phù hợp">
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginBottom: 10 }}>Filter nhanh các căn còn lại</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <select style={{ height: 34, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, background: A_TOKENS.surface }}>
              <option>Tất cả phân khu</option>
              {project.productTypes.map(t => <option key={t}>{t}</option>)}
            </select>
            <select style={{ height: 34, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, background: A_TOKENS.surface }}>
              <option>Ngân sách</option>
              <option>Dưới 3 tỷ</option>
              <option>3 – 5 tỷ</option>
              <option>5 – 10 tỷ</option>
              <option>Trên 10 tỷ</option>
            </select>
            <select style={{ height: 34, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, background: A_TOKENS.surface }}>
              <option>Diện tích</option>
              <option>1PN · 40–60m²</option>
              <option>2PN · 70–90m²</option>
              <option>3PN · 100–120m²</option>
              <option>Penthouse · 200m²+</option>
            </select>
            <button style={{ height: 36, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Xem 142 căn phù hợp →</button>
          </div>
        </ACard>
        <ACard title="Chủ đầu tư & uy tín">
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[["Năm hoạt động", "18 năm"], ["Dự án đã giao", "82"], ["Tỷ lệ đúng tiến độ", "94%"], ["Tài chính minh bạch", "S&P A-"]].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", fontFamily: A_TOKENS.font, fontSize: 12 }}>
                <span style={{ color: A_TOKENS.text2 }}>{k}</span>
                <span style={{ color: A_TOKENS.text, fontWeight: 600, fontFamily: A_TOKENS.mono }}>{v}</span>
              </div>
            ))}
          </div>
        </ACard>
      </div>
    </div>
  );
}

function AProjectUnits({ project, products, onSelectProduct }) {
  return (
    <ACard title={`${products.length}+ căn đang mở bán tại ${project.name}`}>
      <div style={{ display: "flex", gap: 6, marginBottom: 12, flexWrap: "wrap" }}>
        {project.productTypes.map(t => (
          <button key={t} style={{ padding: "4px 10px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text, borderRadius: 100, cursor: "pointer" }}>{t}</button>
        ))}
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${A_TOKENS.border}` }}>
            {["CĂN", "PHÂN KHU", "DIỆN TÍCH", "HƯỚNG", "GIÁ", "AGENT", ""].map(h => (
              <th key={h} style={{ textAlign: "left", padding: "8px 6px", fontFamily: A_TOKENS.mono, fontSize: 10, fontWeight: 600, color: A_TOKENS.text3, letterSpacing: 0.6 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map((p, i) => {
            const agent = AGENTS.find(a => a.id === p.agentId);
            return (
              <tr key={p.id} onClick={() => onSelectProduct?.(p.id)} style={{ borderBottom: `1px solid ${A_TOKENS.border}`, cursor: "pointer" }}>
                <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.accent, fontWeight: 600 }}>S{i + 2}-{String(i * 8 + 12).padStart(3, "0")}</td>
                <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>{project.productTypes[i % project.productTypes.length]}</td>
                <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text }}>{p.area}</td>
                <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text }}>{["Đông Nam", "Tây Bắc", "Đông", "Nam"][i % 4]}</td>
                <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 13, color: A_TOKENS.text, fontWeight: 700 }}>{p.price}</td>
                <td style={{ padding: "10px 6px" }}>
                  {agent && (
                    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                      <div style={{ width: 22, height: 22, borderRadius: 11, background: agent.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontSize: 9, fontWeight: 600 }}>{agent.avatar}</div>
                      <span style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>{agent.name.split(" ").slice(-1)[0]}</span>
                    </div>
                  )}
                </td>
                <td style={{ padding: "10px 6px" }}><button style={{ padding: "4px 10px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, borderRadius: 4, cursor: "pointer" }}>Liên hệ</button></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </ACard>
  );
}

function AProjectFloorplans({ project }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
      {project.productTypes.map((t, i) => (
        <ACard key={t} title={t}>
          <div style={{ aspectRatio: "4/3", background: "repeating-linear-gradient(45deg, #F0EFEC, #F0EFEC 8px, #FAFAF9 8px, #FAFAF9 16px)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
            <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3 }}>FLOORPLAN_{t.toUpperCase().replace(/\s/g, "_")}.PDF</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>
            <span>{["50 căn/tầng", "32 căn/tầng", "24 căn/tầng", "12 căn/tầng"][i] || "20 căn/tầng"}</span>
            <button style={{ border: "none", background: "transparent", color: A_TOKENS.accent, fontFamily: "inherit", fontSize: "inherit", fontWeight: 600, cursor: "pointer" }}>Tải PDF ↓</button>
          </div>
        </ACard>
      ))}
    </div>
  );
}

function AProjectTimeline({ project }) {
  const milestones = [
    { date: "Q4 2023", title: "Khởi công", status: "done" },
    { date: "Q2 2024", title: "Đào móng & xây ngầm", status: "done" },
    { date: "Q4 2024", title: "Cất nóc Tower 1, 2", status: "done" },
    { date: "Q3 2024", title: "Bàn giao Phase 1 (S1.01–S1.05)", status: "done" },
    { date: "Q2 2026", title: "Cất nóc Tower 3, 4", status: "current" },
    { date: "Q4 2026", title: "Hoàn thiện nội thất & cảnh quan", status: "future" },
    { date: "Q2 2027", title: "Bàn giao Phase 2 (S2.01–S2.06)", status: "future" },
    { date: "Q4 2027", title: "Bàn giao toàn dự án", status: "future" },
  ];
  return (
    <ACard title={`Roadmap dự án · ${project.progress}% hoàn thành`}>
      <div style={{ position: "relative", paddingLeft: 24 }}>
        <div style={{ position: "absolute", left: 7, top: 6, bottom: 6, width: 2, background: A_TOKENS.border }} />
        {milestones.map((m, i) => (
          <div key={i} style={{ position: "relative", marginBottom: 18, paddingLeft: 20 }}>
            <div style={{ position: "absolute", left: -23, top: 2, width: 16, height: 16, borderRadius: 8, background: m.status === "done" ? A_TOKENS.green : m.status === "current" ? A_TOKENS.amber : A_TOKENS.surface, border: m.status === "future" ? `2px solid ${A_TOKENS.border}` : "none", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
              {m.status === "done" && <ACheck size={9}/>}
              {m.status === "current" && <span style={{ width: 6, height: 6, borderRadius: 3, background: "#fff" }} />}
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.5, minWidth: 70 }}>{m.date}</span>
              <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, fontWeight: m.status === "current" ? 700 : 500 }}>{m.title}</span>
              {m.status === "current" && <ABadge kind="top">Đang thực hiện</ABadge>}
              {m.status === "done" && <ABadge kind="verified">Hoàn thành</ABadge>}
            </div>
          </div>
        ))}
      </div>
    </ACard>
  );
}

function AProjectAmenities({ project }) {
  return (
    <ACard title={`${project.amenities.length} tiện ích nội khu`}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
        {project.amenities.map((a, i) => {
          const icons = ["🌳", "🏊", "🏫", "🏥", "🛒", "⛳", "🚌", "🎢"];
          return (
            <div key={a} style={{ padding: 14, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, textAlign: "center" }}>
              <div style={{ fontSize: 26, marginBottom: 6 }}>{icons[i % icons.length]}</div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, fontWeight: 500, lineHeight: 1.4 }}>{a}</div>
            </div>
          );
        })}
      </div>
    </ACard>
  );
}

function AProjectAgents({ agents, project, onSelectAgent }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <ACard title={`${project.agents} agents đang phụ trách dự án`}>
        <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, marginBottom: 14, lineHeight: 1.55 }}>
          Dự án cross-merchant: agents thuộc <strong>{project.keyMerchants?.length || 1} merchant khác nhau</strong> đều có thể bán. Chọn agent bạn tin tưởng — giá niêm yết là duy nhất.
        </div>
        <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
          {(project.keyMerchants || ["nhatot"]).map(mid => {
            const m = BRANDS[mid];
            return m ? (
              <button key={mid} style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 11px", border: `1px solid ${m.color}40`, background: m.color + "10", color: m.color, fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, borderRadius: 100, cursor: "pointer" }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: m.color }} />
                {m.name}
              </button>
            ) : null;
          })}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
          {agents.map(a => (
            <div key={a.id} onClick={() => onSelectAgent?.(a.id)} style={{ display: "flex", gap: 12, padding: 12, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, cursor: "pointer" }}>
              <div style={{ width: 44, height: 44, borderRadius: 6, background: a.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 15 }}>{a.avatar}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
                  <span style={{ fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 13 }}>{a.name}</span>
                  {a.verified && <AVerifiedDot />}
                </div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2 }}>{BRANDS[a.brand]?.name}</div>
                <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 4, fontFamily: A_TOKENS.font, fontSize: 11 }}>
                  <AStars value={a.rating} size={10}/>
                  <span style={{ fontWeight: 600 }}>{fmtRating(a.rating)}</span>
                  <span style={{ color: A_TOKENS.text3 }}>({a.reviewCount})</span>
                </div>
              </div>
              <button style={{ alignSelf: "center", padding: "5px 10px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, borderRadius: 4, cursor: "pointer", flexShrink: 0 }}>Chat</button>
            </div>
          ))}
        </div>
      </ACard>
    </div>
  );
}

function AProjectFinancing({ project }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
      <ACard title="Chính sách thanh toán">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            ["Đặt cọc", "5%", "30 ngày sau ký HĐ đặt cọc"],
            ["Đợt 1 (ký HĐMB)", "25%", "60 ngày sau cọc"],
            ["Đợt 2-7 (xây dựng)", "60%", "Mỗi 3 tháng · theo tiến độ"],
            ["Bàn giao", "10%", "Khi giao nhà"],
          ].map(([k, v, d]) => (
            <div key={k} style={{ display: "flex", padding: "10px 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600 }}>{k}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, marginTop: 2 }}>{d}</div>
              </div>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 16, fontWeight: 700, color: A_TOKENS.accent, alignSelf: "center" }}>{v}</span>
            </div>
          ))}
        </div>
      </ACard>
      <ACard title="Ngân hàng partner · vay ưu đãi">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            ["Vietcombank", "Lên đến 70%", "Lãi 7.5%/năm · 20 năm"],
            ["BIDV", "Lên đến 70%", "Lãi 7.8%/năm · 25 năm"],
            ["Techcombank", "Lên đến 80%", "Lãi 8.2%/năm · 25 năm"],
            ["Vingroup partner", "Lên đến 70%", "Hỗ trợ 0% lãi suất 24 tháng đầu"],
          ].map(([k, l, d]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5 }}>
              <div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600 }}>{k}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, marginTop: 2 }}>{d}</div>
              </div>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.green, fontWeight: 600 }}>{l}</span>
            </div>
          ))}
        </div>
        <button style={{ width: "100%", marginTop: 12, padding: "8px 14px", border: `1px solid ${A_TOKENS.borderStrong}`, background: A_TOKENS.surface, color: A_TOKENS.text, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, borderRadius: 5, cursor: "pointer" }}>Tính khoản vay phù hợp →</button>
      </ACard>
    </div>
  );
}

function AProjectSchema({ project, brand }) {
  const rows = [
    ["@type", "Place + RealEstateListing"],
    ["@id", `https://thodia.vn/dx/${project.id}`],
    ["name", project.name],
    ["alternateName", project.name + " · Khu đô thị"],
    ["@subType", project.type],
    ["address.@type", "PostalAddress"],
    ["address.streetAddress", project.address.split(",")[0]],
    ["address.addressLocality", project.cityArea],
    ["address.addressCountry", "VN"],
    ["geo.@type", "GeoCoordinates"],
    ["geo.latitude", project.coords.split(",")[0].trim()],
    ["geo.longitude", project.coords.split(",")[1].trim()],
    ["additionalProperty[landArea]", project.landArea],
    ["additionalProperty[totalUnits]", String(project.totalUnits)],
    ["additionalProperty[priceRange]", `${project.priceRange.min}M - ${project.priceRange.max}M VND`],
    ["additionalProperty[handover]", `${project.handoverFrom} - ${project.handoverTo}`],
    ["additionalProperty[progress]", `${project.progress}%`],
    ["developer.@type", "Organization"],
    ["developer.name", project.developer],
    ["developer.@id", brand ? `https://thodia.vn/b/${brand.id}` : "—"],
    ["amenityFeature[]", project.amenities.slice(0, 4).join(", ")],
    ["containsPlace[]", `${project.productTypes.length} phân khu · ${fmtNum(project.totalUnits)} căn`],
    ["aggregateRating.ratingValue", fmtRating(project.rating)],
    ["aggregateRating.reviewCount", String(project.reviews)],
  ];
  return (
    <ACard title="Schema.org Place + RealEstateListing · markup tự sinh">
      <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginBottom: 12 }}>
        Project entity dùng <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.accent }}>Place</span> (cho vị trí) + <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.accent }}>RealEstateListing</span> (cho thông tin dự án). Mỗi căn trong dự án có schema Product/Offer riêng.
      </div>
      <div style={{ border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, overflow: "hidden" }}>
        {rows.map(([k, v], i) => (
          <div key={k} style={{ display: "grid", gridTemplateColumns: "240px 1fr", fontFamily: A_TOKENS.mono, fontSize: 11, borderBottom: i === rows.length - 1 ? "none" : `1px solid ${A_TOKENS.border}`, background: i % 2 ? "#FAFAF9" : A_TOKENS.surface }}>
            <div style={{ padding: "7px 12px", color: A_TOKENS.accent, fontWeight: 500 }}>{k}</div>
            <div style={{ padding: "7px 12px", color: A_TOKENS.text, borderLeft: `1px solid ${A_TOKENS.border}` }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <ABadge kind="verified"><ACheck size={10}/> Place schema valid</ABadge>
        <ABadge kind="verified"><ACheck size={10}/> RealEstateListing valid</ABadge>
        <ABadge kind="kyc">Eligible · Property rich snippet</ABadge>
      </div>
    </ACard>
  );
}

// ─── Mobile · Project ─────────────────────────────────────────────
function AMProjectScreen({ projectId, onBack, onSelectAgent, onSelectProduct }) {
  const project = PROJECTS.find(p => p.id === projectId) || PROJECTS[0];
  const brand = PLATFORM_BRANDS[project.brandId] || BRANDS[project.brandId];
  const [tab, setTab] = React.useState("overview");
  return (
    <>
      <AMTopBar onBack={onBack} title="Dự án" />
      <div className="scroll-y" style={{ flex: 1, overflowY: "auto", background: A_TOKENS.bg }}>
        <div style={{ height: 180, background: project.cover, position: "relative" }}>
          <div style={{ position: "absolute", bottom: 10, left: 10, padding: "4px 10px", background: "rgba(255,255,255,.95)", borderRadius: 5, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.text3, fontWeight: 600 }}>TIẾN ĐỘ</span>
            <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text, fontWeight: 700 }}>{project.progress}%</span>
          </div>
        </div>
        <div style={{ padding: 14, background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}` }}>
          <div style={{ display: "flex", gap: 5, marginBottom: 6, flexWrap: "wrap" }}>
            <ABadge kind="kyc">Verified</ABadge>
            <ABadge kind="license">{project.status}</ABadge>
            {brand?.ownership === "platform" && <ABadge kind="top">Platform · {brand.name}</ABadge>}
          </div>
          <h1 style={{ margin: "0 0 4px", fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3 }}>{project.name}</h1>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>{project.type} · {project.cityArea}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, marginTop: 12, paddingTop: 10, borderTop: `1px solid ${A_TOKENS.border}` }}>
            {[[fmtNum(project.totalUnits), "Tổng căn"], [project.productTypes.length, "Phân khu"], [project.agents, "Agents"], [fmtRating(project.rating), "★"]].map(([v, l], i) => (
              <div key={i} style={{ textAlign: "center", borderRight: i < 3 ? `1px solid ${A_TOKENS.border}` : "none" }}>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 700 }}>{v}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
            <button style={{ flex: 1, height: 38, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600 }}>Đặt lịch tham quan</button>
            <button style={{ flex: 1, height: 38, background: A_TOKENS.surface, color: A_TOKENS.text, border: `1px solid ${A_TOKENS.borderStrong}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500 }}>Nhận bảng giá</button>
          </div>
        </div>
        <div style={{ display: "flex", padding: "0 4px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}`, overflowX: "auto" }} className="scroll-y">
          {[["overview", "Tổng quan"], ["units", "Căn"], ["timeline", "Tiến độ"], ["amenities", "Tiện ích"], ["agents", "Agents"]].map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} style={{ flexShrink: 0, border: "none", background: "transparent", padding: "10px 12px", fontFamily: A_TOKENS.font, fontWeight: tab === k ? 600 : 500, fontSize: 12, color: tab === k ? A_TOKENS.text : A_TOKENS.text2, cursor: "pointer", borderBottom: `2px solid ${tab === k ? A_TOKENS.text : "transparent"}`, marginBottom: -1, whiteSpace: "nowrap" }}>{l}</button>
          ))}
        </div>
        <div style={{ padding: 10 }}>
          {tab === "overview" && (
            <>
              <AMSection title="Mô tả">
                <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, lineHeight: 1.65 }}>
                  {project.type} quy mô {project.landArea} với {fmtNum(project.totalUnits)} căn. CĐT {project.developer}. Bàn giao {project.handoverTo}.
                </p>
              </AMSection>
              <AMSection title="Phân khu">
                {project.productTypes.map((t, i) => (
                  <div key={t} style={{ padding: "10px 0", borderBottom: i < project.productTypes.length - 1 ? `1px solid ${A_TOKENS.border}` : "none" }}>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>{t}</div>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2 }}>Từ {(Math.round(project.priceRange.min * (1 + i * 0.2)) / 1000).toFixed(1)} tỷ</div>
                  </div>
                ))}
              </AMSection>
            </>
          )}
          {tab === "amenities" && (
            <AMSection title={`${project.amenities.length} tiện ích`}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 6 }}>
                {project.amenities.map(a => (
                  <div key={a} style={{ padding: 8, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 4, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text, textAlign: "center" }}>{a}</div>
                ))}
              </div>
            </AMSection>
          )}
          {tab === "units" && PRODUCTS_EXT.slice(0, 4).map(p => <AMProductCard key={p.id} product={p} onClick={() => onSelectProduct?.(p.id)} />)}
          {tab === "agents" && AGENTS.slice(0, 4).map(a => <AMAgentCard key={a.id} agent={a} onClick={() => onSelectAgent?.(a.id)} />)}
          {tab === "timeline" && <AMSection title="Roadmap"><AProjectTimelineMobile /></AMSection>}
        </div>
      </div>
    </>
  );
}

function AProjectTimelineMobile() {
  const milestones = [
    { date: "Q4 2023", title: "Khởi công", status: "done" },
    { date: "Q2 2024", title: "Đào móng & ngầm", status: "done" },
    { date: "Q4 2024", title: "Cất nóc T1-T2", status: "done" },
    { date: "Q2 2026", title: "Cất nóc T3-T4", status: "current" },
    { date: "Q4 2027", title: "Bàn giao toàn dự án", status: "future" },
  ];
  return (
    <div style={{ position: "relative", paddingLeft: 18 }}>
      <div style={{ position: "absolute", left: 5, top: 6, bottom: 6, width: 2, background: A_TOKENS.border }} />
      {milestones.map((m, i) => (
        <div key={i} style={{ position: "relative", marginBottom: 12, paddingLeft: 14 }}>
          <div style={{ position: "absolute", left: -16, top: 3, width: 12, height: 12, borderRadius: 6, background: m.status === "done" ? A_TOKENS.green : m.status === "current" ? A_TOKENS.amber : A_TOKENS.surface, border: m.status === "future" ? `2px solid ${A_TOKENS.border}` : "none" }} />
          <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>{m.date}</div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, fontWeight: m.status === "current" ? 700 : 500 }}>{m.title}</div>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { AProjectScreen, AMProjectScreen });
