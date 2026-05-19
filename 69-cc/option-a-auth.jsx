// Option A — Auth flow (desktop + mobile).
// Email-first authentication: email → OTP (6-digit) hoặc Magic link.
// Sau đăng nhập, redirect vào Personal workspace.

// ─── Desktop · Auth screen ────────────────────────────────────────
function AAuthScreen({ onBack, initialStep = "email", initialMode = "signin" }) {
  const [mode, setMode] = React.useState(initialMode); // signin | signup
  const [step, setStep] = React.useState(initialStep); // email | verify | success
  const [email, setEmail] = React.useState("quan.pham@gmail.com");
  const [method, setMethod] = React.useState("otp"); // otp | magic
  const [otp, setOtp] = React.useState(["", "", "", "", "", ""]);

  return (
    <div style={{ flex: 1, display: "flex", background: A_TOKENS.bg, minHeight: 0 }}>
      {/* Left · brand panel */}
      <div style={{ width: 480, background: "#1C1917", color: "#fff", padding: "44px 40px", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 40 }}>
          <span style={{ width: 26, height: 26, borderRadius: 6, background: "#fff", color: "#1C1917", display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.mono, fontWeight: 700, fontSize: 15 }}>T</span>
          <span style={{ fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 18, letterSpacing: -0.4 }}>thodia</span>
          <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: "#A8A29E", marginLeft: 2 }}>/auth</span>
        </div>
        <h1 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 30, fontWeight: 700, letterSpacing: -0.8, lineHeight: 1.15 }}>
          Đăng nhập với<br/>email duy nhất.
        </h1>
        <p style={{ margin: "16px 0 0", fontFamily: A_TOKENS.font, fontSize: 14, color: "#A8A29E", lineHeight: 1.65 }}>
          1 tài khoản · N workspace. Bạn có thể vừa tra cứu trong Personal, vừa làm việc tại merchant workspace, vừa quản lý platform — tất cả từ 1 email.
        </p>
        <div style={{ marginTop: 36, paddingTop: 28, borderTop: "1px solid #292524" }}>
          <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: "#57534E", letterSpacing: 1.2, marginBottom: 14 }}>BẢO MẬT</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              ["🔐", "Không lưu password", "Magic link & OTP — không có password để bị leak."],
              ["📧", "Mỗi lần login = 1 OTP", "Mã hết hạn sau 10 phút · 1 lần dùng."],
              ["🛡️", "2FA tùy chọn", "Bật cho merchant/admin account."],
              ["🇻🇳", "Tuân thủ Nghị định 13/2023", "Bảo vệ dữ liệu cá nhân Việt Nam."],
            ].map(([i, t, d]) => (
              <div key={t} style={{ display: "flex", gap: 12 }}>
                <span style={{ fontSize: 16 }}>{i}</span>
                <div>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: "#fff" }}>{t}</div>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: "#A8A29E", marginTop: 2, lineHeight: 1.5 }}>{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: "auto", paddingTop: 24, fontFamily: A_TOKENS.font, fontSize: 11, color: "#57534E" }}>
          © Thodia 2026 · Privacy · Terms · Support 1900 8324
        </div>
      </div>

      {/* Right · form */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 40 }}>
        <div style={{ width: 380 }}>
          {step === "email" && <AAuthEmailStep mode={mode} setMode={setMode} email={email} setEmail={setEmail} method={method} setMethod={setMethod} onContinue={() => setStep("verify")} />}
          {step === "verify" && <AAuthVerifyStep email={email} method={method} otp={otp} setOtp={setOtp} onBack={() => setStep("email")} onSuccess={() => setStep("success")} />}
          {step === "success" && <AAuthSuccessStep onContinue={onBack} />}
        </div>
      </div>
    </div>
  );
}

