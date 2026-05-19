// Option A — Agent profile hero v2.
// Cover photo + large avatar (180px) + verification badges nổi bật + social proof + video intro slot.

function AAgentHeroV2({ agent, brand, onPlayVideo }) {
  const coverBg = brand ? brand.cover : `linear-gradient(135deg, ${agent.avatarColor} 0%, ${agent.avatarColor}AA 100%)`;
  return (
    <div style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 12, overflow: "hidden", position: "relative" }}>
      {/* Cover photo */}
      <div style={{ height: 200, background: coverBg, position: "relative" }}>
        <div style={{ position: "absolute", top: 16, right: 16, display: "flex", gap: 6 }}>
          <button style={{ padding: "6px 12px", background: "rgba(255,255,255,0.95)", border: "none", borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, cursor: "pointer" }}>📤 Chia sẻ</button>
          <button style={{ padding: "6px 12px", background: "rgba(255,255,255,0.95)", border: "none", borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, cursor: "pointer" }}>🔖 Lưu</button>
        </div>
        {/* Video intro overlay slot */}
        <button onClick={onPlayVideo} style={{ position: "absolute", bottom: 16, right: 16, padding: "8px 14px 8px 10px", background: "rgba(0,0,0,0.55)", border: "none", borderRadius: 6, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 24, height: 24, borderRadius: 12, background: "#fff", color: A_TOKENS.text, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10 }}>▶</span>
          Video giới thiệu 32s
        </button>
      </div>

      {/* Body: large avatar + info */}
      <div style={{ padding: "0 28px 22px", marginTop: -90, position: "relative" }}>
        <div style={{ display: "flex", gap: 24, alignItems: "flex-end" }}>
          {/* Large avatar */}
          <div style={{ width: 180, height: 180, borderRadius: 16, background: agent.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 64, letterSpacing: -2, border: "5px solid #fff", boxShadow: "0 4px 16px rgba(0,0,0,0.08)", flexShrink: 0 }}>{agent.avatar}</div>

          <div style={{ flex: 1, paddingBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <h1 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 30, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.7 }}>{agent.name}</h1>
              {agent.verified && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 9px", borderRadius: 100, background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 700 }}>
                  <ACheck size={11}/> ĐÃ XÁC MINH
                </span>
              )}
            </div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 16, color: A_TOKENS.text2, marginBottom: 12 }}>
              {agent.title}
              {brand && <> · <span style={{ color: A_TOKENS.accent, fontWeight: 500 }}>{brand.name}</span></>}
              {agent.freelance && <> · <span style={{ color: A_TOKENS.amber, fontWeight: 500 }}>Freelance</span></>}
            </div>

            {/* Verification badges row - prominent */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {agent.badges.includes("kyc") && (
                <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 12px", background: A_TOKENS.greenSoft, border: "1.5px solid #BBF7D0", borderRadius: 6 }}>
                  <span style={{ width: 22, height: 22, borderRadius: 11, background: A_TOKENS.green, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}><ACheck size={11}/></span>
                  <div>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 700, color: A_TOKENS.green, lineHeight: 1.2 }}>KYC</div>
                    <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.green }}>VNeID · 12/03/24</div>
                  </div>
                </div>
              )}
              {agent.badges.includes("license") && (
                <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 12px", background: "#F5F3FF", border: "1.5px solid #DDD6FE", borderRadius: 6 }}>
                  <span style={{ width: 22, height: 22, borderRadius: 11, background: "#5B21B6", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}><ACheck size={11}/></span>
                  <div>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 700, color: "#5B21B6", lineHeight: 1.2 }}>LICENSE</div>
                    <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: "#5B21B6" }}>#BĐS-2018-04287</div>
                  </div>
                </div>
              )}
              {agent.badges.includes("topagent2024") && (
                <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 12px", background: A_TOKENS.amberSoft, border: "1.5px solid #FDE68A", borderRadius: 6 }}>
                  <span style={{ fontSize: 14 }}>🏆</span>
                  <div>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 700, color: "#92400E", lineHeight: 1.2 }}>TOP AGENT</div>
                    <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: "#92400E" }}>2024 · Top 1%</div>
                  </div>
                </div>
              )}
              {brand && (
                <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 12px", background: A_TOKENS.accentSoft, border: "1.5px solid #BFDBFE", borderRadius: 6 }}>
                  <span style={{ width: 22, height: 22, borderRadius: 5, background: brand.cover, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 700, color: A_TOKENS.accent, lineHeight: 1.2 }}>VERIFIED BY</div>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.accent }}>{brand.name}</div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* CTAs */}
          <div style={{ width: 200, display: "flex", flexDirection: "column", gap: 8, paddingBottom: 4, flexShrink: 0 }}>
            <button style={{ width: "100%", height: 44, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Liên hệ tư vấn</button>
            <button style={{ width: "100%", height: 40, background: A_TOKENS.surface, color: A_TOKENS.text, border: `1px solid ${A_TOKENS.borderStrong}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Đặt lịch hẹn</button>
          </div>
        </div>

        {/* Social proof headline */}
        <div style={{ marginTop: 18, padding: "14px 18px", background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 8 }}>
          <div style={{ display: "flex", gap: 32, flexWrap: "wrap", alignItems: "baseline" }}>
            <div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 26, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.6, lineHeight: 1 }}>{agent.yearsExp}+</div>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.6, marginTop: 4, textTransform: "uppercase" }}>Năm kinh nghiệm</div>
            </div>
            <div style={{ width: 1, alignSelf: "stretch", background: A_TOKENS.border }} />
            <div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 26, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.6, lineHeight: 1 }}>{agent.sales}</div>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.6, marginTop: 4, textTransform: "uppercase" }}>Đã đóng</div>
            </div>
            <div style={{ width: 1, alignSelf: "stretch", background: A_TOKENS.border }} />
            <div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 26, fontWeight: 700, color: A_TOKENS.green, letterSpacing: -0.6, lineHeight: 1 }}>{agent.salesYTD.split(" ")[0]}</div>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.6, marginTop: 4, textTransform: "uppercase" }}>Doanh số 2025</div>
            </div>
            <div style={{ width: 1, alignSelf: "stretch", background: A_TOKENS.border }} />
            <div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 26, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.6, lineHeight: 1, display: "flex", alignItems: "center", gap: 6 }}>
                {fmtRating(agent.rating)} <AStars value={5} size={16}/>
              </div>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.6, marginTop: 4, textTransform: "uppercase" }}>{agent.reviewCount} reviews</div>
            </div>
            <div style={{ width: 1, alignSelf: "stretch", background: A_TOKENS.border }} />
            <div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 26, fontWeight: 700, color: A_TOKENS.green, letterSpacing: -0.6, lineHeight: 1 }}>{agent.responseRate}%</div>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 0.6, marginTop: 4, textTransform: "uppercase" }}>Phản hồi · {agent.responseTime}</div>
            </div>
          </div>
        </div>

        {/* Bio */}
        <p style={{ margin: "18px 0 0", fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text, lineHeight: 1.7, maxWidth: 760 }}>
          {agent.bio}
        </p>
      </div>
    </div>
  );
}

Object.assign(window, { AAgentHeroV2 });
