// Option A — Agent onboarding flow (desktop + mobile).
// 6-step self-onboarding: Welcome → Identity → KYC → License → Brand → Profile → Review

const ONBOARDING_STEPS = [
  { id: "welcome", label: "Bắt đầu", short: "01" },
  { id: "identity", label: "Thông tin cá nhân", short: "02" },
  { id: "kyc", label: "Xác minh CCCD", short: "03" },
  { id: "license", label: "Giấy phép hành nghề", short: "04" },
  { id: "brand", label: "Liên kết thương hiệu", short: "05" },
  { id: "profile", label: "Hoàn thiện hồ sơ", short: "06" },
  { id: "review", label: "Xem lại & gửi", short: "07" },
];

// ─── Step content factory ─────────────────────────────────────────
function useOnboardingState() {
  const [data, setData] = React.useState({
    accountType: "agent-with-brand", // agent-with-brand | freelance
    name: "Phạm Quốc Toàn",
    dob: "12/08/1992",
    phone: "0903 xxx 4128",
    email: "toan.pham@gmail.com",
    cccd: "079092xxxxxx",
    cccdFront: true,
    cccdBack: true,
    selfie: false,
    licenseType: "bds",
    licenseNumber: "BĐS-2024-08412",
    licenseIssuer: "Bộ Xây dựng",
    licenseExpiry: "08/2027",
    licenseFile: false,
    brandRequest: "nhatot",
    specialty: ["Căn hộ cao cấp"],
    cities: ["TP. Hồ Chí Minh"],
    languages: ["Tiếng Việt"],
    bio: "",
  });
  const update = (patch) => setData(d => ({ ...d, ...patch }));
  return [data, update];
}