function AAuthEmailStep({ mode, setMode, email, setEmail, method, setMethod, onContinue }) {
  return (
    <>
      <div style={{ display: "flex", gap: 4, marginBottom: 28, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, padding: 3 }}>
        {[["signin", "Đăng nhập"], ["signup", "Tài khoản mới"]].map(([k, l]) => (
          <button key={k} onClick={() => setMode(k)} style={{
            flex: 1, padding: "8px 10px", borderRadius: 4,
            border: "none", background: mode === k ? A_TOKENS.surface : "transparent",
            boxShadow: mode === k ? "0 1px 3px rgba(0,0,0,.06)" : "none",
            color: mode === k ? A_TOKENS.text : A_TOKENS.text2,
            fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, cursor: "pointer",
          }}>{l}</button>
        ))}
      </div>
      <h2 style={{ margin: "0 0 6px", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>
        {mode === "signin" ? "Chào mừng quay lại" : "Tạo tài khoản Thodia"}
      </h2>
      <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, lineHeight: 1.55, marginBottom: 22 }}>
        {mode === "signin" ? "Nhập email — chúng tôi gửi mã OTP hoặc magic link để xác minh." : "Email là tên đăng nhập duy nhất của bạn. Không cần đặt password."}
      </p>

      <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 5 }}>Email</div>
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="ban@cong-ty.vn" style={{
        width: "100%", boxSizing: "border-box", height: 42, padding: "0 12px",
        border: `1px solid ${A_TOKENS.border}`, borderRadius: 6,
        fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text, outline: "none",
      }} />

      <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginTop: 18, marginBottom: 6 }}>Phương thức xác minh</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 22 }}>
        {[
          ["otp", "Mã OTP 6 số", "Nhanh nhất · ~10s"],
          ["magic", "Magic link", "Click email link 1 chạm"],
        ].map(([k, t, d]) => (
          <label key={k} style={{
            padding: 12, border: `1.5px solid ${method === k ? A_TOKENS.accent : A_TOKENS.border}`,
            borderRadius: 6, cursor: "pointer", background: method === k ? A_TOKENS.accentSoft : A_TOKENS.surface,
          }}>
            <input type="radio" name="m" checked={method === k} onChange={() => setMethod(k)} style={{ accentColor: A_TOKENS.accent, marginRight: 6 }} />
            <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{t}</span>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, marginTop: 4 }}>{d}</div>
          </label>
        ))}
      </div>

      <button onClick={onContinue} style={{
        width: "100%", height: 44, background: A_TOKENS.accent, color: "#fff",
        border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, cursor: "pointer",
      }}>
        {method === "otp" ? "Gửi mã OTP" : "Gửi magic link"} →
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "22px 0" }}>
        <div style={{ flex: 1, height: 1, background: A_TOKENS.border }} />
        <span style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>HOẶC</span>
        <div style={{ flex: 1, height: 1, background: A_TOKENS.border }} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {[
          ["G", "Tiếp tục với Google", "#fff"],
          ["A", "Tiếp tục với Apple", "#fff"],
          ["Z", "Tiếp tục với Zalo", "#fff"],
        ].map(([i, l, bg]) => (
          <button key={l} style={{
            width: "100%", height: 40, background: bg, color: A_TOKENS.text,
            border: `1px solid ${A_TOKENS.border}`, borderRadius: 6,
            fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
          }}>
            <span style={{ width: 22, height: 22, borderRadius: 11, background: A_TOKENS.text, color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.mono, fontSize: 11, fontWeight: 700 }}>{i}</span>
            {l}
          </button>
        ))}
      </div>

      <p style={{ margin: "22px 0 0", fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, textAlign: "center", lineHeight: 1.55 }}>
        Tiếp tục đồng nghĩa với việc đồng ý <a style={{ color: A_TOKENS.accent }}>Điều khoản</a> và <a style={{ color: A_TOKENS.accent }}>Quyền riêng tư</a> của Thodia.
      </p>
    </>
  );
}

