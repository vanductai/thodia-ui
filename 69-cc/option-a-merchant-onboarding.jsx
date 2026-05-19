// Option A — Merchant onboarding flow (desktop + mobile).
// 8 steps: Welcome → Company → GPKD/MST → Người đại diện KYC →
//          Brands setup → Locations bulk → Agents invite → Plan & launch

const MERCHANT_ONB_STEPS = [
  { id: "welcome", label: "Loại doanh nghiệp", short: "01" },
  { id: "company", label: "Thông tin doanh nghiệp", short: "02" },
  { id: "legal", label: "GPKD & MST", short: "03" },
  { id: "rep", label: "Người đại diện · KYC", short: "04" },
  { id: "brands", label: "Brands của bạn", short: "05" },
  { id: "locations", label: "Locations", short: "06" },
  { id: "agents", label: "Mời agents", short: "07" },
  { id: "plan", label: "Gói & launch", short: "08" },
];

function useMerchantOnbState() {
  const [data, setData] = React.useState({
    businessType: "company", // company | household | foreign
    companyName: "Công ty Cổ phần Thiên Long Group",
    tradingName: "Thiên Long",
    industry: "fnb",
    taxId: "0312485***",
    gpkdNumber: "0312485***",
    gpkdIssuedAt: "12/04/2018",
    gpkdIssuer: "Sở KH&ĐT TP.HCM",
    gpkdFile: true,
    repName: "Nguyễn Thiên Long",
    repTitle: "Tổng Giám đốc",
    repCccd: "079085xxxxxx",
    repKycFront: true,
    repKycBack: true,
    repSelfie: false,
    brandStrategy: "single", // single | multi | platform-mapping
    brands: [
      { name: "Thiên Long Coffee", industry: "F&B", verified: true },
      { name: "Thiên Long Express", industry: "F&B", verified: false },
      { name: "Vinhomes", industry: "BĐS", verified: false },
    ],
    locationsCount: 4,
    invitedAgents: ["agent1@email.vn", "agent2@email.vn"],
    plan: "growth",
  });
  return [data, patch => setData(d => ({ ...d, ...patch }))];
}

