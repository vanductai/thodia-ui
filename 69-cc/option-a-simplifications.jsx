// Option A — Simplified onboardings + Merchant brand management.

// ─── Customer/Agent onboarding · 1 step ─────────────────────────
function ASimpleOnboardingScreen({ onBack, role = "customer" }) {
  const [data, setData] = React.useState({ email: "quan.pham@gmail.com", name: "", phone: "", role });
  const upd = (k, v) => setData(d => ({ ...d, [k]: v }));
  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", background: A_TOKENS.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 40 }}>
      <div style={{ width: 480, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 12, padding: 36 }}>
        <button onClick={onBack} style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 12, cursor: "pointer", padding: 0, marginBottom: 22 }}>← Quay lại</button>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.accent, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>{role === "customer" ? "TÀI KHOẢN CÁ NHÂN" : "AGENT · BƯỚC KHỞI ĐẦU"}</div>
        <h1 style={{ margin: "0 0 8px", fontFamily: A_TOKENS.font, fontSize: 26, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.6 }}>Chỉ cần 30 giây nữa</h1>
        <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text2, lineHeight: 1.6, marginBottom: 26 }}>
          {role === "customer" ? "Hoàn tất profile cơ bản · các thông tin khác cập nhật sau trong Settings." : "Profile public của bạn · KYC, license, brand-link làm sau trong Workspace settings."}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 5 }}>Email <span style={{ color: A_TOKENS.text3 }}>· đã verify</span></div>
            <div style={{ padding: "10px 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, background: "#FAFAF9", display: "flex", alignItems: "center", gap: 8, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text }}>
              <span style={{ color: A_TOKENS.green }}><ACheck size={13}/></span>{data.email}
            </div>
          </div>
          <div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 5 }}>Họ và tên</div>
            <input value={data.name} onChange={e => upd("name", e.target.value)} placeholder="Vd: Phạm Quân" style={{ width: "100%", boxSizing: "border-box", height: 42, padding: "0 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text, outline: "none" }} />
          </div>
          <div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 5 }}>Số điện thoại</div>
            <input value={data.phone} onChange={e => upd("phone", e.target.value)} placeholder="0903 xxx xxxx" style={{ width: "100%", boxSizing: "border-box", height: 42, padding: "0 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.mono, fontSize: 14, color: A_TOKENS.text, outline: "none" }} />
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, marginTop: 4 }}>Sẽ verify OTP khi cần xác minh giao dịch</div>
          </div>
        </div>

        <button style={{ width: "100%", marginTop: 24, height: 46, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Vào Thodia →</button>
        <button style={{ width: "100%", marginTop: 8, height: 38, background: "transparent", color: A_TOKENS.text2, border: "none", fontFamily: A_TOKENS.font, fontSize: 12, cursor: "pointer" }}>Bỏ qua · cập nhật sau</button>

        {role === "agent" && (
          <div style={{ marginTop: 22, padding: 12, background: A_TOKENS.accentSoft, border: "1px solid #BFDBFE", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.accent, lineHeight: 1.65 }}>
            💡 Sau khi vào, vào <strong>Settings → Trust & Verification</strong> để: KYC CCCD · upload license · gửi request link brand · viết bio public.
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Merchant onboarding · 1 step ───────────────────────────────
function ASimpleMerchantOnbScreen({ onBack }) {
  const [data, setData] = React.useState({ name: "Thiên Long Group", email: "contact@thienlong.vn", taxId: "" });
  const upd = (k, v) => setData(d => ({ ...d, [k]: v }));
  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", background: A_TOKENS.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 40 }}>
      <div style={{ width: 520, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 12, padding: 36 }}>
        <button onClick={onBack} style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 12, cursor: "pointer", padding: 0, marginBottom: 22 }}>← Quay lại</button>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.accent, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>MERCHANT · KHỞI ĐẦU NHANH</div>
        <h1 style={{ margin: "0 0 8px", fontFamily: A_TOKENS.font, fontSize: 26, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.6 }}>Đăng ký doanh nghiệp trong 1 phút</h1>
        <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text2, lineHeight: 1.65, marginBottom: 26 }}>
          Cung cấp thông tin cơ bản để vào workspace ngay. <strong>GPKD · KYC · brand · location · agents</strong> đều cập nhật sau trong Workspace settings.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 5 }}>Tên doanh nghiệp / Tổ chức</div>
            <input value={data.name} onChange={e => upd("name", e.target.value)} placeholder="VD: Thiên Long Group" style={{ width: "100%", boxSizing: "border-box", height: 42, padding: "0 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text, outline: "none" }} />
          </div>
          <div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 5 }}>Email doanh nghiệp <span style={{ color: A_TOKENS.text3 }}>· sẽ verify OTP</span></div>
            <input value={data.email} onChange={e => upd("email", e.target.value)} style={{ width: "100%", boxSizing: "border-box", height: 42, padding: "0 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text, outline: "none" }} />
          </div>
          <div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 5 }}>MST / Tax ID <span style={{ color: A_TOKENS.text3 }}>· optional · cập nhật sau cũng được</span></div>
            <input value={data.taxId} onChange={e => upd("taxId", e.target.value)} placeholder="VD: 0312485***" style={{ width: "100%", boxSizing: "border-box", height: 42, padding: "0 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.mono, fontSize: 14, color: A_TOKENS.text, outline: "none" }} />
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, marginTop: 4 }}>Áp dụng cả thị trường Việt Nam và nước ngoài · Việt Nam: 10-13 số · FDI: GP đầu tư</div>
          </div>
        </div>

        <div style={{ marginTop: 18, padding: 12, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6 }}>
          <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 8 }}>SAU KHI XÁC NHẬN</div>
          <ul style={{ margin: 0, paddingLeft: 16, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.7 }}>
            <li>Workspace tạo ngay với role <strong>Owner</strong></li>
            <li>Trial Growth plan 30 ngày · không cần thẻ</li>
            <li>Settings có sẵn các tab cho: <strong>GPKD upload</strong> · <strong>người đại diện KYC</strong> · <strong>brand setup</strong> · <strong>locations</strong> · <strong>agent invites</strong></li>
          </ul>
        </div>

        <button style={{ width: "100%", marginTop: 22, height: 46, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Tạo workspace →</button>
      </div>
    </div>
  );
}

