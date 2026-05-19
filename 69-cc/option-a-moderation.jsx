// Option A — Merchant moderation panels (Reviews + Q&A + Posts).
// Plugs into existing AMerchantScreen as extra tabs.

// ─── Reviews moderation panel ─────────────────────────────────────
function AMerchantReviewsModPanel() {
  const [selectedId, setSelectedId] = React.useState(REVIEW_QUEUE[0].id);
  const [filter, setFilter] = React.useState("all");
  const filtered = REVIEW_QUEUE.filter(r => filter === "all" || r.status === filter);
  const review = REVIEW_QUEUE.find(r => r.id === selectedId) || REVIEW_QUEUE[0];
  const agent = AGENTS.find(a => a.id === review.agentId);

  const statusMeta = {
    "pending-merchant-reply": { label: "Cần phản hồi", fg: A_TOKENS.amber, bg: A_TOKENS.amberSoft },
    "auto-published": { label: "Đã đăng tự động", fg: A_TOKENS.green, bg: A_TOKENS.greenSoft },
    "flagged": { label: "AI flag · cần xét", fg: A_TOKENS.rose, bg: "#FEF2F2" },
    "approved": { label: "Đã duyệt", fg: A_TOKENS.green, bg: A_TOKENS.greenSoft },
    "rejected": { label: "Đã ẩn", fg: A_TOKENS.text3, bg: "#FAFAF9" },
  };

  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "hidden", display: "flex", background: A_TOKENS.bg }}>
      {/* List */}
      <div style={{ width: 400, borderRight: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "14px 16px 10px", borderBottom: `1px solid ${A_TOKENS.border}` }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 10 }}>
            <h2 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.3 }}>Reviews</h2>
            <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3 }}>{REVIEW_QUEUE.length} · {REVIEW_QUEUE.filter(r => r.status === "flagged").length} flagged</span>
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            {[["all", "Tất cả"], ["pending-merchant-reply", "Cần reply"], ["flagged", "AI flag"], ["auto-published", "Auto đăng"]].map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)} style={{
                border: `1px solid ${filter === k ? A_TOKENS.text : A_TOKENS.border}`,
                background: filter === k ? A_TOKENS.text : "transparent",
                color: filter === k ? "#fff" : A_TOKENS.text2,
                fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 500, padding: "3px 8px", borderRadius: 4, cursor: "pointer",
              }}>{l}</button>
            ))}
          </div>
        </div>
        <div className="scroll-y" style={{ flex: 1, overflow: "auto" }}>
          {filtered.map(r => {
            const st = statusMeta[r.status];
            const active = r.id === selectedId;
            return (
              <div key={r.id} onClick={() => setSelectedId(r.id)} style={{
                padding: "12px 16px", borderBottom: `1px solid ${A_TOKENS.border}`, borderLeft: `3px solid ${active ? A_TOKENS.accent : "transparent"}`,
                background: active ? A_TOKENS.accentSoft : "transparent", cursor: "pointer",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <AStars value={r.rating} size={11} />
                  <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text, flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.author}</span>
                  <span style={{ display: "inline-block", padding: "1px 6px", borderRadius: 3, fontFamily: A_TOKENS.font, fontSize: 10, fontWeight: 600, background: st.bg, color: st.fg, flexShrink: 0 }}>{st.label}</span>
                </div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, marginBottom: 3 }}>Về {AGENTS.find(a => a.id === r.agentId)?.name} · {r.date}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.4, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{r.content}</div>
                {r.flagScore && (
                  <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.rose, fontWeight: 600 }}>AI score · {r.flagScore}%</span>
                    <div style={{ flex: 1, height: 3, background: "#F5F5F4", borderRadius: 2, overflow: "hidden" }}>
                      <div style={{ width: `${r.flagScore}%`, height: "100%", background: A_TOKENS.rose }} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail */}
      <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "20px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
          <div>
            <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, letterSpacing: 1, marginBottom: 4 }}>{review.id.toUpperCase()} · {review.date}</div>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <h2 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>{review.author}</h2>
              <AStars value={review.rating} size={18}/>
              <span style={{ fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, color: A_TOKENS.text }}>{review.rating}.0</span>
            </div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, marginTop: 4 }}>
              Về agent: <span style={{ color: A_TOKENS.accent, fontWeight: 500 }}>{agent?.name}</span>
              {review.transactionId && <> · Giao dịch <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text }}>{review.transactionId}</span></>}
            </div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <button style={{ padding: "8px 14px", border: "none", background: A_TOKENS.green, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>✓ Duyệt</button>
            <button style={{ padding: "8px 14px", border: `1px solid ${A_TOKENS.rose}`, background: A_TOKENS.surface, color: A_TOKENS.rose, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>✕ Ẩn</button>
            <button style={{ padding: "8px 12px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, borderRadius: 5, cursor: "pointer" }}>Báo cáo Thodia</button>
          </div>
        </div>

        {review.flagReasons && (
          <div style={{ padding: 14, background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 8, marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.rose, fontWeight: 600, letterSpacing: 1 }}>⚠ AI FRAUD DETECTION · SCORE {review.flagScore}%</span>
            </div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, marginBottom: 8, lineHeight: 1.55 }}>Hệ thống phát hiện <strong>{review.flagReasons.length} dấu hiệu bất thường</strong>:</div>
            <ul style={{ margin: 0, paddingLeft: 18, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, lineHeight: 1.7 }}>
              {review.flagReasons.map(r => <li key={r}>{r}</li>)}
            </ul>
          </div>
        )}

        <ACard title="Nội dung đánh giá">
          <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text, lineHeight: 1.65 }}>{review.content}</p>
        </ACard>

        <div style={{ height: 14 }} />

        <ACard title="Bối cảnh khách hàng">
          <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", rowGap: 8, columnGap: 12, fontFamily: A_TOKENS.font, fontSize: 13 }}>
            <span style={{ color: A_TOKENS.text2 }}>Khách hàng</span>
            <span style={{ color: A_TOKENS.text, fontWeight: 500 }}>{review.author}</span>
            <span style={{ color: A_TOKENS.text2 }}>KYC khách hàng</span>
            <span style={{ color: review.verified ? A_TOKENS.green : A_TOKENS.rose }}>{review.verified ? "✓ Đã KYC qua VNeID" : "✕ Chưa KYC"}</span>
            <span style={{ color: A_TOKENS.text2 }}>Account tuổi</span>
            <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text }}>{review.verified ? "8 tháng" : "5 ngày"}</span>
            <span style={{ color: A_TOKENS.text2 }}>Số review trước đó</span>
            <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text }}>{review.verified ? "12 reviews" : "0 reviews"}</span>
            <span style={{ color: A_TOKENS.text2 }}>Giao dịch xác minh</span>
            <span style={{ fontFamily: A_TOKENS.mono, color: review.transactionId ? A_TOKENS.green : A_TOKENS.rose }}>{review.transactionId || "Không có"}</span>
            <span style={{ color: A_TOKENS.text2 }}>IP & thiết bị</span>
            <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text }}>123.16.xx.xx · iPhone Safari · TP.HCM</span>
          </div>
        </ACard>

        <div style={{ height: 14 }} />

        {review.rating <= 3 ? (
          <ACard title="Trả lời công khai (recommended cho review ≤ 3★)">
            <textarea placeholder="Cảm ơn quý khách đã chia sẻ. Chúng tôi xin lỗi vì..." style={{ width: "100%", boxSizing: "border-box", minHeight: 100, padding: 12, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none", resize: "vertical" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
              <div style={{ display: "flex", gap: 6 }}>
                <button style={{ padding: "5px 11px", border: `1px solid ${A_TOKENS.border}`, background: "transparent", fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, borderRadius: 4, cursor: "pointer" }}>Template: Xin lỗi</button>
                <button style={{ padding: "5px 11px", border: `1px solid ${A_TOKENS.border}`, background: "transparent", fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, borderRadius: 4, cursor: "pointer" }}>Template: Mời quay lại</button>
                <button style={{ padding: "5px 11px", border: `1px solid ${A_TOKENS.border}`, background: "transparent", fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, borderRadius: 4, cursor: "pointer" }}>AI gợi ý</button>
              </div>
              <button style={{ padding: "6px 14px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>Đăng phản hồi</button>
            </div>
          </ACard>
        ) : (
          <ACard title="Trả lời cảm ơn (optional cho review ≥ 4★)">
            <p style={{ margin: "0 0 10px", fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text2, lineHeight: 1.55 }}>Review tích cực — Thodia tự động đăng lên profile. Bạn có thể gửi lời cảm ơn cá nhân hoá nếu muốn.</p>
            <button style={{ padding: "6px 14px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, borderRadius: 5, cursor: "pointer" }}>+ Soạn lời cảm ơn</button>
          </ACard>
        )}
      </div>
    </div>
  );
}

// ─── Q&A moderation panel ─────────────────────────────────────────
function AMerchantQAModPanel() {
  const [filter, setFilter] = React.useState("pending");
  const allQs = QUESTIONS;
  const pending = allQs.filter(q => !q.answers.length);
  const answered = allQs.filter(q => q.answers.length);
  const filtered = filter === "pending" ? pending : filter === "answered" ? answered : allQs;

  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "20px 28px 28px", background: A_TOKENS.bg }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 16 }}>
        <ADashKpiInline label="Tổng câu hỏi" value={String(allQs.length)} sub="30 ngày" />
        <ADashKpiInline label="Chờ trả lời" value={String(pending.length)} sub="2 quá hạn 48h" amber />
        <ADashKpiInline label="Đã trả lời" value={String(answered.length)} sub={`${Math.round(answered.length / allQs.length * 100)}% completion`} green />
        <ADashKpiInline label="Time-to-reply TB" value="4.2h" sub="< 48h target" green />
      </div>

      <div style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, padding: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ display: "flex", gap: 4 }}>
            {[["pending", `Chờ trả lời (${pending.length})`], ["answered", `Đã trả lời (${answered.length})`], ["all", "Tất cả"]].map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)} style={{
                border: `1px solid ${filter === k ? A_TOKENS.text : A_TOKENS.border}`,
                background: filter === k ? A_TOKENS.text : A_TOKENS.surface,
                color: filter === k ? "#fff" : A_TOKENS.text2,
                fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, padding: "5px 12px", borderRadius: 4, cursor: "pointer",
              }}>{l}</button>
            ))}
          </div>
          <button style={{ padding: "6px 12px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>+ Đăng FAQ phổ biến</button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map(q => {
            const entity = q.entityType === "location" ? LOCATIONS.find(l => l.id === q.entityId)?.name : AGENTS.find(a => a.id === q.entityId)?.name;
            return (
              <div key={q.id} style={{ padding: 14, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
                      <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{q.author}</span>
                      <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3 }}>{q.askedAt}</span>
                      <ABadge kind={q.entityType === "location" ? "kyc" : "license"}>{q.entityType === "location" ? "Tại địa điểm" : "Agent"} · {entity?.split("·").slice(-1)[0].trim() || "—"}</ABadge>
                      {q.pendingFlag && <ABadge kind="top">Quá hạn 48h</ABadge>}
                    </div>
                    <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text, lineHeight: 1.55 }}>{q.question}</p>
                  </div>
                </div>
                {q.answers.length ? (
                  <div style={{ marginLeft: 20, padding: 10, background: A_TOKENS.accentSoft, border: `1px solid #BFDBFE`, borderRadius: 5 }}>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.accent, fontWeight: 600, marginBottom: 4 }}>↳ {q.answers[0].author} · {q.answers[0].repliedAt}</div>
                    <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, lineHeight: 1.55 }}>{q.answers[0].content}</p>
                  </div>
                ) : (
                  <div style={{ marginTop: 10, padding: 10, background: "#FAFAF9", borderRadius: 5, display: "flex", gap: 8 }}>
                    <textarea placeholder="Soạn câu trả lời chính thức..." style={{ flex: 1, minHeight: 56, padding: 10, border: `1px solid ${A_TOKENS.border}`, borderRadius: 4, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, outline: "none", resize: "vertical" }} />
                    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                      <button style={{ padding: "6px 12px", border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, borderRadius: 4, cursor: "pointer", whiteSpace: "nowrap" }}>Đăng trả lời</button>
                      <button style={{ padding: "6px 12px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 11, borderRadius: 4, cursor: "pointer", whiteSpace: "nowrap" }}>AI gợi ý</button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Posts composer panel ────────────────────────────────────────
function AMerchantPostsPanel() {
  const [showCompose, setShowCompose] = React.useState(false);
  const [postType, setPostType] = React.useState("offer");
  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "20px 28px 28px", background: A_TOKENS.bg }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 16 }}>
        <ADashKpiInline label="Bài đăng tháng" value={String(POSTS.length)} sub="trên 4 location" />
        <ADashKpiInline label="Reach tổng" value={fmtNum(POSTS.reduce((s, p) => s + p.views, 0))} sub="views" />
        <ADashKpiInline label="Engagement" value={fmtNum(POSTS.reduce((s, p) => s + p.clicks, 0))} sub="clicks → CTA" green />
        <ADashKpiInline label="CTR TB" value="3.8%" sub="benchmark 2.4%" green />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, alignItems: "start" }}>
        <ACard title={`${POSTS.length} bài đăng`}>
          <button onClick={() => setShowCompose(true)} style={{ width: "100%", padding: "10px 14px", border: `1.5px dashed ${A_TOKENS.borderStrong}`, background: "#FAFAF9", color: A_TOKENS.text, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, borderRadius: 6, cursor: "pointer", marginBottom: 12 }}>+ Tạo bài đăng mới</button>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {POSTS.map(p => (
              <div key={p.id} style={{ display: "flex", gap: 10, padding: 10, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6 }}>
                <div style={{ width: 56, height: 56, borderRadius: 5, background: p.cover, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 3 }}>
                    <ABadge kind={p.type === "offer" || p.type === "menu" ? "top" : p.type === "event" ? "license" : "kyc"}>{p.type.toUpperCase()}</ABadge>
                    {p.validUntil && <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>đến {p.validUntil}</span>}
                  </div>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, lineHeight: 1.3 }}>{p.title}</div>
                  <div style={{ display: "flex", gap: 10, marginTop: 4, fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>
                    <span>{p.publishedAt}</span>·<span>{fmtNum(p.views)} views</span>·<span>{p.clicks} clicks</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ACard>

        <ACard title={showCompose ? "Soạn bài đăng" : "Lịch sử & lên lịch"}>
          {showCompose ? (
            <>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 8 }}>Loại bài đăng</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6, marginBottom: 14 }}>
                {[["offer", "Ưu đãi", "🎁"], ["update", "Cập nhật", "📢"], ["event", "Sự kiện", "📅"], ["menu", "Menu/SP", "🍽"]].map(([k, l, i]) => (
                  <button key={k} onClick={() => setPostType(k)} style={{
                    padding: "10px 6px", textAlign: "center",
                    border: `1.5px solid ${postType === k ? A_TOKENS.accent : A_TOKENS.border}`,
                    background: postType === k ? A_TOKENS.accentSoft : A_TOKENS.surface,
                    color: postType === k ? A_TOKENS.accent : A_TOKENS.text,
                    fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 600, borderRadius: 6, cursor: "pointer",
                  }}>
                    <div style={{ fontSize: 16, marginBottom: 4 }}>{i}</div>{l}
                  </button>
                ))}
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 6 }}>Tiêu đề</div>
              <input placeholder="Vd: Khuyến mãi tháng 5 · Tư vấn miễn phí" style={{ width: "100%", boxSizing: "border-box", height: 36, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none", marginBottom: 10 }} />
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 6 }}>Nội dung</div>
              <textarea placeholder="Mô tả ngắn gọn 2-3 câu..." style={{ width: "100%", boxSizing: "border-box", minHeight: 80, padding: 10, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none", resize: "vertical", marginBottom: 10 }} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
                <div>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 6 }}>CTA</div>
                  <select style={{ width: "100%", boxSizing: "border-box", height: 34, padding: "0 8px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, background: A_TOKENS.surface }}>
                    <option>Đặt lịch ngay</option>
                    <option>Liên hệ tư vấn</option>
                    <option>Xem chi tiết</option>
                    <option>Mua ngay</option>
                  </select>
                </div>
                <div>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 6 }}>Áp dụng đến</div>
                  <input defaultValue="31/05/2026" style={{ width: "100%", boxSizing: "border-box", height: 34, padding: "0 8px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text, outline: "none" }} />
                </div>
              </div>
              <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, marginBottom: 6 }}>Đăng tại</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 14 }}>
                {LOCATIONS.filter(l => l.brand === "nhatot").slice(0, 3).map((l, i) => (
                  <label key={l.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 8px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 4, cursor: "pointer" }}>
                    <input type="checkbox" defaultChecked={i === 0} style={{ accentColor: A_TOKENS.accent }} />
                    <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text }}>{l.name}</span>
                  </label>
                ))}
                <label style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 8px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 4, cursor: "pointer" }}>
                  <input type="checkbox" style={{ accentColor: A_TOKENS.accent }} />
                  <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, fontStyle: "italic" }}>Đăng tại tất cả {LOCATIONS.filter(l => l.brand === "nhatot").length} chi nhánh</span>
                </label>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setShowCompose(false)} style={{ flex: 1, height: 38, background: A_TOKENS.surface, color: A_TOKENS.text2, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Lưu nháp</button>
                <button style={{ flex: 1, height: 38, background: "transparent", color: A_TOKENS.text, border: `1px solid ${A_TOKENS.borderStrong}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>📅 Lên lịch</button>
                <button style={{ flex: 2, height: 38, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Đăng ngay</button>
              </div>
            </>
          ) : (
            <>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
                <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 2 }}>BÀI ĐANG CHỜ ĐĂNG</div>
                {[
                  ["Hội thảo BĐS Q.2", "Lên lịch · 25/05 · 14:00"],
                  ["Menu Hè (Hương Việt)", "Lên lịch · 18/05 · 09:00"],
                ].map(([t, w]) => (
                  <div key={t} style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5 }}>
                    <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, fontWeight: 500 }}>{t}</span>
                    <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3 }}>{w}</span>
                  </div>
                ))}
              </div>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 8 }}>TOP POSTS · 30 NGÀY</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {POSTS.slice().sort((a, b) => b.clicks - a.clicks).slice(0, 3).map(p => (
                  <div key={p.id} style={{ display: "flex", gap: 10, padding: 10, background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 4, background: p.cover, flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.title}</div>
                      <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, marginTop: 2 }}>{p.clicks} clicks · CTR {((p.clicks / p.views) * 100).toFixed(1)}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </ACard>
      </div>
    </div>
  );
}

Object.assign(window, { AMerchantReviewsModPanel, AMerchantQAModPanel, AMerchantPostsPanel });
