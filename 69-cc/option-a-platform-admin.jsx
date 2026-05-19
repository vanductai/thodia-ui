// Option A — Platform Admin (Thodia Ops Console).
// Internal UI for Thodia operations team — KYC review, fraud,
// merchant applications, platform brand management, schema monitoring.

// ─── Platform admin shell ─────────────────────────────────────────
function APlatformAdminScreen({ section = "applications" }) {
  if (section === "applications") return <APlatformApplications />;
  if (section === "kyc-queue") return <APlatformKYCQueue />;
  if (section === "fraud") return <APlatformFraud />;
  if (section === "platform-brands") return <APlatformBrandsMgmt />;
  if (section === "merchants") return <APlatformMerchantsList />;
  if (section === "schema-mon") return <APlatformSchemaMon />;
  if (section === "metrics") return <APlatformMetrics />;
  if (section === "audit") return <APlatformAudit />;
  return <APlatformApplications />;
}

// ─── Merchant applications queue ──────────────────────────────────
function APlatformApplications() {
  const apps = [
    { id: "APP-1842", name: "Thiên Long Group", industry: "F&B", taxId: "0312485***", submittedAt: "2 giờ trước", status: "pending", risk: "low", score: 92 },
    { id: "APP-1841", name: "Vincom Real Plus", industry: "BĐS", taxId: "0312842***", submittedAt: "Hôm nay · 09:14", status: "auto-checked", risk: "low", score: 96 },
    { id: "APP-1840", name: "An Khang Pharmacy", industry: "Dược", taxId: "0312992***", submittedAt: "Hôm qua · 18:22", status: "manual-review", risk: "medium", score: 74, flags: ["Ngành Dược cần kiểm tra giấy phép Bộ Y tế"] },
    { id: "APP-1839", name: "Saigon Beauty Spa", industry: "Spa", taxId: "0312***", submittedAt: "Hôm qua · 14:18", status: "approved", risk: "low", score: 88 },
    { id: "APP-1838", name: "TechStart Vietnam", industry: "Công nghệ", taxId: "0313044***", submittedAt: "2 ngày trước", status: "rejected", risk: "high", score: 32, flags: ["GPKD không khớp tên đăng ký", "MST không tìm thấy trên CSDL"] },
  ];
  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "20px 28px 28px", background: A_TOKENS.bg }}>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1 }}>PLATFORM OPS · MERCHANT APPLICATIONS</div>
        <h1 style={{ margin: "4px 0 0", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>Đơn đăng ký merchant mới</h1>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginBottom: 16 }}>
        <ADashKpiInline label="Đơn mới" value="12" sub="48h qua" amber />
        <ADashKpiInline label="Auto-checked" value="48" sub="khớp CSDL 100%" green />
        <ADashKpiInline label="Cần manual" value="6" sub="risk medium+" amber />
        <ADashKpiInline label="Approve rate" value="86%" sub="trung bình 30d" green />
        <ADashKpiInline label="Time-to-decision" value="2.4h" sub="median 30d" />
      </div>

      <div style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, padding: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ display: "flex", gap: 4 }}>
            {[["all", "Tất cả"], ["pending", "Chờ duyệt"], ["manual-review", "Cần manual"], ["approved", "Đã duyệt"], ["rejected", "Từ chối"]].map(([k, l], i) => (
              <button key={k} style={{ border: `1px solid ${i === 0 ? A_TOKENS.text : A_TOKENS.border}`, background: i === 0 ? A_TOKENS.text : A_TOKENS.surface, color: i === 0 ? "#fff" : A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 500, padding: "4px 10px", borderRadius: 4, cursor: "pointer" }}>{l}</button>
            ))}
          </div>
          <input placeholder="Tìm mã đơn, MST, tên..." style={{ width: 240, height: 30, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, outline: "none" }} />
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${A_TOKENS.border}` }}>
              {["MÃ ĐƠN", "DOANH NGHIỆP", "NGÀNH", "MST", "RISK SCORE", "TRẠNG THÁI", "THỜI GIAN", ""].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 6px", fontFamily: A_TOKENS.mono, fontSize: 10, fontWeight: 600, color: A_TOKENS.text3, letterSpacing: 0.6 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {apps.map(a => {
              const status = {
                pending: { l: "Chờ", c: A_TOKENS.amber, b: A_TOKENS.amberSoft },
                "auto-checked": { l: "Auto ✓", c: A_TOKENS.accent, b: A_TOKENS.accentSoft },
                "manual-review": { l: "Manual", c: "#5B21B6", b: "#F5F3FF" },
                approved: { l: "Approved", c: A_TOKENS.green, b: A_TOKENS.greenSoft },
                rejected: { l: "Rejected", c: A_TOKENS.rose, b: "#FEF2F2" },
              }[a.status];
              const riskColor = a.score >= 85 ? A_TOKENS.green : a.score >= 70 ? A_TOKENS.amber : A_TOKENS.rose;
              return (
                <tr key={a.id} style={{ borderBottom: `1px solid ${A_TOKENS.border}`, cursor: "pointer" }}>
                  <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.accent, fontWeight: 500 }}>{a.id}</td>
                  <td style={{ padding: "10px 6px" }}>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{a.name}</div>
                    {a.flags && <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.amber, marginTop: 2 }}>⚠ {a.flags[0]}</div>}
                  </td>
                  <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>{a.industry}</td>
                  <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text2 }}>{a.taxId}</td>
                  <td style={{ padding: "10px 6px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontFamily: A_TOKENS.mono, fontSize: 13, fontWeight: 700, color: riskColor }}>{a.score}</span>
                      <div style={{ width: 50, height: 3, background: "#F5F5F4", borderRadius: 2, overflow: "hidden" }}>
                        <div style={{ width: `${a.score}%`, height: "100%", background: riskColor }} />
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "10px 6px" }}>
                    <span style={{ padding: "2px 8px", borderRadius: 3, fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, background: status.b, color: status.c }}>{status.l}</span>
                  </td>
                  <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3 }}>{a.submittedAt}</td>
                  <td style={{ padding: "10px 6px" }}>
                    <button style={{ padding: "3px 8px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text, borderRadius: 4, cursor: "pointer" }}>Xem →</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── KYC review queue (agent + merchant KYC ưu tiên ────────────────
function APlatformKYCQueue() {
  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "20px 28px 28px", background: A_TOKENS.bg }}>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1 }}>PLATFORM OPS · KYC REVIEW QUEUE</div>
        <h1 style={{ margin: "4px 0 0", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>Hàng đợi xác minh danh tính</h1>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 16 }}>
        <ADashKpiInline label="Tổng chờ KYC" value="284" sub="agent + merchant" amber />
        <ADashKpiInline label="Auto match" value="218" sub="VNeID API ✓" green />
        <ADashKpiInline label="Cần human review" value="66" sub="selfie mismatch + edge" />
        <ADashKpiInline label="SLA target" value="< 4h" sub="median 2.8h" green />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <ACard title="Đang trong queue · 6 case ưu tiên">
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              { id: "KYC-2841", who: "Phạm Quốc Toàn", type: "Agent (BĐS · Nhà Tốt)", reason: "Selfie blur · CCCD OCR rõ", risk: 48 },
              { id: "KYC-2840", who: "Nguyễn Thiên Long", type: "Merchant rep (Thiên Long Group)", reason: "Tên CCCD ≠ tên GPKD (chỉ khác dấu)", risk: 62 },
              { id: "KYC-2839", who: "Lê Mỹ Hạnh", type: "Agent (Spa · Saigon Beauty)", reason: "VNeID không match · cần kiểm tra số CCCD", risk: 71 },
              { id: "KYC-2838", who: "Trần Đông Hải", type: "Agent (Tài chính · An Phú)", reason: "License hành nghề chưa scan rõ", risk: 35 },
            ].map(c => (
              <div key={c.id} style={{ padding: 12, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, cursor: "pointer" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.accent, fontWeight: 600 }}>{c.id}</span>
                  <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, fontWeight: 700, color: c.risk >= 60 ? A_TOKENS.rose : c.risk >= 40 ? A_TOKENS.amber : A_TOKENS.green }}>Risk {c.risk}</span>
                </div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{c.who}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2 }}>{c.type}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.amber, marginTop: 4 }}>⚠ {c.reason}</div>
              </div>
            ))}
          </div>
        </ACard>
        <ACard title="KYC-2841 · Phạm Quốc Toàn · Agent">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 }}>
            <div style={{ aspectRatio: "1.6", background: "linear-gradient(135deg, #1e5a8a, #2a7fb8)", borderRadius: 5, position: "relative" }}>
              <div style={{ position: "absolute", bottom: 4, left: 4, fontFamily: A_TOKENS.mono, fontSize: 9, color: "#fff", background: "rgba(0,0,0,.5)", padding: "1px 5px", borderRadius: 3 }}>CCCD MẶT TRƯỚC</div>
            </div>
            <div style={{ aspectRatio: "1.6", background: "linear-gradient(135deg, #57534E, #1C1917)", borderRadius: 5, position: "relative" }}>
              <div style={{ position: "absolute", bottom: 4, left: 4, fontFamily: A_TOKENS.mono, fontSize: 9, color: "#fff", background: "rgba(0,0,0,.5)", padding: "1px 5px", borderRadius: 3 }}>CCCD MẶT SAU</div>
            </div>
            <div style={{ aspectRatio: "1", background: "linear-gradient(135deg, #9F1239, #D97706)", borderRadius: 5, position: "relative" }}>
              <div style={{ position: "absolute", bottom: 4, left: 4, fontFamily: A_TOKENS.mono, fontSize: 9, color: "#fff", background: "rgba(0,0,0,.5)", padding: "1px 5px", borderRadius: 3 }}>SELFIE</div>
              <div style={{ position: "absolute", top: 4, right: 4, padding: "2px 6px", background: "rgba(217,119,6,.95)", color: "#fff", fontFamily: A_TOKENS.mono, fontSize: 9, borderRadius: 3, fontWeight: 700 }}>BLUR</div>
            </div>
            <div style={{ aspectRatio: "1", background: A_TOKENS.greenSoft, borderRadius: 5, border: "1px solid #BBF7D0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.green, fontWeight: 600, marginBottom: 4 }}>FACE MATCH</div>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 22, color: A_TOKENS.green, fontWeight: 700 }}>92%</div>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.green, marginTop: 2 }}>VS CCCD</div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", rowGap: 6, fontFamily: A_TOKENS.font, fontSize: 12, marginBottom: 14 }}>
            <span style={{ color: A_TOKENS.text2 }}>VNeID match</span><span style={{ color: A_TOKENS.green, fontWeight: 600 }}>✓ 100% · auto</span>
            <span style={{ color: A_TOKENS.text2 }}>CCCD số</span><span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text }}>079092xxxxxx</span>
            <span style={{ color: A_TOKENS.text2 }}>Ngày sinh</span><span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text }}>12/08/1992</span>
            <span style={{ color: A_TOKENS.text2 }}>License BĐS</span><span style={{ color: A_TOKENS.green, fontWeight: 600 }}>✓ Bộ XD CSDL · BĐS-2024-08412</span>
            <span style={{ color: A_TOKENS.text2 }}>Liên kết Brand</span><span style={{ color: A_TOKENS.text }}>Yêu cầu · Nhà Tốt Holdings</span>
            <span style={{ color: A_TOKENS.text2 }}>IP đăng ký</span><span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text }}>123.16.xx.xx · TP.HCM</span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button style={{ flex: 1, padding: "10px 14px", border: "none", background: A_TOKENS.green, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>✓ Duyệt KYC</button>
            <button style={{ flex: 1, padding: "10px 14px", border: `1px solid ${A_TOKENS.amber}`, background: A_TOKENS.surface, color: A_TOKENS.amber, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>↻ Yêu cầu chụp lại</button>
            <button style={{ flex: 1, padding: "10px 14px", border: `1px solid ${A_TOKENS.rose}`, background: A_TOKENS.surface, color: A_TOKENS.rose, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>✕ Từ chối</button>
          </div>
        </ACard>
      </div>
    </div>
  );
}

// ─── Fraud detection dashboard ────────────────────────────────────
function APlatformFraud() {
  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "20px 28px 28px", background: A_TOKENS.bg }}>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1 }}>PLATFORM OPS · FRAUD DETECTION</div>
        <h1 style={{ margin: "4px 0 0", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>Phát hiện gian lận</h1>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 16 }}>
        <ADashKpiInline label="Cases flagged 24h" value="42" sub="AI phát hiện" amber />
        <ADashKpiInline label="High risk" value="7" sub="score ≥ 85" />
        <ADashKpiInline label="Auto-blocked" value="18" sub="score ≥ 90" green />
        <ADashKpiInline label="False positive rate" value="4.2%" sub="cải thiện 0.8% MoM" green />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 14 }}>
        <ACard title="Active fraud cases · 7 ưu tiên cao">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${A_TOKENS.border}` }}>
                {["CASE", "LOẠI", "TARGET", "SCORE", "PATTERN", ""].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "8px 6px", fontFamily: A_TOKENS.mono, fontSize: 10, fontWeight: 600, color: A_TOKENS.text3, letterSpacing: 0.6 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["FR-2841", "Fake review burst", "Agent · Kim Oanh", 94, "5 reviews 1★ trong 2h · cùng IP"],
                ["FR-2840", "Account farming", "User · Hậu Nguyễn", 91, "8 acc tạo từ 1 thiết bị 24h"],
                ["FR-2839", "Phishing in Q&A", "Loc · Vincom HK", 87, "Câu hỏi chứa link giảm giá lạ"],
                ["FR-2838", "Price manipulation", "Product · p102", 82, "Giá thay đổi 8 lần trong 48h"],
                ["FR-2837", "Cross-merchant scrape", "Agent · 12 accounts", 89, "Đăng cùng listing trên 3 brand"],
                ["FR-2836", "Duplicate listing", "Product · 4 sp", 76, "Image hash 100% match"],
              ].map(([id, type, target, score, pattern]) => (
                <tr key={id} style={{ borderBottom: `1px solid ${A_TOKENS.border}`, cursor: "pointer" }}>
                  <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.accent, fontWeight: 600 }}>{id}</td>
                  <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, fontWeight: 500 }}>{type}</td>
                  <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>{target}</td>
                  <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 13, fontWeight: 700, color: score >= 90 ? A_TOKENS.rose : score >= 75 ? A_TOKENS.amber : A_TOKENS.text2 }}>{score}</td>
                  <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>{pattern}</td>
                  <td style={{ padding: "10px 6px" }}><button style={{ padding: "3px 8px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text, borderRadius: 4, cursor: "pointer" }}>Xét →</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </ACard>

        <ACard title="Fraud pattern phân loại · 30 ngày">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              ["Fake reviews", 38, "%"],
              ["Account farming", 22, "%"],
              ["Cross-merchant scrape", 14, "%"],
              ["Phishing in Q&A", 12, "%"],
              ["Price manipulation", 8, "%"],
              ["Duplicate listing", 6, "%"],
            ].map(([k, v]) => (
              <div key={k}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontFamily: A_TOKENS.font, fontSize: 12 }}>
                  <span style={{ color: A_TOKENS.text }}>{k}</span>
                  <span style={{ fontFamily: A_TOKENS.mono, fontWeight: 600, color: A_TOKENS.text }}>{v}%</span>
                </div>
                <div style={{ height: 5, background: "#F5F5F4", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ width: `${v * 2.5}%`, height: "100%", background: A_TOKENS.rose, opacity: 0.7 }} />
                </div>
              </div>
            ))}
          </div>
        </ACard>
      </div>
    </div>
  );
}