// ─── Merchant Brand Management panel ───────────────────────────
function AMerchantBrandsMgmtPanel() {
  const merchantBrands = [BRANDS.nhatot]; // current merchant's own brand(s)
  const platformMapped = ["vinhomes"].map(id => PLATFORM_BRANDS[id]).filter(Boolean);
  const [tab, setTab] = React.useState("owned");

  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "20px 28px 28px", background: A_TOKENS.bg }}>
      <div style={{ marginBottom: 18, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1 }}>MERCHANT · BRAND MANAGEMENT</div>
          <h1 style={{ margin: "4px 0 0", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>Brands của doanh nghiệp</h1>
          <p style={{ margin: "6px 0 0", fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2 }}>Brand riêng do bạn quản lý + brand chung từ platform mà bạn mapping để phân phối.</p>
        </div>
        <button style={{ padding: "8px 14px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>+ Tạo brand mới</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 16 }}>
        <ADashKpiInline label="Brand riêng" value={String(merchantBrands.length)} sub="bạn quản lý" />
        <ADashKpiInline label="Platform brand mapping" value={String(platformMapped.length)} sub="bạn phân phối" green />
        <ADashKpiInline label="Sản phẩm tổng" value="14" sub="cross tất cả brands" />
      </div>

      <div style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, padding: 14 }}>
        <div style={{ display: "flex", gap: 4, marginBottom: 14 }}>
          {[["owned", `Brand riêng (${merchantBrands.length})`], ["mapped", `Platform brands mapping (${platformMapped.length})`], ["discover", "Tìm brand để mapping"]].map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} style={{
              border: `1px solid ${tab === k ? A_TOKENS.text : A_TOKENS.border}`,
              background: tab === k ? A_TOKENS.text : A_TOKENS.surface,
              color: tab === k ? "#fff" : A_TOKENS.text2,
              fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, padding: "5px 12px", borderRadius: 4, cursor: "pointer",
            }}>{l}</button>
          ))}
        </div>

        {tab === "owned" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {merchantBrands.map(b => (
              <div key={b.id} style={{ display: "flex", gap: 14, padding: 14, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6 }}>
                <div style={{ width: 60, height: 60, borderRadius: 8, background: b.cover, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <span style={{ fontFamily: A_TOKENS.font, fontSize: 15, fontWeight: 700 }}>{b.name}</span>
                    {b.verified && <AVerifiedDot />}
                    <ABadge kind="kyc">BRAND RIÊNG</ABadge>
                  </div>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginTop: 2 }}>{b.tagline}</div>
                  <div style={{ display: "flex", gap: 14, marginTop: 8, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>
                    <span>{b.agents} agents · {b.locations} chi nhánh · ★ {fmtRating(b.rating)} ({fmtNum(b.reviews)})</span>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <button style={{ padding: "5px 12px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text, fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 500, borderRadius: 4, cursor: "pointer" }}>Edit schema</button>
                  <button style={{ padding: "5px 12px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text, fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 500, borderRadius: 4, cursor: "pointer" }}>View public →</button>
                </div>
              </div>
            ))}
            <button style={{ padding: "12px 14px", border: `1.5px dashed ${A_TOKENS.borderStrong}`, background: "#FAFAF9", color: A_TOKENS.text, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, borderRadius: 6, cursor: "pointer" }}>+ Tạo brand mới (cảnh báo nếu trùng với platform brand)</button>
          </div>
        )}

        {tab === "mapped" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {platformMapped.map(b => (
              <div key={b.id} style={{ display: "flex", gap: 14, padding: 14, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6 }}>
                <div style={{ width: 60, height: 60, borderRadius: 8, background: b.cover, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <span style={{ fontFamily: A_TOKENS.font, fontSize: 15, fontWeight: 700 }}>{b.name}</span>
                    <ABadge kind="license">PLATFORM</ABadge>
                  </div>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginTop: 2 }}>{b.tagline}</div>
                  <div style={{ display: "flex", gap: 14, marginTop: 8, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>
                    <span>{b.mappedMerchants} merchant mapping · {fmtNum(b.products)} SP tổng · {b.projects > 0 ? b.projects + " dự án" : ""}</span>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <span style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.green, fontWeight: 600, textAlign: "right" }}>● Mapped 12/04/2026</span>
                  <button style={{ padding: "5px 12px", border: `1px solid ${A_TOKENS.rose}`, background: A_TOKENS.surface, color: A_TOKENS.rose, fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 500, borderRadius: 4, cursor: "pointer" }}>Hủy mapping</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "discover" && (
          <>
            <div style={{ position: "relative", marginBottom: 14 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={A_TOKENS.text3} strokeWidth="2" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}>
                <circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3" strokeLinecap="round"/>
              </svg>
              <input placeholder="Tìm platform brand bạn muốn phân phối (Vinhomes · Apple · Toyota · Samsung...)" style={{ width: "100%", boxSizing: "border-box", height: 38, padding: "0 12px 0 34px", background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
              {Object.values(PLATFORM_BRANDS).filter(b => b.id !== "vinhomes").map(b => (
                <div key={b.id} style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, overflow: "hidden" }}>
                  <div style={{ height: 70, background: b.cover, position: "relative" }}>
                    <span style={{ position: "absolute", top: 8, right: 8, padding: "1px 6px", borderRadius: 3, background: "rgba(255,255,255,0.95)", color: "#5B21B6", fontFamily: A_TOKENS.mono, fontSize: 9, fontWeight: 700 }}>PLATFORM</span>
                  </div>
                  <div style={{ padding: 12 }}>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 700 }}>{b.name}</div>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2 }}>{b.industry} · {b.mappedMerchants} merchant</div>
                    <button style={{ width: "100%", marginTop: 10, padding: "6px 12px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, borderRadius: 4, cursor: "pointer" }}>+ Mapping</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { ASimpleOnboardingScreen, ASimpleMerchantOnbScreen, AMerchantBrandsMgmtPanel });