function AAuthVerifyStep({ email, method, otp, setOtp, onBack, onSuccess }) {
  const inputRefs = React.useRef([]);
  const handleOtp = (i, val) => {
    if (val.length > 1) val = val.slice(-1);
    const next = otp.slice();
    next[i] = val.replace(/[^0-9]/g, "");
    setOtp(next);
    if (val && i < 5) inputRefs.current[i + 1]?.focus();
    if (next.every(d => d) && i === 5) setTimeout(onSuccess, 600);
  };
  return (
    <>
      <button onClick={onBack} style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 12, cursor: "pointer", padding: 0, marginBottom: 18 }}>← Thay email khác</button>
      <h2 style={{ margin: "0 0 6px", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>
        {method === "otp" ? "Nhập mã OTP" : "Kiểm tra email"}
      </h2>
      <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, lineHeight: 1.55, marginBottom: 26 }}>
        Đã gửi {method === "otp" ? "mã 6 số" : "magic link"} tới <span style={{ color: A_TOKENS.text, fontWeight: 600 }}>{email}</span>. {method === "otp" ? "Mã hết hạn sau 10 phút." : "Click link để đăng nhập tự động."}
      </p>

      {method === "otp" ? (
        <>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 22 }}>
            {otp.map((d, i) => (
              <input key={i} ref={el => inputRefs.current[i] = el} value={d} onChange={e => handleOtp(i, e.target.value)} maxLength={1} style={{
                width: 48, height: 56, textAlign: "center",
                border: `1.5px solid ${d ? A_TOKENS.accent : A_TOKENS.border}`, borderRadius: 6,
                fontFamily: A_TOKENS.mono, fontSize: 22, fontWeight: 700, color: A_TOKENS.text,
                outline: "none", background: d ? A_TOKENS.accentSoft : A_TOKENS.surface,
              }} />
            ))}
          </div>
          <button onClick={onSuccess} disabled={!otp.every(d => d)} style={{
            width: "100%", height: 44, background: otp.every(d => d) ? A_TOKENS.accent : A_TOKENS.border,
            color: "#fff", border: "none", borderRadius: 6,
            fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600,
            cursor: otp.every(d => d) ? "pointer" : "default",
          }}>Xác minh →</button>
        </>
      ) : (
        <div style={{ padding: 24, background: A_TOKENS.accentSoft, border: `1px solid #BFDBFE`, borderRadius: 8, textAlign: "center", marginBottom: 16 }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>📧</div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.accent, marginBottom: 4 }}>Đang chờ click link...</div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.accent }}>Subject: "[Thodia] Magic link đăng nhập"</div>
        </div>
      )}

      <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: A_TOKENS.font, fontSize: 12 }}>
        <span style={{ color: A_TOKENS.text3 }}>Chưa nhận được?</span>
        <button style={{ border: "none", background: "transparent", color: A_TOKENS.accent, fontFamily: "inherit", fontSize: "inherit", fontWeight: 600, cursor: "pointer", padding: 0 }}>Gửi lại (00:48)</button>
      </div>
      <div style={{ marginTop: 14, padding: 12, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, lineHeight: 1.6 }}>
        💡 Tip: kiểm tra hộp Spam nếu sau 1 phút chưa thấy. Thodia gửi từ <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text }}>noreply@thodia.vn</span>.
      </div>
    </>
  );
}

