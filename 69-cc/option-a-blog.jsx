// Option A — Blog/News entity (platform · merchant · agent)
// Public list + detail. Categories filter.

function ABlogListScreen({ onBack, onOpenPost }) {
  const [activeOwner, setActiveOwner] = React.useState("all");
  const [activeCat, setActiveCat] = React.useState("all");
  const owners = [
    { id: "all", label: "Tất cả nguồn", count: BLOG_POSTS.length },
    { id: "platform", label: "Thodia Editorial", count: BLOG_POSTS.filter(p => p.owner === "platform").length, color: "#1E40AF" },
    { id: "merchant", label: "Merchant blogs", count: BLOG_POSTS.filter(p => p.owner === "merchant").length, color: "#5B21B6" },
    { id: "agent", label: "Agent posts", count: BLOG_POSTS.filter(p => p.owner === "agent").length, color: "#15803D" },
  ];
  const posts = BLOG_POSTS.filter(p => activeOwner === "all" || p.owner === activeOwner);
  const featured = posts.filter(p => p.featured)[0] || posts[0];
  const grid = posts.filter(p => p.id !== featured.id);

  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", background: A_TOKENS.bg }}>
      <div style={{ padding: "20px 28px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}` }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, marginBottom: 4 }}>THODIA · INSIGHTS & STORIES</div>
        <h1 style={{ margin: "2px 0 0", fontFamily: A_TOKENS.font, fontSize: 28, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.6 }}>Blog & Tin tức</h1>
        <p style={{ margin: "6px 0 0", fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text2, maxWidth: 760 }}>
          Nội dung từ Thodia editorial, merchants tự xuất bản, và các agent chia sẻ kinh nghiệm cá nhân. Filter theo nguồn hoặc chủ đề bên dưới.
        </p>

        <div style={{ display: "flex", gap: 6, marginTop: 14, flexWrap: "wrap" }}>
          {owners.map(o => (
            <button key={o.id} onClick={() => setActiveOwner(o.id)} style={{
              padding: "5px 12px", borderRadius: 100,
              border: `1px solid ${activeOwner === o.id ? (o.color || A_TOKENS.text) : A_TOKENS.border}`,
              background: activeOwner === o.id ? (o.color || A_TOKENS.text) : A_TOKENS.surface,
              color: activeOwner === o.id ? "#fff" : A_TOKENS.text,
              fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, cursor: "pointer",
            }}>{o.label} <span style={{ opacity: 0.65, fontFamily: A_TOKENS.mono, fontSize: 10 }}>{o.count}</span></button>
          ))}
        </div>
      </div>

      <div style={{ padding: "24px 28px 28px", display: "grid", gridTemplateColumns: "1fr 240px", gap: 24 }}>
        <div>
          {/* Featured */}
          <div onClick={() => onOpenPost?.(featured.id)} style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 10, overflow: "hidden", cursor: "pointer", marginBottom: 20 }}>
            <div style={{ height: 280, background: featured.cover, position: "relative" }}>
              <div style={{ position: "absolute", top: 16, left: 16, display: "flex", gap: 6 }}>
                <ABadge kind="top">★ NỔI BẬT</ABadge>
                <ABadge kind={featured.owner === "platform" ? "kyc" : featured.owner === "merchant" ? "license" : "verified"}>{featured.owner === "platform" ? "THODIA" : featured.owner === "merchant" ? "MERCHANT" : "AGENT"}</ABadge>
              </div>
            </div>
            <div style={{ padding: 22 }}>
              <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.accent, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>{featured.category.toUpperCase()}</div>
              <h2 style={{ margin: "0 0 10px", fontFamily: A_TOKENS.font, fontSize: 24, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.5, lineHeight: 1.3 }}>{featured.title}</h2>
              <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 14, color: A_TOKENS.text2, lineHeight: 1.65 }}>{featured.excerpt}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text3 }}>
                <span style={{ width: 24, height: 24, borderRadius: 12, background: A_TOKENS.text, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 10 }}>{featured.authorAvatar}</span>
                <span>{featured.author}</span>·<span>{featured.publishedAt}</span>·<span>{featured.readTime} phút đọc</span>·<span>{fmtNum(featured.views)} views</span>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
            {grid.map(p => <ABlogCard key={p.id} post={p} onClick={() => onOpenPost?.(p.id)} />)}
          </div>
        </div>

        {/* Sidebar */}
        <aside style={{ position: "sticky", top: 16, display: "flex", flexDirection: "column", gap: 14, height: "fit-content" }}>
          <ACard title="Chủ đề">
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {BLOG_CATEGORIES.map(c => (
                <button key={c.id} onClick={() => setActiveCat(c.id)} style={{ display: "flex", justifyContent: "space-between", padding: "6px 8px", border: "none", background: activeCat === c.id ? A_TOKENS.accentSoft : "transparent", color: activeCat === c.id ? A_TOKENS.accent : A_TOKENS.text, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: activeCat === c.id ? 600 : 500, borderRadius: 4, cursor: "pointer", textAlign: "left" }}>
                  <span>{c.label}</span>
                  <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3 }}>{c.count}</span>
                </button>
              ))}
            </div>
          </ACard>
          <ACard title="Subscribe">
            <p style={{ margin: "0 0 10px", fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.55 }}>Nhận bài viết mới mỗi tuần · không spam.</p>
            <input placeholder="Email của bạn" style={{ width: "100%", boxSizing: "border-box", height: 32, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 4, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, outline: "none", marginBottom: 6 }} />
            <button style={{ width: "100%", height: 32, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 4, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Subscribe</button>
          </ACard>
        </aside>
      </div>
    </div>
  );
}