// ─── Desktop · Onboarding shell ───────────────────────────────────
function AOnboardingScreen({ onBack, initialStep = 0 }) {
  const [stepIdx, setStepIdx] = React.useState(initialStep);
  const [data, update] = useOnboardingState();
  const step = ONBOARDING_STEPS[stepIdx];
  const progress = ((stepIdx + 1) / ONBOARDING_STEPS.length) * 100;

  const goNext = () => setStepIdx(s => Math.min(s + 1, ONBOARDING_STEPS.length - 1));
  const goBack = () => setStepIdx(s => Math.max(s - 1, 0));

  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", background: A_TOKENS.bg }}>
      <div style={{ padding: "14px 28px", borderBottom: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={onBack} style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 12, cursor: "pointer", padding: 0 }}>← Thoát</button>
          <div style={{ width: 1, height: 14, background: A_TOKENS.border }} />
          <div>
            <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1 }}>SALES AGENT · SELF-ONBOARDING</div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, color: A_TOKENS.text, marginTop: 2 }}>Đăng ký tài khoản Thodia</div>
          </div>
        </div>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text2 }}>Bước {stepIdx + 1} / {ONBOARDING_STEPS.length} · ~ 8 phút</div>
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
            {ONBOARDING_STEPS.map((s, i) => (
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
                  fontFamily: A_TOKENS.mono, fontSize: 10, fontWeight: 700, letterSpacing: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>{i < stepIdx ? <ACheck size={11}/> : s.short}</span>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: i === stepIdx ? 600 : 500, color: i === stepIdx ? A_TOKENS.accent : A_TOKENS.text }}>{s.label}</span>
              </button>
            ))}
          </div>
          <div style={{ marginTop: 18, padding: 12, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6 }}>
            <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>HỖ TRỢ</div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, lineHeight: 1.55 }}>
              Bị kẹt? Liên hệ <span style={{ color: A_TOKENS.accent, fontWeight: 500 }}>support@thodia.vn</span> hoặc hotline <span style={{ fontFamily: A_TOKENS.mono }}>1900 8324</span>.
            </div>
          </div>
        </div>

        {/* Step body */}
        <div style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 10, padding: 28, minHeight: 460 }}>
          {step.id === "welcome" && <AOnbWelcome data={data} update={update} />}
          {step.id === "identity" && <AOnbIdentity data={data} update={update} />}
          {step.id === "kyc" && <AOnbKYC data={data} update={update} />}
          {step.id === "license" && <AOnbLicense data={data} update={update} />}
          {step.id === "brand" && <AOnbBrand data={data} update={update} />}
          {step.id === "profile" && <AOnbProfile data={data} update={update} />}
          {step.id === "review" && <AOnbReview data={data} />}

          <div style={{ marginTop: 32, paddingTop: 18, borderTop: `1px solid ${A_TOKENS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <button onClick={goBack} disabled={stepIdx === 0} style={{ padding: "8px 14px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500, borderRadius: 5, cursor: stepIdx === 0 ? "default" : "pointer", opacity: stepIdx === 0 ? 0.4 : 1 }}>← Bước trước</button>
            <button style={{ padding: "8px 14px", border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 12, cursor: "pointer" }}>Lưu nháp & thoát</button>
            <button onClick={goNext} style={{ padding: "10px 20px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>{stepIdx === ONBOARDING_STEPS.length - 1 ? "Gửi & chờ xác minh" : "Tiếp tục →"}</button>
          </div>
        </div>

        {/* Live preview */}
        <div style={{ position: "sticky", top: 16 }}>
          <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>XEM TRƯỚC HỒ SƠ</div>
          <AOnbPreview data={data} />
        </div>
      </div>
    </div>
  );
}

// ─── Step components ──────────────────────────────────────────────
function AOnbHeader({ kicker, title, sub }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.accent, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>{kicker}</div>
      <h2 style={{ margin: "0 0 6px", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>{title}</h2>
      <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, lineHeight: 1.6 }}>{sub}</p>
    </div>
  );
}

function AOnbField({ label, hint, children, required }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 4 }}>
        {label} {required && <span style={{ color: A_TOKENS.rose }}>*</span>}
      </div>
      {children}
      {hint && <div style={{ marginTop: 4, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>{hint}</div>}
    </div>
  );
}

function AOnbInput({ value, onChange, placeholder, mono }) {
  return (
    <input value={value} onChange={onChange} placeholder={placeholder} style={{
      width: "100%", boxSizing: "border-box", height: 38, padding: "0 12px",
      border: `1px solid ${A_TOKENS.border}`, borderRadius: 5,
      fontFamily: mono ? A_TOKENS.mono : A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none",
    }} />
  );
}

function AOnbUpload({ done, label, hint, kind = "doc" }) {
  return (
    <div style={{
      border: `1.5px dashed ${done ? A_TOKENS.green : A_TOKENS.borderStrong}`,
      borderRadius: 6, padding: 16, background: done ? A_TOKENS.greenSoft : "#FAFAF9",
      display: "flex", gap: 12, alignItems: "center", cursor: "pointer",
    }}>
      <div style={{ width: 40, height: 40, borderRadius: 6, background: done ? A_TOKENS.green : A_TOKENS.surface, border: done ? "none" : `1px solid ${A_TOKENS.border}`, color: done ? "#fff" : A_TOKENS.text3, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        {done ? <ACheck size={18}/> : <span style={{ fontSize: 18 }}>{kind === "selfie" ? "📷" : "📄"}</span>}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: done ? A_TOKENS.green : A_TOKENS.text }}>{done ? "✓ Đã upload · scan_" + label.toLowerCase() + ".jpg" : label}</div>
        <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, marginTop: 2 }}>{hint}</div>
      </div>
      <button style={{ padding: "6px 12px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 500, borderRadius: 4, cursor: "pointer" }}>{done ? "Đổi" : "Chọn file"}</button>
    </div>
  );
}

function AOnbWelcome({ data, update }) {
  return (
    <>
      <AOnbHeader kicker="BƯỚC 1 / 7" title="Chào mừng đến với Thodia" sub="Trở thành sales agent trên hệ thống danh bạ uy tín nhất. Quy trình mất khoảng 8 phút và đảm bảo 100% tuân thủ Local SEO chuẩn Google." />
      <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text, marginBottom: 10 }}>Bạn là loại agent nào?</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {[
          ["agent-with-brand", "Agent thuộc thương hiệu", "Tôi đang/sắp làm việc cho một merchant/brand cụ thể (BĐS, bảo hiểm, F&B...). Profile của tôi sẽ link với brand & location của họ.", "🏢"],
          ["freelance", "Freelance / Brand Ambassador", "Tôi làm việc độc lập, không cố định brand. Profile của tôi tự do — sẽ hiển thị 'Freelance' và có thể nhận job từ nhiều brand.", "✦"],
        ].map(([k, t, d, icon]) => (
          <label key={k} style={{ display: "flex", gap: 14, padding: 16, border: `1.5px solid ${data.accountType === k ? A_TOKENS.accent : A_TOKENS.border}`, borderRadius: 8, cursor: "pointer", background: data.accountType === k ? A_TOKENS.accentSoft : A_TOKENS.surface }}>
            <input type="radio" name="acc" checked={data.accountType === k} onChange={() => update({ accountType: k })} style={{ accentColor: A_TOKENS.accent, marginTop: 2 }} />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 18 }}>{icon}</span>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, color: A_TOKENS.text }}>{t}</span>
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.6 }}>{d}</div>
            </div>
          </label>
        ))}
      </div>
      <div style={{ marginTop: 22, padding: 14, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6 }}>
        <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 8 }}>Bạn sẽ cần chuẩn bị:</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {[
            ["📇 CCCD/CMND còn hiệu lực", "Mặt trước + mặt sau + selfie"],
            ["📜 Giấy phép hành nghề", "Nếu ngành cần (BĐS, BH, TC...)"],
            ["📱 Số điện thoại + email", "Để xác minh OTP"],
            ["📷 Ảnh đại diện", "≥ 400×400, nền sáng"],
          ].map(([k, v]) => (
            <div key={k} style={{ fontFamily: A_TOKENS.font, fontSize: 12 }}>
              <span style={{ color: A_TOKENS.text, fontWeight: 500 }}>{k}</span>
              <span style={{ color: A_TOKENS.text3 }}> — {v}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function AOnbIdentity({ data, update }) {
  return (
    <>
      <AOnbHeader kicker="BƯỚC 2 / 7" title="Thông tin cá nhân" sub="Theo schema Person — sẽ hiển thị trên profile public của bạn. Số điện thoại và email cần xác minh OTP." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <AOnbField label="Họ và tên" required hint="Khớp với CCCD"><AOnbInput value={data.name} onChange={e => update({ name: e.target.value })} placeholder="Nguyễn Văn A" /></AOnbField>
        <AOnbField label="Ngày sinh" required><AOnbInput value={data.dob} onChange={e => update({ dob: e.target.value })} mono /></AOnbField>
        <AOnbField label="Số điện thoại" required hint="Sẽ gửi OTP xác minh"><AOnbInput value={data.phone} onChange={e => update({ phone: e.target.value })} mono /></AOnbField>
        <AOnbField label="Email" required hint="Đã xác minh ✓"><AOnbInput value={data.email} onChange={e => update({ email: e.target.value })} /></AOnbField>
      </div>
      <AOnbField label="Ảnh đại diện" required hint="JPG/PNG · tối thiểu 400×400 · nền sáng">
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <div style={{ width: 80, height: 80, borderRadius: 12, background: "#1e5a8a", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 28 }}>{data.name.split(" ").map(w => w[0]).slice(-2).join("")}</div>
          <button style={{ padding: "8px 14px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, borderRadius: 5, cursor: "pointer" }}>Upload ảnh đại diện</button>
          <span style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>Đang dùng initial · Hệ thống auto-generate</span>
        </div>
      </AOnbField>
    </>
  );
}

function AOnbKYC({ data, update }) {
  return (
    <>
      <AOnbHeader kicker="BƯỚC 3 / 7" title="Xác minh CCCD (KYC)" sub="Bắt buộc theo quy định pháp luật Việt Nam. Dữ liệu được mã hóa và không hiển thị công khai. Quá trình xác minh: ~2 giờ làm việc." />
      <AOnbField label="Số CCCD/CMND" required hint="12 số · sẽ check qua VNeID"><AOnbInput value={data.cccd} onChange={e => update({ cccd: e.target.value })} mono /></AOnbField>
      <AOnbField label="CCCD mặt trước" required hint="Ảnh rõ nét, không che chữ"><AOnbUpload done={data.cccdFront} label="Tải lên mặt trước" hint="JPG/PNG · ≤ 5MB" /></AOnbField>
      <AOnbField label="CCCD mặt sau" required><AOnbUpload done={data.cccdBack} label="Tải lên mặt sau" hint="JPG/PNG · ≤ 5MB" /></AOnbField>
      <AOnbField label="Selfie xác minh khuôn mặt" required hint="Soi sáng, không đeo kính/khẩu trang">
        <AOnbUpload done={data.selfie} label="Chụp selfie real-time hoặc tải lên" hint="Bấm 'Bắt đầu' để mở camera" kind="selfie" />
      </AOnbField>
      <div style={{ marginTop: 14, padding: 12, background: A_TOKENS.accentSoft, border: "1px solid #BFDBFE", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.accent, lineHeight: 1.6 }}>
        🔒 <strong>Bảo mật:</strong> CCCD chỉ dùng để xác minh danh tính. Số CCCD KHÔNG hiển thị trên profile public. Bạn chỉ thấy badge "KYC verified" như những agent đã làm xong.
      </div>
    </>
  );
}

function AOnbLicense({ data, update }) {
  return (
    <>
      <AOnbHeader kicker="BƯỚC 4 / 7" title="Giấy phép hành nghề" sub="Một số ngành tại VN bắt buộc phải có chứng chỉ (BĐS · Bảo hiểm · Tài chính · Dược...). Thodia sẽ cross-check với cơ quan cấp." />
      <AOnbField label="Loại giấy phép" required>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
          {[
            ["bds", "Môi giới BĐS · Bộ Xây dựng"],
            ["bh", "Đại lý Bảo hiểm · Bộ Tài chính"],
            ["tc", "Tư vấn Đầu tư · UBCKNN"],
            ["fb", "ATVSTP / F&B · Bộ Y tế"],
            ["none", "Không yêu cầu cho ngành tôi"],
          ].map(([k, l]) => (
            <label key={k} style={{ display: "flex", gap: 8, alignItems: "center", padding: "8px 10px", border: `1px solid ${data.licenseType === k ? A_TOKENS.accent : A_TOKENS.border}`, borderRadius: 5, cursor: "pointer", background: data.licenseType === k ? A_TOKENS.accentSoft : "transparent" }}>
              <input type="radio" name="lic" checked={data.licenseType === k} onChange={() => update({ licenseType: k })} style={{ accentColor: A_TOKENS.accent }} />
              <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text }}>{l}</span>
            </label>
          ))}
        </div>
      </AOnbField>
      {data.licenseType !== "none" && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <AOnbField label="Số giấy phép" required><AOnbInput value={data.licenseNumber} onChange={e => update({ licenseNumber: e.target.value })} mono /></AOnbField>
            <AOnbField label="Cơ quan cấp" required><AOnbInput value={data.licenseIssuer} onChange={e => update({ licenseIssuer: e.target.value })} /></AOnbField>
            <AOnbField label="Ngày cấp / Còn hiệu lực" required><AOnbInput value={data.licenseExpiry} onChange={e => update({ licenseExpiry: e.target.value })} mono /></AOnbField>
            <AOnbField label="Đã xác minh API" hint="Tự động">
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 12px", background: A_TOKENS.greenSoft, border: "1px solid #BBF7D0", borderRadius: 5 }}>
                <span style={{ color: A_TOKENS.green }}><ACheck size={14}/></span>
                <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.green, fontWeight: 500 }}>Tìm thấy trong CSDL Bộ Xây dựng</span>
              </div>
            </AOnbField>
          </div>
          <AOnbField label="Ảnh scan giấy phép" required hint="Tăng độ tin cậy + badge LICENSE">
            <AOnbUpload done={data.licenseFile} label="Tải lên ảnh chứng chỉ" hint="PDF/JPG · ≤ 10MB" />
          </AOnbField>
        </>
      )}
    </>
  );
}

function AOnbBrand({ data, update }) {
  if (data.accountType === "freelance") {
    return (
      <>
        <AOnbHeader kicker="BƯỚC 5 / 7" title="Bạn đang ở chế độ Freelance" sub="Bạn đã chọn Freelance ở bước đầu — profile sẽ hiển thị badge 'Freelance' thay vì brand. Có thể đổi sang Agent-thuộc-brand sau khi đã onboard." />
        <div style={{ padding: 18, background: "#FEF3C7", border: "1px solid #FDE68A", borderRadius: 8, fontFamily: A_TOKENS.font, fontSize: 13, color: "#92400E", lineHeight: 1.65 }}>
          ✦ Freelance agents thường được khách hàng tin tưởng nhất khi: (1) có ≥ 30 review tích cực, (2) hoạt động trong 1 ngành cụ thể, (3) thường xuyên đăng posts.
        </div>
        <div style={{ marginTop: 18 }}>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text, marginBottom: 10 }}>Bạn có muốn nhận job từ các brand đang tìm freelance không?</div>
          {["Có, mở chế độ Marketplace job", "Không, tôi tự tìm khách"].map((l, i) => (
            <label key={l} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, marginBottom: 6, cursor: "pointer" }}>
              <input type="radio" name="market" defaultChecked={i === 0} style={{ accentColor: A_TOKENS.accent }} />
              <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text }}>{l}</span>
            </label>
          ))}
        </div>
      </>
    );
  }
  return (
    <>
      <AOnbHeader kicker="BƯỚC 5 / 7" title="Liên kết với thương hiệu" sub="Gửi yêu cầu link profile với một merchant trên Thodia. Merchant sẽ approve trong vòng 24 giờ. Trước khi approve, bạn vẫn xuất hiện nhưng chưa có badge brand." />
      <AOnbField label="Chọn brand bạn đang làm việc" required hint="Brand sẽ nhận thông báo và confirm">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {Object.values(BRANDS).map(b => (
            <label key={b.id} style={{ display: "flex", gap: 12, padding: 12, border: `1px solid ${data.brandRequest === b.id ? b.color : A_TOKENS.border}`, borderRadius: 6, cursor: "pointer", background: data.brandRequest === b.id ? "#FAFAF9" : A_TOKENS.surface }}>
              <input type="radio" name="brand" checked={data.brandRequest === b.id} onChange={() => update({ brandRequest: b.id })} style={{ accentColor: b.color }} />
              <div style={{ width: 40, height: 40, borderRadius: 6, background: b.cover, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{b.name}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>{b.industry} · {b.agents} agents · {b.locations} chi nhánh</div>
              </div>
              {data.brandRequest === b.id && <ABadge kind="kyc">Sẽ gửi yêu cầu</ABadge>}
            </label>
          ))}
          <label style={{ display: "flex", gap: 12, padding: 12, border: `1px dashed ${A_TOKENS.borderStrong}`, borderRadius: 6, cursor: "pointer" }}>
            <input type="radio" name="brand" style={{ accentColor: A_TOKENS.accent }} />
            <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, fontStyle: "italic" }}>Brand của tôi chưa có trên Thodia · Mời họ đăng ký</span>
          </label>
        </div>
      </AOnbField>
      <AOnbField label="Chi nhánh thường trực (optional)" hint="Bạn có thể bỏ qua, brand sẽ phân bổ sau">
        <select style={{ width: "100%", boxSizing: "border-box", height: 38, padding: "0 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, background: A_TOKENS.surface }}>
          <option>Nhà Tốt Q.1 · 142 Lê Lợi</option>
          <option>Nhà Tốt Q.7 · Phú Mỹ Hưng</option>
          <option>Chưa cố định</option>
        </select>
      </AOnbField>
    </>
  );
}

function AOnbProfile({ data, update }) {
  const specs = ["Căn hộ cao cấp", "Nhà phố", "Đất nền", "Cho thuê", "Đầu tư", "Bảo hiểm nhân thọ", "Sức khỏe", "Quỹ mở", "F&B"];
  const langs = ["Tiếng Việt", "English", "中文", "한국어", "日本語"];
  const toggle = (key, val) => update({ [key]: data[key].includes(val) ? data[key].filter(x => x !== val) : [...data[key], val] });
  return (
    <>
      <AOnbHeader kicker="BƯỚC 6 / 7" title="Hoàn thiện hồ sơ public" sub="Đây là phần khách hàng nhìn thấy. Viết ngắn gọn, chuyên nghiệp, ngôn ngữ tự nhiên. Có thể chỉnh sửa sau." />
      <AOnbField label="Tagline (1 câu)" hint="Vd: Tìm nhà cho gia đình bạn — không chỉ là giao dịch.">
        <AOnbInput placeholder="Viết slogan riêng của bạn" />
      </AOnbField>
      <AOnbField label="Tiểu sử (Bio)" hint="2-3 câu mô tả kinh nghiệm và cách bạn làm việc">
        <textarea defaultValue="8 năm trong ngành BĐS, chuyên căn hộ cao cấp khu trung tâm. Tốt nghiệp ĐH Kinh tế TP.HCM, certified bởi NAR Hoa Kỳ." style={{ width: "100%", boxSizing: "border-box", minHeight: 90, padding: 12, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none", resize: "vertical" }} />
      </AOnbField>
      <AOnbField label="Chuyên môn (chọn 1-5)" hint="Hiển thị dạng pills trên profile">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {specs.map(s => (
            <button key={s} onClick={() => toggle("specialty", s)} style={{
              padding: "5px 11px", borderRadius: 100,
              border: `1px solid ${data.specialty.includes(s) ? A_TOKENS.accent : A_TOKENS.border}`,
              background: data.specialty.includes(s) ? A_TOKENS.accent : A_TOKENS.surface,
              color: data.specialty.includes(s) ? "#fff" : A_TOKENS.text2,
              fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, cursor: "pointer",
            }}>{s}</button>
          ))}
        </div>
      </AOnbField>
      <AOnbField label="Ngôn ngữ phục vụ" hint="Schema.org knowsLanguage[]">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {langs.map(l => (
            <button key={l} onClick={() => toggle("languages", l)} style={{
              padding: "5px 11px", borderRadius: 100,
              border: `1px solid ${data.languages.includes(l) ? A_TOKENS.accent : A_TOKENS.border}`,
              background: data.languages.includes(l) ? A_TOKENS.accent : A_TOKENS.surface,
              color: data.languages.includes(l) ? "#fff" : A_TOKENS.text2,
              fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, cursor: "pointer",
            }}>{l}</button>
          ))}
        </div>
      </AOnbField>
    </>
  );
}

function AOnbReview({ data }) {
  return (
    <>
      <AOnbHeader kicker="BƯỚC 7 / 7" title="Xem lại trước khi gửi" sub="Kiểm tra tất cả thông tin. Khi gửi, hồ sơ vào hàng đợi xác minh (~2 giờ). Bạn sẽ nhận email khi hoàn tất." />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          ["Loại tài khoản", data.accountType === "freelance" ? "Freelance" : "Agent thuộc brand", "verified"],
          ["Họ tên", data.name, null],
          ["Điện thoại", data.phone + " · Đã OTP ✓", "verified"],
          ["Email", data.email + " · Đã verify ✓", "verified"],
          ["CCCD", data.cccd + " · 3/3 ảnh upload", "verified"],
          ["Giấy phép", data.licenseType !== "none" ? `${data.licenseNumber} · ${data.licenseIssuer}` : "Không yêu cầu", "kyc"],
          ["Brand mong muốn", data.accountType === "freelance" ? "— (Freelance)" : BRANDS[data.brandRequest]?.name, null],
          ["Chuyên môn", data.specialty.join(", "), null],
          ["Ngôn ngữ", data.languages.join(", "), null],
        ].map(([k, v, badge]) => (
          <div key={k} style={{ display: "grid", gridTemplateColumns: "200px 1fr 100px", alignItems: "center", padding: "10px 12px", background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5 }}>
            <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3, fontWeight: 500, letterSpacing: 0.4, textTransform: "uppercase" }}>{k}</span>
            <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text }}>{v}</span>
            <div style={{ textAlign: "right" }}>{badge && <ABadge kind={badge}>OK</ABadge>}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 22 }}>
        <label style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer", marginBottom: 8 }}>
          <input type="checkbox" defaultChecked style={{ accentColor: A_TOKENS.accent, marginTop: 2 }} />
          <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.55 }}>Tôi cam đoan thông tin trên là chính xác và đồng ý với <a style={{ color: A_TOKENS.accent }}>Điều khoản dịch vụ Thodia</a> và <a style={{ color: A_TOKENS.accent }}>Chính sách bảo mật dữ liệu</a>.</span>
        </label>
        <label style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer" }}>
          <input type="checkbox" defaultChecked style={{ accentColor: A_TOKENS.accent, marginTop: 2 }} />
          <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.55 }}>Đồng ý hiển thị thông tin theo chuẩn <strong>Schema.org Person</strong> để Google index — bắt buộc để xuất hiện trên Local Search.</span>
        </label>
      </div>
    </>
  );
}

// ─── Live preview ─────────────────────────────────────────────────
function AOnbPreview({ data }) {
  const brand = data.accountType === "freelance" ? null : BRANDS[data.brandRequest];
  const initials = data.name.split(" ").map(w => w[0]).slice(-2).join("");
  return (
    <div style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, padding: 16 }}>
      <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
        <div style={{ width: 56, height: 56, borderRadius: 10, background: brand?.color || "#57534E", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 20, flexShrink: 0 }}>{initials}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
            <span style={{ fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 14 }}>{data.name}</span>
          </div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginTop: 2 }}>{brand ? `Tại ${brand.name}` : data.accountType === "freelance" ? "Freelance" : "—"}</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 10 }}>
        <ABadge kind={data.cccdFront && data.cccdBack ? "kyc" : "neutral"}>{data.cccdFront ? "KYC ✓" : "KYC chờ"}</ABadge>
        {data.licenseType !== "none" && <ABadge kind={data.licenseFile ? "license" : "neutral"}>{data.licenseFile ? "LICENSE" : "License chờ"}</ABadge>}
        {data.accountType === "freelance" && <ABadge kind="top">FREELANCE</ABadge>}
      </div>
      <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginBottom: 10 }}>
        Chuyên môn: {data.specialty.length ? data.specialty.join(", ") : <span style={{ color: A_TOKENS.text3, fontStyle: "italic" }}>chưa điền</span>}
      </div>
      <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginBottom: 10 }}>
        Ngôn ngữ: {data.languages.join(", ")}
      </div>
      <div style={{ padding: 10, background: "#FAFAF9", borderRadius: 5, fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, lineHeight: 1.55 }}>
        @id: thodia.vn/a/{data.name.toLowerCase().split(" ").pop()}
        <br/>@type: Person
        <br/>jobTitle: {data.specialty[0] || "—"}
      </div>
    </div>
  );
}

// ─── Mobile · Onboarding ──────────────────────────────────────────
function AMOnboardingScreen({ onBack, initialStep = 0 }) {
  const [stepIdx, setStepIdx] = React.useState(initialStep);
  const [data, update] = useOnboardingState();
  const step = ONBOARDING_STEPS[stepIdx];
  const progress = ((stepIdx + 1) / ONBOARDING_STEPS.length) * 100;
  return (
    <>
      <AMTopBar onBack={stepIdx === 0 ? onBack : () => setStepIdx(s => s - 1)} title={`Đăng ký · ${stepIdx + 1}/${ONBOARDING_STEPS.length}`} />
      <div style={{ height: 3, background: "#F5F5F4" }}>
        <div style={{ width: `${progress}%`, height: "100%", background: A_TOKENS.accent, transition: "width .3s ease" }} />
      </div>
      <div className="scroll-y" style={{ flex: 1, overflowY: "auto", background: A_TOKENS.bg, padding: 14 }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.accent, fontWeight: 600, letterSpacing: 1, marginBottom: 4 }}>BƯỚC {stepIdx + 1} · {step.short}</div>
        <h2 style={{ margin: "0 0 6px", fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3 }}>{step.label}</h2>
        <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.55, marginBottom: 16 }}>
          {step.id === "welcome" && "Trở thành sales agent trên Thodia · ~ 8 phút"}
          {step.id === "identity" && "Theo schema Person · hiển thị public"}
          {step.id === "kyc" && "Bắt buộc · không hiển thị public · mã hóa"}
          {step.id === "license" && "Một số ngành tại VN cần chứng chỉ"}
          {step.id === "brand" && "Liên kết với merchant"}
          {step.id === "profile" && "Khách hàng nhìn thấy phần này"}
          {step.id === "review" && "Kiểm tra trước khi gửi xác minh"}
        </p>
        <div style={{ padding: 14, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8 }}>
          {step.id === "welcome" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[["agent-with-brand", "Agent thuộc thương hiệu", "🏢"], ["freelance", "Freelance / Brand Ambassador", "✦"]].map(([k, t, i]) => (
                <label key={k} style={{ display: "flex", gap: 10, padding: 10, border: `1.5px solid ${data.accountType === k ? A_TOKENS.accent : A_TOKENS.border}`, borderRadius: 6, cursor: "pointer", background: data.accountType === k ? A_TOKENS.accentSoft : "transparent" }}>
                  <input type="radio" checked={data.accountType === k} onChange={() => update({ accountType: k })} style={{ accentColor: A_TOKENS.accent }} />
                  <span style={{ fontSize: 16 }}>{i}</span>
                  <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{t}</span>
                </label>
              ))}
            </div>
          )}
          {step.id === "identity" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <AOnbField label="Họ tên" required><AOnbInput value={data.name} onChange={e => update({ name: e.target.value })} /></AOnbField>
              <AOnbField label="Ngày sinh"><AOnbInput value={data.dob} mono /></AOnbField>
              <AOnbField label="Số điện thoại"><AOnbInput value={data.phone} mono /></AOnbField>
              <AOnbField label="Email"><AOnbInput value={data.email} /></AOnbField>
            </div>
          )}
          {step.id === "kyc" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <AOnbField label="Số CCCD"><AOnbInput value={data.cccd} mono /></AOnbField>
              <AOnbUpload done={data.cccdFront} label="CCCD mặt trước" hint="≤ 5MB" />
              <AOnbUpload done={data.cccdBack} label="CCCD mặt sau" hint="≤ 5MB" />
              <AOnbUpload done={data.selfie} label="Selfie xác minh" hint="Mở camera" kind="selfie" />
            </div>
          )}
          {step.id === "license" && (
            <>
              <AOnbField label="Loại giấy phép">
                <select style={{ width: "100%", height: 36, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, background: A_TOKENS.surface }}>
                  <option>Môi giới BĐS · Bộ Xây dựng</option>
                  <option>Đại lý Bảo hiểm · Bộ Tài chính</option>
                </select>
              </AOnbField>
              <AOnbField label="Số giấy phép"><AOnbInput value={data.licenseNumber} mono /></AOnbField>
              <AOnbUpload done={data.licenseFile} label="Ảnh giấy phép" hint="PDF/JPG ≤ 10MB" />
            </>
          )}
          {step.id === "brand" && data.accountType !== "freelance" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {Object.values(BRANDS).map(b => (
                <label key={b.id} style={{ display: "flex", gap: 10, padding: 10, border: `1px solid ${data.brandRequest === b.id ? b.color : A_TOKENS.border}`, borderRadius: 5 }}>
                  <input type="radio" checked={data.brandRequest === b.id} onChange={() => update({ brandRequest: b.id })} style={{ accentColor: b.color }} />
                  <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, fontWeight: 500 }}>{b.name}</span>
                </label>
              ))}
            </div>
          )}
          {step.id === "brand" && data.accountType === "freelance" && (
            <div style={{ padding: 14, background: "#FEF3C7", border: "1px solid #FDE68A", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 12, color: "#92400E", lineHeight: 1.6 }}>
              ✦ Bạn đã chọn Freelance · profile hiển thị badge "Freelance"
            </div>
          )}
          {step.id === "profile" && (
            <>
              <AOnbField label="Tiểu sử">
                <textarea defaultValue="8 năm BĐS, chuyên căn hộ cao cấp..." style={{ width: "100%", boxSizing: "border-box", minHeight: 80, padding: 10, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none", resize: "vertical" }} />
              </AOnbField>
              <AOnbField label="Chuyên môn">
                <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                  {["Căn hộ", "Nhà phố", "Đầu tư", "Bảo hiểm"].map(s => (
                    <button key={s} style={{ padding: "4px 10px", borderRadius: 100, border: `1px solid ${data.specialty.includes(s) ? A_TOKENS.accent : A_TOKENS.border}`, background: data.specialty.includes(s) ? A_TOKENS.accent : A_TOKENS.surface, color: data.specialty.includes(s) ? "#fff" : A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, cursor: "pointer" }}>{s}</button>
                  ))}
                </div>
              </AOnbField>
            </>
          )}
          {step.id === "review" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[["Họ tên", data.name], ["Phone", data.phone + " ✓"], ["Email", data.email + " ✓"], ["KYC", "3/3 ảnh ✓"], ["License", data.licenseNumber], ["Brand", BRANDS[data.brandRequest]?.name || "Freelance"]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${A_TOKENS.border}`, fontFamily: A_TOKENS.font, fontSize: 12 }}>
                  <span style={{ color: A_TOKENS.text2 }}>{k}</span>
                  <span style={{ color: A_TOKENS.text, fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div style={{ padding: 10, background: A_TOKENS.surface, borderTop: `1px solid ${A_TOKENS.border}`, display: "flex", gap: 8 }}>
        {stepIdx > 0 && <button onClick={() => setStepIdx(s => s - 1)} style={{ flex: 1, height: 42, background: A_TOKENS.surface, color: A_TOKENS.text, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500 }}>← Lùi</button>}
        <button onClick={() => setStepIdx(s => Math.min(s + 1, ONBOARDING_STEPS.length - 1))} style={{ flex: 2, height: 42, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600 }}>{stepIdx === ONBOARDING_STEPS.length - 1 ? "Gửi xác minh" : "Tiếp tục →"}</button>
      </div>
    </>
  );
}

Object.assign(window, { AOnboardingScreen, AMOnboardingScreen, ONBOARDING_STEPS });
