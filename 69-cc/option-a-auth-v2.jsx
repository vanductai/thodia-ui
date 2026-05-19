// Option A — Auth v2 · simplified.
// 2-step flow: Email → OTP 6 số (1 phương thức duy nhất, không lựa chọn).
// Email gửi link click-to-auto-login + OTP để copy. Magic link click = auto verify.

function AAuthScreenV2({ onBack, initialStep = "email" }) {
  const [step, setStep] = React.useState(initialStep);
  const [email, setEmail] = React.useState("quan.pham@gmail.com");
  const [otp, setOtp] = React.useState(["", "", "", "", "", ""]);

  return (
    <div style={{ flex: 1, display: "flex", background: A_TOKENS.bg, minHeight: 0 }}>
      {/* Left · brand panel (compact) */}
      <div style={{ width: 440, background: "#1C1917", color: "#fff", padding: "44px 40px", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 36 }}>
          <span style={{ width: 26, height: 26, borderRadius: 6, background: "#fff", color: "#1C1917", display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.mono, fontWeight: 700, fontSize: 15 }}>T</span>
          <span style={{ fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 18, letterSpacing: -0.4 }}>thodia</span>
        </div>
        <h1 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 28, fontWeight: 700, letterSpacing: -0.7, lineHeight: 1.2 }}>
          Đăng nhập trong 10 giây.
        </h1>
        <p style={{ margin: "14px 0 0", fontFamily: A_TOKENS.font, fontSize: 14, color: "#A8A29E", lineHeight: 1.65 }}>
          Nhập email → nhận mã OTP. Click link trong email để đăng nhập ngay, hoặc copy mã 6 số.
        </p>
        <div style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid #292524" }}>
          <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: "#57534E", letterSpacing: 1.2, marginBottom: 12 }}>VÌ SAO KHÔNG PASSWORD</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              ["🔐", "Không bao giờ bị leak password vì không có"],
              ["⚡", "Đăng nhập nhanh: 1 click từ inbox"],
              ["🛡", "Mỗi lần login = 1 OTP mới hết hạn 10 phút"],
            ].map(([i, t]) => (
              <div key={t} style={{ display: "flex", gap: 10, fontFamily: A_TOKENS.font, fontSize: 12, color: "#fff" }}>
                <span style={{ flexShrink: 0 }}>{i}</span><span style={{ lineHeight: 1.5 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: "auto", paddingTop: 24, fontFamily: A_TOKENS.font, fontSize: 11, color: "#57534E" }}>© Thodia · Privacy · Terms</div>
      </div>

      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 40 }}>
        <div style={{ width: 380 }}>
          {step === "email" && <AAuthV2Email email={email} setEmail={setEmail} onContinue={() => setStep("verify")} />}
          {step === "verify" && <AAuthV2Verify email={email} otp={otp} setOtp={setOtp} onBack={() => setStep("email")} onSuccess={() => setStep("success")} />}
          {step === "success" && <AAuthV2Success />}
        </div>
      </div>
    </div>
  );
}