function AAuthSuccessStep({ onContinue }) {
  const [picking, setPicking] = React.useState(true);
  const [selected, setSelected] = React.useState("ws-personal-quan");
  return picking ? (
    <>
      <div style={{ width: 48, height: 48, borderRadius: 24, background: A_TOKENS.green, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}><ACheck size={24}/></div>
      <h2 style={{ margin: "0 0 6px", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>Đăng nhập thành công</h2>
      <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, lineHeight: 1.55, marginBottom: 22 }}>
        Tài khoản của bạn thuộc <strong>{WORKSPACES.length} workspace</strong>. Chọn workspace để vào — có thể chuyển bất cứ lúc nào.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 18 }}>
        {WORKSPACES.map(ws => (
          <label key={ws.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, border: `1.5px solid ${selected === ws.id ? A_TOKENS.accent : A_TOKENS.border}`, borderRadius: 6, cursor: "pointer", background: selected === ws.id ? A_TOKENS.accentSoft : A_TOKENS.surface }}>
            <input type="radio" name="ws" checked={selected === ws.id} onChange={() => setSelected(ws.id)} style={{ accentColor: A_TOKENS.accent }} />
            <div style={{ width: 32, height: 32, borderRadius: 6, background: ws.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 12, flexShrink: 0 }}>{ws.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{ws.name}</div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>{ws.type === "personal" ? "Cá nhân" : ws.type === "platform" ? "Platform admin" : "Merchant"} · {ws.role} · {ws.members} thành viên</div>
            </div>
          </label>
        ))}
      </div>
      <button onClick={onContinue} style={{ width: "100%", height: 44, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Vào workspace →</button>
    </>
  ) : null;
}

// ─── Mobile · Auth ────────────────────────────────────────────────
function AMAuthScreen({ onBack, initialStep = "email" }) {
  const [step, setStep] = React.useState(initialStep);
  const [email, setEmail] = React.useState("quan.pham@gmail.com");
  const [otp, setOtp] = React.useState(["", "", "", "", "", ""]);
  return (
    <>
      <div style={{ padding: "44px 20px 0", background: "#1C1917", color: "#fff", flexShrink: 0 }}>
        <button onClick={onBack} style={{ border: "none", background: "transparent", color: "#A8A29E", fontFamily: A_TOKENS.font, fontSize: 12, cursor: "pointer", padding: 0, marginBottom: 18 }}>← Quay lại</button>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
          <span style={{ width: 24, height: 24, borderRadius: 5, background: "#fff", color: "#1C1917", display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.mono, fontWeight: 700, fontSize: 13 }}>T</span>
          <span style={{ fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 17 }}>thodia</span>
        </div>
        <h1 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, letterSpacing: -0.5, lineHeight: 1.2, paddingBottom: 22 }}>Đăng nhập với<br/>email duy nhất.</h1>
      </div>
      <div style={{ flex: 1, padding: 20, background: A_TOKENS.bg, overflowY: "auto" }} className="scroll-y">
        {step === "email" && (
          <>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 5 }}>Email</div>
            <input value={email} onChange={e => setEmail(e.target.value)} style={{ width: "100%", boxSizing: "border-box", height: 44, padding: "0 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text, outline: "none", marginBottom: 18 }} />
            <button onClick={() => setStep("verify")} style={{ width: "100%", height: 46, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600 }}>Gửi OTP →</button>
            <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "22px 0" }}>
              <div style={{ flex: 1, height: 1, background: A_TOKENS.border }} />
              <span style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>HOẶC</span>
              <div style={{ flex: 1, height: 1, background: A_TOKENS.border }} />
            </div>
            {[["G", "Google"], ["A", "Apple"], ["Z", "Zalo"]].map(([i, l]) => (
              <button key={l} style={{ width: "100%", height: 42, background: A_TOKENS.surface, color: A_TOKENS.text, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500, marginBottom: 8, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                <span style={{ width: 20, height: 20, borderRadius: 10, background: A_TOKENS.text, color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.mono, fontSize: 10, fontWeight: 700 }}>{i}</span>
                Tiếp tục với {l}
              </button>
            ))}
          </>
        )}
        {step === "verify" && (
          <>
            <button onClick={() => setStep("email")} style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 12, cursor: "pointer", padding: 0, marginBottom: 14 }}>← Đổi email</button>
            <h2 style={{ margin: "0 0 6px", fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3 }}>Nhập mã OTP</h2>
            <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.5, marginBottom: 18 }}>Đã gửi mã tới <strong>{email}</strong></p>
            <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 22 }}>
              {otp.map((d, i) => (
                <input key={i} value={d} onChange={e => { const next = otp.slice(); next[i] = e.target.value.slice(-1); setOtp(next); }} maxLength={1} style={{ width: 42, height: 50, textAlign: "center", border: `1.5px solid ${d ? A_TOKENS.accent : A_TOKENS.border}`, borderRadius: 6, fontFamily: A_TOKENS.mono, fontSize: 20, fontWeight: 700, color: A_TOKENS.text, outline: "none" }} />
              ))}
            </div>
            <button onClick={() => setStep("success")} style={{ width: "100%", height: 44, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600 }}>Xác minh →</button>
            <div style={{ marginTop: 16, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, textAlign: "center" }}>Gửi lại sau <span style={{ fontFamily: A_TOKENS.mono }}>00:48</span></div>
          </>
        )}
        {step === "success" && (
          <>
            <div style={{ width: 42, height: 42, borderRadius: 21, background: A_TOKENS.green, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}><ACheck size={20}/></div>
            <h2 style={{ margin: "0 0 6px", fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3 }}>Đăng nhập thành công</h2>
            <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginBottom: 16 }}>Chọn workspace để vào</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {WORKSPACES.map(ws => (
                <button key={ws.id} onClick={onBack} style={{ display: "flex", gap: 10, alignItems: "center", padding: 10, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, background: A_TOKENS.surface, cursor: "pointer", textAlign: "left" }}>
                  <div style={{ width: 28, height: 28, borderRadius: 5, background: ws.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 11, flexShrink: 0 }}>{ws.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text }}>{ws.name}</div>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text2 }}>{ws.role} · {ws.members} thành viên</div>
                  </div>
                  <span style={{ color: A_TOKENS.text3 }}>→</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}

Object.assign(window, { AAuthScreen, AMAuthScreen });