function ABlogCard({ post, onClick }) {
  const ownerLabel = post.owner === "platform" ? "THODIA" : post.owner === "merchant" ? "MERCHANT" : "AGENT";
  const ownerColor = post.owner === "platform" ? A_TOKENS.accent : post.owner === "merchant" ? "#5B21B6" : "#15803D";
  return (
    <div onClick={onClick} style={{ background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8, overflow: "hidden", cursor: "pointer", transition: "border-color .15s, box-shadow .15s" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = A_TOKENS.borderStrong; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,.04)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = A_TOKENS.border; e.currentTarget.style.boxShadow = "none"; }}>
      <div style={{ height: 140, background: post.cover, position: "relative" }}>
        <span style={{ position: "absolute", top: 10, left: 10, padding: "2px 7px", borderRadius: 3, background: "rgba(255,255,255,0.95)", color: ownerColor, fontFamily: A_TOKENS.mono, fontSize: 9, fontWeight: 700, letterSpacing: 0.6 }}>{ownerLabel}</span>
      </div>
      <div style={{ padding: 14 }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.accent, fontWeight: 600, letterSpacing: 0.8, marginBottom: 5 }}>{post.category.toUpperCase()}</div>
        <h3 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 15, fontWeight: 700, color: A_TOKENS.text, lineHeight: 1.35, marginBottom: 6 }}>{post.title}</h3>
        <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.55, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{post.excerpt}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>
          <span style={{ width: 20, height: 20, borderRadius: 10, background: A_TOKENS.text2, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 9 }}>{post.authorAvatar}</span>
          <span>{post.author}</span>·<span>{post.readTime} phút</span>
        </div>
      </div>
    </div>
  );
}

// Blog post detail (compact reader)
function ABlogPostScreen({ postId, onBack }) {
  const post = BLOG_POSTS.find(p => p.id === postId) || BLOG_POSTS[0];
  const related = BLOG_POSTS.filter(p => p.id !== post.id && p.category === post.category).slice(0, 3);
  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", background: A_TOKENS.bg }}>
      <div style={{ padding: "14px 28px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}`, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>
        <button onClick={onBack} style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: "inherit", fontSize: "inherit", cursor: "pointer", padding: 0 }}>Blog</button>
        <span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span>
        <span>{post.category}</span>
      </div>

      <article style={{ maxWidth: 720, margin: "0 auto", padding: "32px 28px 48px" }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.accent, fontWeight: 600, letterSpacing: 1.2, marginBottom: 14 }}>{post.category.toUpperCase()}</div>
        <h1 style={{ margin: "0 0 14px", fontFamily: A_TOKENS.font, fontSize: 36, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.8, lineHeight: 1.2 }}>{post.title}</h1>
        <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 17, color: A_TOKENS.text2, lineHeight: 1.6 }}>{post.excerpt}</p>

        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "20px 0", marginTop: 22, marginBottom: 22, borderTop: `1px solid ${A_TOKENS.border}`, borderBottom: `1px solid ${A_TOKENS.border}` }}>
          <span style={{ width: 44, height: 44, borderRadius: 22, background: A_TOKENS.text, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 16 }}>{post.authorAvatar}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, color: A_TOKENS.text }}>{post.author}</div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginTop: 2 }}>{post.publishedAt} · {post.readTime} phút đọc · {fmtNum(post.views)} views</div>
          </div>
          <button style={{ padding: "7px 14px", border: `1px solid ${A_TOKENS.borderStrong}`, background: A_TOKENS.surface, color: A_TOKENS.text, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 500, borderRadius: 5, cursor: "pointer" }}>+ Theo dõi</button>
        </div>

        <div style={{ height: 320, background: post.cover, borderRadius: 8, marginBottom: 22 }} />

        {/* Body sample */}
        <div style={{ fontFamily: A_TOKENS.font, fontSize: 16, color: A_TOKENS.text, lineHeight: 1.85 }}>
          <p>Theo dữ liệu cập nhật từ hệ thống Thodia, trong tháng 5/2026 thị trường BĐS Q.1 TP.HCM ghi nhận những biến động đáng chú ý ở phân khúc cho thuê căn hộ cao cấp. Mặt bằng giá thuê trung bình tăng 8% so với quý trước, đặc biệt với nhóm 2-3PN view sông tại các dự án Vinhomes Golden River, The Marq, và Empire City.</p>
          <h2 style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.3, margin: "32px 0 14px" }}>Nguyên nhân chính</h2>
          <p>Nguồn cung mới gần như đứng yên trong khi nhu cầu thuê từ expat tăng 22% so với cùng kỳ năm trước — đặc biệt từ các nhóm chuyên gia công nghệ Singapore, Hàn Quốc đến Việt Nam làm việc.</p>
          <ul style={{ paddingLeft: 22, margin: "14px 0" }}>
            <li>Văn phòng FDI thuê căn hộ cho nhân viên: 38% lead</li>
            <li>Cá nhân expat tự thuê: 42% lead</li>
            <li>Khách Việt thuê ngắn hạn cho gia đình ra trung tâm: 20% lead</li>
          </ul>
          <p>Dự báo trong Q3/2026, giá thuê có thể tăng tiếp 3-5% trước khi 2 dự án mới hoàn thành cuối năm.</p>
        </div>
      </article>

      {related.length > 0 && (
        <div style={{ background: "#FAFAF9", padding: "32px 28px", borderTop: `1px solid ${A_TOKENS.border}` }}>
          <h3 style={{ margin: "0 0 14px", fontFamily: A_TOKENS.font, fontSize: 18, fontWeight: 700, color: A_TOKENS.text }}>Bài liên quan</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
            {related.map(p => <ABlogCard key={p.id} post={p} onClick={() => {}} />)}
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { ABlogListScreen, ABlogPostScreen, ABlogCard });