function AMerchantOnbScreen({ onBack, initialStep = 0 }) {
  const [stepIdx, setStepIdx] = React.useState(initialStep);
  const [data, update] = useMerchantOnbState();
  const step = MERCHANT_ONB_STEPS[stepIdx];
  const progress = ((stepIdx + 1) / MERCHANT_ONB_STEPS.length) * 100;

  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", background: A_TOKENS.bg }}>
      <div style={{ padding: "14px 28px", borderBottom: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={onBack} style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 12, cursor: "pointer", padding: 0 }}>← Thoát</button>
          <div style={{ width: 1, height: 14, background: A_TOKENS.border }} />
          <div>
            <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1 }}>MERCHANT · ONBOARDING</div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, color: A_TOKENS.text, marginTop: 2 }}>Đăng ký doanh nghiệp lên Thodia</div>
          </div>
        </div>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text2 }}>Bước {stepIdx + 1} / {MERCHANT_ONB_STEPS.length} · ~ 15 phút</div>
      </div>

      <div style={{ padding: "24px 28px", display: "grid", gridTemplateColumns: "260px 1fr 320px", gap: 20, alignItems: "start" }}>
        {/* Stepper */}
        <div style={{ position: "sticky", top: 16 }}>
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>TIẾN TRÌNH</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ flex: 1, height: 4, background: "#F5F5F4", borderRadius: 2, overflow: "hidden" }}>
                <div style={{ width: `${progress}%`, height: "100%", background: A_TOKENS.accent, transition: "width .3s ease" }} />
              </div>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text2, fontWeight: 600 }}>{Math.round(progress)}%</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {MERCHANT_ONB_STEPS.map((s, i) => (
              <button key={s.id} onClick={() => i <= stepIdx && setStepIdx(i)} disabled={i > stepIdx} style={{
                display: "flex", gap: 12, alignItems: "center", padding: "10px 12px", borderRadius: 6,
                border: "none", textAlign: "left", background: i === stepIdx ? A_TOKENS.accentSoft : "transparent",
                cursor: i <= stepIdx ? "pointer" : "default", opacity: i > stepIdx ? 0.5 : 1,
              }}>
                <span style={{
                  width: 24, height: 24, borderRadius: 12, flexShrink: 0,
                  background: i < stepIdx ? A_TOKENS.green : i === stepIdx ? A_TOKENS.accent : A_TOKENS.surface,
                  border: i > stepIdx ? `1px solid ${A_TOKENS.border}` : "none",
                  color: i <= stepIdx ? "#fff" : A_TOKENS.text3,
                  fontFamily: A_TOKENS.mono, fontSize: 10, fontWeight: 700,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>{i < stepIdx ? <ACheck size={11}/> : s.short}</span>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: i === stepIdx ? 600 : 500, color: i === stepIdx ? A_TOKENS.accent : A_TOKENS.text }}>{s.label}</span>
              </button>
            ))}
          </div>
          <div style={{ marginTop: 18, padding: 12, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6 }}>
            <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>SAU KHI XÁC MINH</div>
            <ul style={{ margin: 0, paddingLeft: 16, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, lineHeight: 1.7 }}>
              <li>Workspace merchant được tạo</li>
              <li>Brand & location đăng schema chuẩn</li>
              <li>Agents nhận invite tự onboard</li>
              <li>Dashboard tổng quan sẵn sàng</li>
            </ul>
          </div>
        </div>

        {/* Body */}
        <div style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 10, padding: 28, minHeight: 460 }}>
          {step.id === "welcome" && <AMOnbWelcome data={data} update={update} />}
          {step.id === "company" && <AMOnbCompany data={data} update={update} />}
          {step.id === "legal" && <AMOnbLegal data={data} update={update} />}
          {step.id === "rep" && <AMOnbRep data={data} update={update} />}
          {step.id === "brands" && <AMOnbBrands data={data} update={update} />}
          {step.id === "locations" && <AMOnbLocations data={data} update={update} />}
          {step.id === "agents" && <AMOnbAgents data={data} update={update} />}
          {step.id === "plan" && <AMOnbPlan data={data} update={update} />}

          <div style={{ marginTop: 32, paddingTop: 18, borderTop: `1px solid ${A_TOKENS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <button onClick={() => setStepIdx(s => Math.max(0, s - 1))} disabled={stepIdx === 0} style={{ padding: "8px 14px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500, borderRadius: 5, cursor: stepIdx === 0 ? "default" : "pointer", opacity: stepIdx === 0 ? 0.4 : 1 }}>← Bước trước</button>
            <button style={{ padding: "8px 14px", border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 12, cursor: "pointer" }}>Lưu nháp · Tiếp tục sau</button>
            <button onClick={() => setStepIdx(s => Math.min(s + 1, MERCHANT_ONB_STEPS.length - 1))} style={{ padding: "10px 20px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>{stepIdx === MERCHANT_ONB_STEPS.length - 1 ? "Hoàn tất & launch workspace" : "Tiếp tục →"}</button>
          </div>
        </div>

        {/* Live preview */}
        <div style={{ position: "sticky", top: 16 }}>
          <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>XEM TRƯỚC WORKSPACE</div>
          <AMOnbPreview data={data} stepIdx={stepIdx} />
        </div>
      </div>
    </div>
  );
}

// ─── Step components ──────────────────────────────────────────────
function AMOnbHeader({ kicker, title, sub }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.accent, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>{kicker}</div>
      <h2 style={{ margin: "0 0 6px", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>{title}</h2>
      <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, lineHeight: 1.6 }}>{sub}</p>
    </div>
  );
}

function AMOnbWelcome({ data, update }) {
  return (
    <>
      <AMOnbHeader kicker="BƯỚC 1 / 8" title="Loại doanh nghiệp của bạn?" sub="Quy định pháp lý tại Việt Nam phân biệt 3 loại — Thodia có flow KYC riêng cho từng loại." />
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {[
          ["company", "Doanh nghiệp / Công ty", "CTCP, TNHH, MTV... có MST + GPKD do Sở KH&ĐT cấp.", "🏢"],
          ["household", "Hộ kinh doanh cá thể", "Có GPKD do UBND quận/huyện cấp · MST cá nhân.", "🏠"],
          ["foreign", "Doanh nghiệp FDI / nước ngoài", "Có Giấy chứng nhận đầu tư + chi nhánh tại VN.", "🌏"],
        ].map(([k, t, d, icon]) => (
          <label key={k} style={{ display: "flex", gap: 14, padding: 16, border: `1.5px solid ${data.businessType === k ? A_TOKENS.accent : A_TOKENS.border}`, borderRadius: 8, cursor: "pointer", background: data.businessType === k ? A_TOKENS.accentSoft : A_TOKENS.surface }}>
            <input type="radio" checked={data.businessType === k} onChange={() => update({ businessType: k })} style={{ accentColor: A_TOKENS.accent, marginTop: 2 }} />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 18 }}>{icon}</span>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600 }}>{t}</span>
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.6 }}>{d}</div>
            </div>
          </label>
        ))}
      </div>
      <div style={{ marginTop: 22, padding: 14, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6 }}>
        <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 8 }}>Cần chuẩn bị:</div>
        <ul style={{ margin: 0, paddingLeft: 18, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.7 }}>
          <li>GPKD bản scan (PDF/JPG)</li>
          <li>MST doanh nghiệp</li>
          <li>CCCD người đại diện pháp lý + selfie</li>
          <li>Logo & ảnh brand (nếu có) · sẽ thêm sau cũng được</li>
        </ul>
      </div>
    </>
  );
}

function AMOnbCompany({ data, update }) {
  return (
    <>
      <AMOnbHeader kicker="BƯỚC 2 / 8" title="Thông tin doanh nghiệp" sub="Theo Schema.org Organization · sẽ hiển thị trên brand hub public." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <AOnbField label="Tên đầy đủ pháp lý" required hint="Theo GPKD"><AOnbInput value={data.companyName} onChange={e => update({ companyName: e.target.value })} /></AOnbField>
        <AOnbField label="Tên thương mại (alternateName)" hint="Tên gọi tắt khách quen biết"><AOnbInput value={data.tradingName} onChange={e => update({ tradingName: e.target.value })} /></AOnbField>
        <AOnbField label="Ngành nghề chính" required>
          <select value={data.industry} onChange={e => update({ industry: e.target.value })} style={{ width: "100%", boxSizing: "border-box", height: 38, padding: "0 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, background: A_TOKENS.surface }}>
            <option value="bds">Bất động sản</option>
            <option value="baohiem">Bảo hiểm</option>
            <option value="fnb">F&B / Nhà hàng</option>
            <option value="taichinh">Tài chính / Đầu tư</option>
            <option value="education">Giáo dục</option>
            <option value="beauty">Làm đẹp & Spa</option>
            <option value="other">Khác</option>
          </select>
        </AOnbField>
        <AOnbField label="Năm thành lập" required><AOnbInput value="2018" mono /></AOnbField>
        <AOnbField label="Email doanh nghiệp" required hint="Sẽ verify OTP"><AOnbInput value="contact@thienlong.vn" /></AOnbField>
        <AOnbField label="Hotline / Tổng đài"><AOnbInput value="1900 1234" mono /></AOnbField>
      </div>
      <AOnbField label="Logo / brand mark" hint="JPG/PNG · ≥ 400×400 · nền trong suốt nếu có">
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{ width: 64, height: 64, borderRadius: 8, background: "#FAFAF9", border: `1px dashed ${A_TOKENS.borderStrong}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>LOGO</div>
          <button style={{ padding: "8px 14px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, borderRadius: 5, cursor: "pointer" }}>Upload logo</button>
          <span style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>Có thể bỏ qua · thêm sau</span>
        </div>
      </AOnbField>
    </>
  );
}

function AMOnbLegal({ data, update }) {
  return (
    <>
      <AMOnbHeader kicker="BƯỚC 3 / 8" title="Giấy phép kinh doanh & MST" sub="Thodia cross-check tự động với Cổng thông tin doanh nghiệp quốc gia. Nếu khớp 100% được duyệt nhanh trong 1 giờ." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <AOnbField label="Mã số thuế (MST)" required hint="10-13 chữ số">
          <AOnbInput value={data.taxId} onChange={e => update({ taxId: e.target.value })} mono />
        </AOnbField>
        <AOnbField label="Số GPKD" required hint="Khớp với MST">
          <AOnbInput value={data.gpkdNumber} mono />
        </AOnbField>
        <AOnbField label="Ngày cấp" required>
          <AOnbInput value={data.gpkdIssuedAt} mono />
        </AOnbField>
        <AOnbField label="Cơ quan cấp" required>
          <AOnbInput value={data.gpkdIssuer} />
        </AOnbField>
      </div>
      <AOnbField label="Đã xác minh tự động" hint="API Cổng thông tin doanh nghiệp">
        <div style={{ padding: "12px 14px", background: A_TOKENS.greenSoft, border: "1px solid #BBF7D0", borderRadius: 5, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ color: A_TOKENS.green }}><ACheck size={16}/></span>
          <div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.green }}>Khớp 100% với CSDL quốc gia</div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.green, marginTop: 2 }}>{data.companyName} · {data.taxId} · Trạng thái: Đang hoạt động</div>
          </div>
        </div>
      </AOnbField>
      <AOnbField label="Scan GPKD đầy đủ (bản chính)" required hint="PDF có dấu công chứng OR JPG rõ nét cả con dấu">
        <AOnbUpload done={data.gpkdFile} label="Tải lên GPKD" hint="PDF / JPG · ≤ 10MB · có dấu mộc đỏ" />
      </AOnbField>
    </>
  );
}