function AAuthV2Email({ email, setEmail, onContinue }) {
  return (
    <>
      <h2 style={{ margin: "0 0 6px", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>Email của bạn</h2>
      <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, lineHeight: 1.55, marginBottom: 22 }}>
        Mới hay cũ đều dùng cùng 1 input. Nếu chưa có tài khoản, Thodia tự tạo cho bạn.
      </p>
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="ban@cong-ty.vn" style={{ width: "100%", boxSizing: "border-box", height: 46, padding: "0 14px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 15, color: A_TOKENS.text, outline: "none", marginBottom: 14 }} />
      <button onClick={onContinue} style={{ width: "100%", height: 46, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Gửi mã OTP →</button>
      <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "20px 0" }}>
        <div style={{ flex: 1, height: 1, background: A_TOKENS.border }} />
        <span style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>HOẶC</span>
        <div style={{ flex: 1, height: 1, background: A_TOKENS.border }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {[["G", "Google"], ["A", "Apple"], ["Z", "Zalo"]].map(([i, l]) => (
          <button key={l} style={{ width: "100%", height: 42, background: A_TOKENS.surface, color: A_TOKENS.text, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <span style={{ width: 22, height: 22, borderRadius: 11, background: A_TOKENS.text, color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.mono, fontSize: 11, fontWeight: 700 }}>{i}</span>
            Tiếp tục với {l}
          </button>
        ))}
      </div>
      <p style={{ margin: "20px 0 0", fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, textAlign: "center", lineHeight: 1.55 }}>
        Tiếp tục đồng nghĩa với việc đồng ý <a style={{ color: A_TOKENS.accent }}>Điều khoản</a> và <a style={{ color: A_TOKENS.accent }}>Quyền riêng tư</a>.
      </p>
    </>
  );
}

function AAuthV2Verify({ email, otp, setOtp, onBack, onSuccess }) {
  const refs = React.useRef([]);
  const handle = (i, v) => {
    if (v.length > 1) v = v.slice(-1);
    const next = otp.slice(); next[i] = v.replace(/[^0-9]/g, ""); setOtp(next);
    if (v && i < 5) refs.current[i + 1]?.focus();
    if (next.every(d => d) && i === 5) setTimeout(onSuccess, 500);
  };
  return (
    <>
      <button onClick={onBack} style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 12, cursor: "pointer", padding: 0, marginBottom: 18 }}>← Đổi email</button>
      <h2 style={{ margin: "0 0 6px", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>Kiểm tra hộp thư</h2>
      <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, lineHeight: 1.6, marginBottom: 8 }}>
        Đã gửi mã 6 số tới <span style={{ color: A_TOKENS.text, fontWeight: 600 }}>{email}</span>.
      </p>

      {/* Magic link callout */}
      <div style={{ padding: 14, background: A_TOKENS.accentSoft, border: "1px solid #BFDBFE", borderRadius: 6, marginTop: 14, marginBottom: 18, display: "flex", gap: 12 }}>
        <span style={{ fontSize: 22, flexShrink: 0 }}>⚡</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.accent, marginBottom: 3 }}>Click link trong email để đăng nhập ngay</div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.accent, lineHeight: 1.5 }}>Nếu tab này còn mở, link sẽ auto verify dùm. Nếu không, copy mã OTP 6 số trong email và paste vào ô bên dưới.</div>
        </div>
      </div>

      <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 8 }}>HOẶC NHẬP OTP THỦ CÔNG</div>
      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 16 }}>
        {otp.map((d, i) => (
          <input key={i} ref={el => refs.current[i] = el} value={d} onChange={e => handle(i, e.target.value)} maxLength={1} style={{ width: 48, height: 56, textAlign: "center", border: `1.5px solid ${d ? A_TOKENS.accent : A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.mono, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, outline: "none", background: d ? A_TOKENS.accentSoft : A_TOKENS.surface }} />
        ))}
      </div>
      <button onClick={onSuccess} disabled={!otp.every(d => d)} style={{ width: "100%", height: 44, background: otp.every(d => d) ? A_TOKENS.accent : A_TOKENS.border, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, cursor: otp.every(d => d) ? "pointer" : "default" }}>Xác minh →</button>

      <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: A_TOKENS.font, fontSize: 12 }}>
        <span style={{ color: A_TOKENS.text3 }}>Chưa nhận được?</span>
        <button style={{ border: "none", background: "transparent", color: A_TOKENS.accent, fontFamily: "inherit", fontSize: "inherit", fontWeight: 600, cursor: "pointer", padding: 0 }}>Gửi lại (00:48)</button>
      </div>
    </>
  );
}

function AAuthV2Success() {
  const [profileData, setProfileData] = React.useState({ name: "Phạm Quân", phone: "" });
  return (
    <>
      <div style={{ width: 48, height: 48, borderRadius: 24, background: A_TOKENS.green, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}><ACheck size={24}/></div>
      <h2 style={{ margin: "0 0 6px", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>Hoàn tất tài khoản</h2>
      <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, lineHeight: 1.55, marginBottom: 22 }}>
        Chỉ 1 bước nữa. Phần còn lại bạn cập nhật sau trong Profile.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 18 }}>
        <div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 5 }}>Tên hiển thị</div>
          <input value={profileData.name} onChange={e => setProfileData(p => ({ ...p, name: e.target.value }))} style={{ width: "100%", boxSizing: "border-box", height: 40, padding: "0 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text, outline: "none" }} />
        </div>
        <div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 5 }}>Số điện thoại</div>
          <input value={profileData.phone} placeholder="0903 xxx xxxx" onChange={e => setProfileData(p => ({ ...p, phone: e.target.value }))} style={{ width: "100%", boxSizing: "border-box", height: 40, padding: "0 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.mono, fontSize: 14, color: A_TOKENS.text, outline: "none" }} />
        </div>
      </div>
      <button style={{ width: "100%", height: 44, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Vào Thodia →</button>
      <button style={{ width: "100%", marginTop: 10, height: 38, background: "transparent", color: A_TOKENS.text2, border: "none", fontFamily: A_TOKENS.font, fontSize: 12, cursor: "pointer" }}>Bỏ qua · cập nhật sau trong profile</button>
    </>
  );
}

Object.assign(window, { AAuthScreenV2 });