// ─── Platform brands management ───────────────────────────────────
function APlatformBrandsMgmt() {
  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "20px 28px 28px", background: A_TOKENS.bg }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 18 }}>
        <div>
          <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1 }}>PLATFORM OPS · CATALOG BRANDS</div>
          <h1 style={{ margin: "4px 0 0", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>Platform brands (Thodia maintains)</h1>
          <p style={{ margin: "6px 0 0", fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, maxWidth: 720 }}>Brands như Vinhomes, Apple, Toyota — không thuộc merchant nào, mọi merchant đều mapping được. Thodia chịu trách nhiệm tính chính xác data, schema, và lịch sử cập nhật.</p>
        </div>
        <button style={{ padding: "8px 14px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>+ Tạo platform brand</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {Object.values(PLATFORM_BRANDS).map(b => (
          <div key={b.id} style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, overflow: "hidden" }}>
            <div style={{ height: 80, background: b.cover, position: "relative" }}>
              <div style={{ position: "absolute", top: 10, right: 10 }}><ABadge kind="license">PLATFORM</ABadge></div>
              <div style={{ position: "absolute", bottom: -16, left: 14, width: 50, height: 50, borderRadius: 10, background: b.cover, border: "3px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: A_TOKENS.font, fontWeight: 800, fontSize: 20 }}>{b.name.charAt(0)}</div>
            </div>
            <div style={{ padding: "20px 14px 14px" }}>
              <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 2 }}>
                <span style={{ fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 15 }}>{b.name}</span>
                {b.verified && <AVerifiedDot />}
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginBottom: 10 }}>{b.legalName} · {b.headquartersCity}</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, padding: "10px 0", borderTop: `1px solid ${A_TOKENS.border}` }}>
                {[["Merchants mapping", b.mappedMerchants], ["Projects/SP", b.projects || b.products], ["Ngành", b.industry], ["Từ", b.founded]].map(([k, v]) => (
                  <div key={k}>
                    <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.text3, letterSpacing: 0.5, textTransform: "uppercase" }}>{k}</div>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, fontWeight: 600, marginTop: 2 }}>{typeof v === "number" ? fmtNum(v) : v}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                <button style={{ flex: 1, padding: "5px 10px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text, borderRadius: 4, cursor: "pointer" }}>Sửa schema</button>
                <button style={{ flex: 1, padding: "5px 10px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text, borderRadius: 4, cursor: "pointer" }}>Lịch sử cập nhật</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: 14 }} />

      <ACard title="Đề xuất tạo platform brand mới (từ merchant)">
        <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginBottom: 12 }}>Khi nhiều merchant cùng request mapping 1 brand chưa có trên Thodia, Ops sẽ promote thành platform brand.</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            ["Samsung", "Công nghệ", "84 merchants request", 1840],
            ["Honda", "Ô tô / Xe máy", "62 merchants", 412],
            ["Masan Consumer", "FMCG", "48 merchants", 240],
          ].map(([n, ind, m, r]) => (
            <div key={n} style={{ display: "flex", gap: 12, padding: "10px 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, alignItems: "center" }}>
              <div style={{ width: 32, height: 32, borderRadius: 5, background: "linear-gradient(135deg, #57534E, #1C1917)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 13 }}>{n.charAt(0)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600 }}>{n}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>{ind} · {m} · {r} requests</div>
              </div>
              <button style={{ padding: "5px 12px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, borderRadius: 4, cursor: "pointer" }}>Promote ↗</button>
            </div>
          ))}
        </div>
      </ACard>
    </div>
  );
}

function APlatformMerchantsList() {
  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "20px 28px 28px", background: A_TOKENS.bg }}>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1 }}>PLATFORM OPS · ALL MERCHANTS</div>
        <h1 style={{ margin: "4px 0 0", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>184 merchants đang hoạt động</h1>
      </div>
      <ACard title="Top merchants · 30 ngày">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${A_TOKENS.border}` }}>
              {["MERCHANT", "NGÀNH", "AGENTS", "LOCATIONS", "ĐƠN HÀNG", "DOANH THU PLATFORM", "TRẠNG THÁI"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 6px", fontFamily: A_TOKENS.mono, fontSize: 10, fontWeight: 600, color: A_TOKENS.text3, letterSpacing: 0.6 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.values(BRANDS).map(b => (
              <tr key={b.id} style={{ borderBottom: `1px solid ${A_TOKENS.border}`, cursor: "pointer" }}>
                <td style={{ padding: "10px 6px" }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <div style={{ width: 28, height: 28, borderRadius: 5, background: b.cover, flexShrink: 0 }} />
                    <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600 }}>{b.name}</span>
                  </div>
                </td>
                <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>{b.industry}</td>
                <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 12 }}>{b.agents}</td>
                <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 12 }}>{b.locations}</td>
                <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 12 }}>{(Math.random() * 800 + 200).toFixed(0)}</td>
                <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.green, fontWeight: 600 }}>₫{(Math.random() * 240 + 60).toFixed(0)}M</td>
                <td style={{ padding: "10px 6px" }}><ABadge kind="verified">Active</ABadge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </ACard>
    </div>
  );
}

function APlatformSchemaMon() {
  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "20px 28px 28px", background: A_TOKENS.bg }}>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1 }}>PLATFORM OPS · SCHEMA HEALTH</div>
        <h1 style={{ margin: "4px 0 0", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>Schema health · cross-merchant</h1>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 16 }}>
        <ADashKpiInline label="Entities tổng" value="48.2K" sub="agent + loc + brand + product" />
        <ADashKpiInline label="JSON-LD valid" value="99.4%" sub="last 24h scan" green />
        <ADashKpiInline label="Rich Results eligible" value="97.8%" sub="Google validated" green />
        <ADashKpiInline label="Crawled trong 24h" value="89%" sub="GoogleBot · Bingbot" />
      </div>
      <ACard title="Schema errors · cần fix">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            ["BUSINESS-MISSING-PHONE", "184 LocalBusiness thiếu telephone", A_TOKENS.amber, "warning"],
            ["PRODUCT-PRICE-FORMAT", "62 Product có priceCurrency sai", A_TOKENS.amber, "warning"],
            ["AGGREGATERATING-NO-COUNT", "8 entity có aggregateRating nhưng thiếu reviewCount", A_TOKENS.rose, "error"],
            ["GEO-INVALID-COORDS", "3 Location coordinates ngoài VN", A_TOKENS.rose, "error"],
          ].map(([code, desc, color, severity]) => (
            <div key={code} style={{ display: "flex", gap: 12, padding: "12px 14px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, alignItems: "center" }}>
              <span style={{ padding: "3px 8px", borderRadius: 3, background: color + "20", color, fontFamily: A_TOKENS.mono, fontSize: 9, fontWeight: 700, letterSpacing: 0.6, flexShrink: 0 }}>{severity.toUpperCase()}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: A_TOKENS.mono, fontSize: 11, fontWeight: 700, color }}>{code}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, marginTop: 3 }}>{desc}</div>
              </div>
              <button style={{ padding: "5px 10px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text, borderRadius: 4, cursor: "pointer" }}>Xem 184 →</button>
            </div>
          ))}
        </div>
      </ACard>
    </div>
  );
}

function APlatformMetrics() {
  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "20px 28px 28px", background: A_TOKENS.bg }}>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1 }}>PLATFORM OPS · METRICS</div>
        <h1 style={{ margin: "4px 0 0", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>Platform health · 30 ngày</h1>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {[
          ["Total searches", "2.4M", "+18%", true],
          ["Leads gen", "184K", "+12%", true],
          ["Conversion → đơn", "12.8%", "+1.2%", true],
          ["Daily active users", "84K", "+22%", true],
          ["Avg session", "8m 24s", "+0:42", true],
          ["Bounce rate", "32%", "-4%", true],
          ["Trust score TB", "4.7", "+0.1", true],
          ["Support tickets", "184/day", "-12%", true],
        ].map(([k, v, d, up]) => (
          <ADashKpiInline key={k} label={k} value={v} sub={d} green={up} />
        ))}
      </div>
    </div>
  );
}

function APlatformAudit() {
  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "20px 28px 28px", background: A_TOKENS.bg }}>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1 }}>PLATFORM OPS · AUDIT LOG</div>
        <h1 style={{ margin: "4px 0 0", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>Audit log · hoạt động ops</h1>
      </div>
      <ACard title="Events gần đây">
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text }}>
          {[
            { t: "14:24 · hôm nay", who: "ops_team@thodia.vn", action: "approved", target: "APP-1842 (Thiên Long Group)" },
            { t: "14:08 · hôm nay", who: "ops_team@thodia.vn", action: "rejected", target: "FR-2841 (fake review burst)" },
            { t: "13:42 · hôm nay", who: "ops_team@thodia.vn", action: "promoted", target: "Samsung → platform brand" },
            { t: "12:18 · hôm nay", who: "system", action: "auto-blocked", target: "FR-2840 (account farming · risk 91)" },
            { t: "11:24 · hôm nay", who: "ops_team@thodia.vn", action: "edit-schema", target: "Vinhomes platform brand · headquartersCity" },
            { t: "10:48 · hôm nay", who: "system", action: "crawled", target: "Google Bot · 8.4K entities" },
            { t: "09:14 · hôm nay", who: "ops_team@thodia.vn", action: "kyc-approved", target: "KYC-2841 (Phạm Quốc Toàn)" },
          ].map((e, i) => (
            <div key={i} style={{ padding: "8px 0", borderBottom: `1px solid ${A_TOKENS.border}`, display: "flex", gap: 12 }}>
              <span style={{ color: A_TOKENS.text3, width: 130 }}>{e.t}</span>
              <span style={{ color: A_TOKENS.accent }}>{e.who}</span>
              <span style={{ color: e.action.includes("reject") || e.action.includes("block") ? A_TOKENS.rose : e.action.includes("approve") ? A_TOKENS.green : A_TOKENS.text }}>{e.action}</span>
              <span style={{ color: A_TOKENS.text2 }}>{e.target}</span>
            </div>
          ))}
        </div>
      </ACard>
    </div>
  );
}

Object.assign(window, { APlatformAdminScreen, APlatformApplications, APlatformKYCQueue, APlatformFraud, APlatformBrandsMgmt, APlatformMerchantsList, APlatformSchemaMon, APlatformMetrics, APlatformAudit });