function AMOnbRep({ data, update }) {
  return (
    <>
      <AMOnbHeader kicker="BƯỚC 4 / 8" title="Người đại diện pháp luật" sub="Người này sẽ là Owner đầu tiên của workspace. Có thể chuyển quyền sau khi launch." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <AOnbField label="Họ tên đầy đủ" required hint="Khớp CCCD"><AOnbInput value={data.repName} onChange={e => update({ repName: e.target.value })} /></AOnbField>
        <AOnbField label="Chức vụ" required><AOnbInput value={data.repTitle} onChange={e => update({ repTitle: e.target.value })} /></AOnbField>
        <AOnbField label="Số CCCD" required hint="Sẽ verify VNeID"><AOnbInput value={data.repCccd} onChange={e => update({ repCccd: e.target.value })} mono /></AOnbField>
        <AOnbField label="Email cá nhân" required hint="Sẽ là email login workspace"><AOnbInput value="long.nguyen@thienlong.vn" /></AOnbField>
      </div>
      <AOnbField label="CCCD người đại diện" required>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <AOnbUpload done={data.repKycFront} label="Mặt trước" hint="≤ 5MB" />
          <AOnbUpload done={data.repKycBack} label="Mặt sau" hint="≤ 5MB" />
        </div>
      </AOnbField>
      <AOnbField label="Selfie người đại diện cầm CCCD" required hint="Chống giả mạo · 1 phút">
        <AOnbUpload done={data.repSelfie} label="Bấm để mở camera" hint="Nhìn thẳng · không che mặt" kind="selfie" />
      </AOnbField>
      <div style={{ padding: 12, background: A_TOKENS.accentSoft, border: "1px solid #BFDBFE", borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.accent, lineHeight: 1.55 }}>
        🔒 <strong>Quyền riêng tư:</strong> CCCD chỉ dùng để xác minh. Số CCCD KHÔNG hiển thị public. Workspace của bạn chỉ thấy badge "KYC verified".
      </div>
    </>
  );
}

function AMOnbBrands({ data, update }) {
  const updateBrand = (i, patch) => {
    const next = data.brands.slice();
    next[i] = { ...next[i], ...patch };
    update({ brands: next });
  };
  const removeBrand = (i) => update({ brands: data.brands.filter((_, idx) => idx !== i) });

  // Conflict detection: nếu merchant đặt tên trùng với platform brand
  const platformBrandNames = Object.values(PLATFORM_BRANDS).map(b => b.name.toLowerCase());
  const checkConflict = (name) => platformBrandNames.find(pn => pn === name.toLowerCase());

  const [mappedPlatform, setMappedPlatform] = React.useState(["vinhomes"]);
  const togglePlatform = (id) => setMappedPlatform(m => m.includes(id) ? m.filter(x => x !== id) : [...m, id]);

  return (
    <>
      <AMOnbHeader
        kicker="BƯỚC 5 / 8"
        title="Brands · Platform & Riêng"
        sub="Brands của platform Thodia đã sẵn sàng cho mọi merchant — chỉ cần tick để mapping. Bên cạnh đó bạn có thể tạo brands riêng (nếu chưa tồn tại trên platform)." />

      {/* Section 1: Platform brands · default available */}
      <AOnbField label="Brands có sẵn từ platform" hint="Thodia maintain · tick để bán/phân phối · không cần xác minh">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {Object.values(PLATFORM_BRANDS).map(b => {
            const checked = mappedPlatform.includes(b.id);
            return (
              <label key={b.id} style={{
                display: "flex", gap: 10, padding: 12, alignItems: "center",
                border: `1.5px solid ${checked ? A_TOKENS.accent : A_TOKENS.border}`, borderRadius: 6, cursor: "pointer",
                background: checked ? A_TOKENS.accentSoft : "transparent",
              }}>
                <input type="checkbox" checked={checked} onChange={() => togglePlatform(b.id)} style={{ accentColor: A_TOKENS.accent }} />
                <div style={{ width: 40, height: 40, borderRadius: 6, background: b.cover, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 700, color: A_TOKENS.text }}>{b.name}</span>
                    <ABadge kind="license">PLATFORM</ABadge>
                  </div>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2 }}>{b.industry} · {b.mappedMerchants} merchant đã mapping · {fmtNum(b.products)} SP</div>
                </div>
                <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, letterSpacing: 0.5 }}>{b.ownership === "platform" ? "MAPPING FREE" : ""}</span>
              </label>
            );
          })}
          <button style={{ padding: "10px 14px", border: `1.5px dashed ${A_TOKENS.borderStrong}`, background: "#FAFAF9", color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, borderRadius: 6, cursor: "pointer" }}>
            🔍 Tìm thêm platform brand (Samsung · Honda · Masan...) →
          </button>
        </div>
      </AOnbField>

      <div style={{ padding: 12, background: A_TOKENS.accentSoft, border: "1px solid #BFDBFE", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.accent, lineHeight: 1.6, marginBottom: 18 }}>
        💡 <strong>Mapping platform brand:</strong> Mọi merchant đều có thể mapping miễn phí. Dữ liệu brand (logo, mô tả, history) thống nhất do Thodia maintain — bạn chỉ thêm sản phẩm/agent vào sau.
      </div>

      {/* Section 2: Merchant's own brands */}
      <AOnbField label="Brands riêng của bạn" hint="Brand do bạn tự tạo & quản lý. Có thể bỏ qua nếu chỉ bán platform brand.">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {data.brands.map((b, i) => {
            const conflict = checkConflict(b.name);
            return (
              <div key={i} style={{ padding: 12, border: `1px solid ${conflict ? A_TOKENS.rose : A_TOKENS.border}`, borderRadius: 6, background: conflict ? "#FEF2F2" : A_TOKENS.surface }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 6, background: "linear-gradient(135deg, #b8451e, #d97706)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 16, flexShrink: 0 }}>{b.name.charAt(0) || "?"}</div>
                  <input value={b.name} onChange={e => updateBrand(i, { name: e.target.value })} placeholder="Tên brand" style={{ flex: 1, height: 34, padding: "0 10px", border: `1px solid ${conflict ? A_TOKENS.rose : A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none" }} />
                  <select value={b.industry} onChange={e => updateBrand(i, { industry: e.target.value })} style={{ width: 140, height: 34, padding: "0 8px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, background: A_TOKENS.surface }}>
                    <option>F&B</option>
                    <option>BĐS</option>
                    <option>Bảo hiểm</option>
                    <option>Tài chính</option>
                    <option>Công nghệ</option>
                    <option>Ô tô</option>
                  </select>
                  <button onClick={() => removeBrand(i)} style={{ width: 30, height: 30, padding: 0, border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 14, borderRadius: 5, cursor: "pointer" }} title="Xóa">×</button>
                </div>
                {conflict && (
                  <div style={{ marginTop: 8, padding: "8px 10px", background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 4, display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <span style={{ fontSize: 14, flexShrink: 0 }}>⛔</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.rose }}>Tên này đã tồn tại trên platform</div>
                      <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.rose, marginTop: 2, lineHeight: 1.5 }}>
                        <strong>{conflict.charAt(0).toUpperCase() + conflict.slice(1)}</strong> đã được Thodia maintain làm platform brand. Bạn không được tạo brand riêng trùng tên — thay vào đó, tick mapping ở phần trên.
                      </div>
                      <button style={{ marginTop: 6, padding: "4px 10px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, borderRadius: 4, cursor: "pointer" }}>↑ Mapping vào platform brand này</button>
                    </div>
                  </div>
                )}
                {!conflict && b.name && (
                  <div style={{ marginTop: 6, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>thodia.vn/b/{b.name.toLowerCase().replace(/\s/g, "-")}</span>
                    <ABadge kind={b.verified ? "verified" : "neutral"}>{b.verified ? "Sẽ verify schema" : "Chờ duyệt"}</ABadge>
                  </div>
                )}
              </div>
            );
          })}
          <button onClick={() => update({ brands: [...data.brands, { name: "", industry: "F&B", verified: false }] })} style={{ padding: "10px 14px", border: `1.5px dashed ${A_TOKENS.borderStrong}`, background: "#FAFAF9", color: A_TOKENS.text, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, borderRadius: 6, cursor: "pointer" }}>+ Thêm brand riêng</button>
        </div>
      </AOnbField>

      {/* Platform-side rule explainer */}
      <div style={{ padding: 12, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, lineHeight: 1.65 }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>QUY TẮC PLATFORM</div>
        Nếu sau khi brand riêng của bạn launch, Thodia tạo platform brand trùng tên (vd: Samsung được promote từ tổng hợp request), platform sẽ <strong>disable brand riêng</strong> của bạn và <strong>tự động link</strong> các sản phẩm/agent về platform brand chung. Bạn nhận thông báo trước 30 ngày để chuẩn bị migration.
      </div>
    </>
  );
}

function AMOnbLocations({ data, update }) {
  return (
    <>
      <AMOnbHeader kicker="BƯỚC 6 / 8" title="Đăng ký các địa điểm" sub="Mỗi chi nhánh / cửa hàng = 1 location. Thodia tạo schema LocalBusiness chuẩn cho từng cái." />
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 14 }}>
        {[
          ["Thiên Long Coffee · Hoàn Kiếm", "28 Hàng Bè, Q. Hoàn Kiếm, Hà Nội"],
          ["Thiên Long Coffee · Bến Thành", "142 Lê Lợi, Q.1, TP.HCM"],
          ["Thiên Long Express · Q.7", "182 Nguyễn Văn Linh, Q.7, TP.HCM"],
          ["Thiên Long Coffee · Đà Nẵng", "84 Bạch Đằng, Q. Hải Châu, Đà Nẵng"],
        ].map(([n, a], i) => (
          <div key={i} style={{ display: "flex", gap: 12, padding: 12, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, alignItems: "center" }}>
            <span style={{ width: 28, height: 28, borderRadius: 14, background: A_TOKENS.green, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><ACheck size={13}/></span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600 }}>{n}</div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2 }}>📍 {a}</div>
            </div>
            <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>10.7717°N, 106.6986°E</div>
            <button style={{ padding: "4px 10px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text, borderRadius: 4, cursor: "pointer" }}>Sửa</button>
          </div>
        ))}
        <button style={{ padding: "10px 14px", border: `1.5px dashed ${A_TOKENS.borderStrong}`, background: "#FAFAF9", color: A_TOKENS.text, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, borderRadius: 6, cursor: "pointer" }}>+ Thêm location</button>
      </div>
      <div style={{ padding: 12, background: A_TOKENS.accentSoft, border: "1px solid #BFDBFE", borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.accent, lineHeight: 1.55 }}>
        💡 <strong>Bulk import:</strong> Nếu có hơn 20 locations, dùng CSV import. Mỗi dòng: tên, địa chỉ, brand, giờ mở cửa. Hệ thống auto-tạo schema + map pin.
      </div>
      <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
        <button style={{ padding: "8px 14px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, borderRadius: 5, cursor: "pointer" }}>📥 Tải CSV template</button>
        <button style={{ padding: "8px 14px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, borderRadius: 5, cursor: "pointer" }}>📤 Upload CSV</button>
      </div>
    </>
  );
}

function AMOnbAgents({ data, update }) {
  return (
    <>
      <AMOnbHeader kicker="BƯỚC 7 / 8" title="Mời agents vào workspace" sub="Gửi link onboarding tới các sales agents. Họ sẽ tự KYC + tạo profile (tương tự flow agent onboarding). Có thể bỏ qua nếu muốn làm sau." />
      <AOnbField label="Email các agents (mỗi dòng 1 email)" hint="Tối đa 50 emails mỗi lần">
        <textarea defaultValue={data.invitedAgents.join("\n")} style={{ width: "100%", boxSizing: "border-box", minHeight: 110, padding: 12, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text, outline: "none", resize: "vertical" }} />
      </AOnbField>
      <AOnbField label="Vai trò mặc định khi join">
        <select style={{ width: "100%", boxSizing: "border-box", height: 38, padding: "0 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, background: A_TOKENS.surface }}>
          <option>Agent (sales · không quản lý)</option>
          <option>Senior Agent (xem báo cáo team)</option>
          <option>Manager (quản lý team)</option>
        </select>
      </AOnbField>
      <AOnbField label="Nội dung lời mời" hint="Cá nhân hóa giúp tỷ lệ accept cao hơn">
        <textarea defaultValue="Em kính mời anh/chị tham gia workspace Thiên Long Group trên Thodia. Sau khi join, anh/chị tự KYC + thiết lập profile theo flow. Có gì hỗ trợ trực tiếp em qua Zalo 0903.xxx." style={{ width: "100%", boxSizing: "border-box", minHeight: 80, padding: 12, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none", resize: "vertical" }} />
      </AOnbField>
    </>
  );
}

function AMOnbPlan({ data }) {
  const [picked, setPicked] = React.useState(data.plan);
  return (
    <>
      <AMOnbHeader kicker="BƯỚC 8 / 8" title="Chọn gói & launch workspace" sub="Trial 30 ngày miễn phí cho mọi gói. Có thể thay đổi sau." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 18 }}>
        {[
          { id: "starter", name: "Starter", price: 0, sub: "Miễn phí mãi mãi", features: ["1 brand · 3 locations · 5 agents", "Schema chuẩn Google", "Q&A · Posts cơ bản", "Reviews moderation"] },
          { id: "growth", name: "Growth", price: 990, sub: "Phổ biến nhất", popular: true, features: ["3 brand · 20 locations · 50 agents", "+ Mọi tính năng Starter", "+ AI fraud detection", "+ Bulk CSV import", "+ Order management"] },
          { id: "enterprise", name: "Enterprise", price: 4900, sub: "Liên hệ", features: ["Không giới hạn brand/loc/agent", "+ Mọi tính năng Growth", "+ API tích hợp ERP", "+ Custom subdomain (yourbrand.thodia.vn)", "+ Dedicated CSM", "+ SLA 99.9%"] },
        ].map(p => (
          <label key={p.id} style={{
            padding: 16, border: `2px solid ${picked === p.id ? A_TOKENS.accent : A_TOKENS.border}`, borderRadius: 8, cursor: "pointer",
            background: picked === p.id ? A_TOKENS.accentSoft : A_TOKENS.surface, position: "relative",
          }}>
            {p.popular && <div style={{ position: "absolute", top: -10, left: "50%", transform: "translateX(-50%)", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.mono, fontSize: 9, fontWeight: 700, letterSpacing: 1, padding: "3px 10px", borderRadius: 100 }}>★ KHUYÊN DÙNG</div>}
            <input type="radio" checked={picked === p.id} onChange={() => setPicked(p.id)} style={{ accentColor: A_TOKENS.accent }} />
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, marginTop: 10 }}>{p.name}</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 6 }}>
              <span style={{ fontFamily: A_TOKENS.font, fontSize: 28, fontWeight: 700, letterSpacing: -0.6 }}>{p.price === 0 ? "₫0" : `₫${p.price}k`}</span>
              {p.price > 0 && <span style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>/ tháng</span>}
            </div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, marginTop: 4 }}>{p.sub}</div>
            <ul style={{ margin: "14px 0 0", paddingLeft: 0, listStyle: "none", fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, lineHeight: 1.7 }}>
              {p.features.map(f => (
                <li key={f} style={{ display: "flex", gap: 6, alignItems: "flex-start", padding: "3px 0" }}>
                  <span style={{ color: A_TOKENS.green, flexShrink: 0, marginTop: 2 }}><ACheck size={11}/></span>{f}
                </li>
              ))}
            </ul>
          </label>
        ))}
      </div>
      <label style={{ display: "flex", gap: 10, padding: 12, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, cursor: "pointer" }}>
        <input type="checkbox" defaultChecked style={{ accentColor: A_TOKENS.accent, marginTop: 2 }} />
        <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.55 }}>Tôi đồng ý <a style={{ color: A_TOKENS.accent }}>Điều khoản merchant</a> và <a style={{ color: A_TOKENS.accent }}>Chính sách hoa hồng platform</a>. Sẽ được hệ thống xác minh tự động trong 1-2 giờ.</span>
      </label>
    </>
  );
}

function AMOnbPreview({ data, stepIdx }) {
  return (
    <div style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, padding: 14 }}>
      <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 10 }}>WORKSPACE SẼ ĐƯỢC TẠO</div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 14 }}>
        <div style={{ width: 40, height: 40, borderRadius: 6, background: "#b8451e", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 14 }}>{data.tradingName.split(" ").map(w => w[0]).slice(0, 2).join("")}</div>
        <div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 700, color: A_TOKENS.text }}>{data.tradingName}</div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>workspace · F&B</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: A_TOKENS.font, fontSize: 11 }}>
        {[
          ["MST", data.taxId, stepIdx >= 2],
          ["GPKD", data.gpkdNumber, stepIdx >= 2],
          ["Đại diện", data.repName + " · " + data.repTitle, stepIdx >= 3],
          ["KYC", stepIdx >= 3 ? "Đã verify ✓" : "Chờ", stepIdx >= 3],
          ["Brands", data.brands.length + " brand(s)", stepIdx >= 4],
          ["Locations", data.locationsCount + " chi nhánh", stepIdx >= 5],
          ["Agents", data.invitedAgents.length + " đã mời", stepIdx >= 6],
        ].map(([k, v, done]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: A_TOKENS.text3 }}>{k}</span>
            <span style={{ color: done ? A_TOKENS.text : A_TOKENS.text3, fontFamily: A_TOKENS.mono, fontSize: 10, fontWeight: done ? 500 : 400 }}>{done ? v : "—"}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 14, padding: 10, background: "#FAFAF9", borderRadius: 5 }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, lineHeight: 1.55 }}>
          @id: thodia.vn/m/{data.tradingName.toLowerCase().replace(/\s/g, "")}
          <br/>@type: Organization
          <br/>verifyStatus: {stepIdx >= 7 ? "approved" : "pending"}
        </div>
      </div>
    </div>
  );
}

// ─── Mobile · Merchant onboarding (compact) ───────────────────────
function AMMerchantOnbScreen({ onBack, initialStep = 0 }) {
  const [stepIdx, setStepIdx] = React.useState(initialStep);
  const step = MERCHANT_ONB_STEPS[stepIdx];
  const progress = ((stepIdx + 1) / MERCHANT_ONB_STEPS.length) * 100;
  return (
    <>
      <AMTopBar onBack={stepIdx === 0 ? onBack : () => setStepIdx(s => s - 1)} title={`Đăng ký · ${stepIdx + 1}/${MERCHANT_ONB_STEPS.length}`} />
      <div style={{ height: 3, background: "#F5F5F4" }}>
        <div style={{ width: `${progress}%`, height: "100%", background: A_TOKENS.accent }} />
      </div>
      <div className="scroll-y" style={{ flex: 1, overflowY: "auto", background: A_TOKENS.bg, padding: 14 }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.accent, fontWeight: 600, letterSpacing: 1, marginBottom: 4 }}>BƯỚC {stepIdx + 1} · {step.short}</div>
        <h2 style={{ margin: "0 0 8px", fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3 }}>{step.label}</h2>
        <div style={{ padding: 14, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8 }}>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, lineHeight: 1.55 }}>
            {step.id === "welcome" && "Chọn loại doanh nghiệp: Công ty / Hộ kinh doanh / FDI."}
            {step.id === "company" && "Điền tên pháp lý, tên thương mại, ngành nghề, năm thành lập."}
            {step.id === "legal" && "Nhập MST + GPKD, scan giấy phép. Cross-check tự động."}
            {step.id === "rep" && "KYC người đại diện · CCCD + selfie."}
            {step.id === "brands" && "Chọn chiến lược: 1 brand · nhiều brand · platform mapping."}
            {step.id === "locations" && "Thêm các chi nhánh / cửa hàng."}
            {step.id === "agents" && "Gửi invite cho agents qua email."}
            {step.id === "plan" && "Chọn gói Starter/Growth/Enterprise · trial 30 ngày."}
          </div>
        </div>
      </div>
      <div style={{ padding: 10, background: A_TOKENS.surface, borderTop: `1px solid ${A_TOKENS.border}`, display: "flex", gap: 8 }}>
        {stepIdx > 0 && <button onClick={() => setStepIdx(s => s - 1)} style={{ flex: 1, height: 42, background: A_TOKENS.surface, color: A_TOKENS.text, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500 }}>← Lùi</button>}
        <button onClick={() => setStepIdx(s => Math.min(s + 1, MERCHANT_ONB_STEPS.length - 1))} style={{ flex: 2, height: 42, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600 }}>{stepIdx === MERCHANT_ONB_STEPS.length - 1 ? "Launch" : "Tiếp tục →"}</button>
      </div>
    </>
  );
}

Object.assign(window, { AMerchantOnbScreen, AMMerchantOnbScreen, MERCHANT_ONB_STEPS });
