// Thodia — design canvas v4 · MERGED & CONSOLIDATED.
// Single source of truth: mỗi feature có 1 zone chính, không tách v1/v2.
// All defaults now use latest versions (auth v2, search v3, simple onboarding, agent hero v2).

const DESKTOP_W = 1280;
const DESKTOP_H = 860;
const MOBILE_W = 390;
const MOBILE_H = 780;

function Artboard({ children, w = DESKTOP_W, h = DESKTOP_H }) {
  return (
    <div style={{ width: w, height: h, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      {children}
    </div>
  );
}

function App() {
  return (
    <DesignCanvas minScale={0.04} maxScale={3}>

      {/* ── 0 · BRIEF ───────────────────────────────────────────── */}
      <DCSection id="intro" title="Thodia · Directory platform" subtitle="Multi-sided · 4 user types · 100% Local-SEO compliant. Bộ UI hoàn chỉnh cho phase coding.">
        <DCArtboard id="brief" label="Brief & decisions" width={680} height={DESKTOP_H}>
          <BriefCard />
        </DCArtboard>
        <DCArtboard id="zones-map" label="Zone & entity map" width={DESKTOP_W - 80} height={DESKTOP_H}>
          <ZonesMapCard />
        </DCArtboard>
      </DCSection>

      {/* ── A · AUTH ────────────────────────────────────────────── */}
      <DCSection id="auth" title="A · Đăng nhập / Đăng ký" subtitle="Email + OTP 6 số. Email gửi có link auto-login (Slack/Notion-style) hoặc copy OTP về tab cũ. 1 user · N workspace.">
        <DCArtboard id="a-email" label="A1 · Nhập email" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA mode="auth" initialAuthStep="email" /></Artboard>
        </DCArtboard>
        <DCArtboard id="a-otp" label="A2 · OTP + magic link callout" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA mode="auth" initialAuthStep="verify" /></Artboard>
        </DCArtboard>
        <DCArtboard id="a-complete" label="A3 · Hoàn tất profile (tên + phone)" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA mode="auth" initialAuthStep="success" /></Artboard>
        </DCArtboard>
        <DCArtboard id="am-auth" label="A·m · Mobile auth" width={MOBILE_W} height={MOBILE_H}>
          <Artboard w={MOBILE_W} h={MOBILE_H}>
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}><AMAuthScreen onBack={() => {}} /></div>
          </Artboard>
        </DCArtboard>
      </DCSection>

      {/* ── B · PUBLIC SEARCH ────────────────────────────────────── */}
      <DCSection id="discovery" title="B · Public search · Category-first" subtitle="Danh mục là filter chính (sidebar pills · visible). Entity loại phụ. City dropdown searchable. Xe cộ subcategories.">
        <DCArtboard id="b-search-all" label="B1 · Tất cả category" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="search" /></Artboard>
        </DCArtboard>
        <DCArtboard id="b-search-vehicle" label="B2 · Xe cộ category (active + subcategories)" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="search-v3" /></Artboard>
        </DCArtboard>
        <DCArtboard id="bm-mixed" label="B·m · Mobile search" width={MOBILE_W} height={MOBILE_H}>
          <Artboard w={MOBILE_W} h={MOBILE_H}>
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#F5F5F4" }}>
              <AMStatusBar />
              <AMSearchMixedScreen onSelectAgent={() => {}} onSelectLocation={() => {}} onSelectBrand={() => {}} onSelectProduct={() => {}} onSelectProject={() => {}} />
              <AMTabBar screen="search" onScreen={() => {}} />
            </div>
          </Artboard>
        </DCArtboard>
      </DCSection>

      {/* ── C · ENTITY PROFILES ────────────────────────────────── */}
      <DCSection id="profiles" title="C · Entity profiles" subtitle="Agent (hero v2: cover + 180px avatar + trust badges + social proof + video intro) · Location · Brand · Product · Project.">
        <DCArtboard id="c-agent" label="C1 · Agent profile (hero v2)" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="agent" initialAgent="minhanh" /></Artboard>
        </DCArtboard>
        <DCArtboard id="c-location-bds" label="C2 · Location · BĐS" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="location" initialLocation="nhatot-q1" /></Artboard>
        </DCArtboard>
        <DCArtboard id="c-location-fb" label="C3 · Location · F&B (có Menu tab)" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="location" initialLocation="huongviet-hk" /></Artboard>
        </DCArtboard>
        <DCArtboard id="c-product" label="C4 · Product detail · BĐS (lead-gen CTA)" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="product" initialProduct="p101" /></Artboard>
        </DCArtboard>
        <DCArtboard id="c-product-fb" label="C4b · Product detail · F&B (Add to cart)" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="product" initialProduct="p108" /></Artboard>
        </DCArtboard>
        <DCArtboard id="cm-product-fb" label="C·m3 · Mobile product F&B (sticky qty + Add)" width={MOBILE_W} height={MOBILE_H}>
          <Artboard w={MOBILE_W} h={MOBILE_H}><OptionAMobile initialScreen="product" initialProduct="p108" /></Artboard>
        </DCArtboard>
        <DCArtboard id="cm-agent" label="C·m1 · Mobile agent" width={MOBILE_W} height={MOBILE_H}>
          <Artboard w={MOBILE_W} h={MOBILE_H}><OptionAMobile initialScreen="agent" initialAgent="minhanh" /></Artboard>
        </DCArtboard>
        <DCArtboard id="cm-location" label="C·m2 · Mobile location" width={MOBILE_W} height={MOBILE_H}>
          <Artboard w={MOBILE_W} h={MOBILE_H}><OptionAMobile initialScreen="location" initialLocation="huongviet-hk" /></Artboard>
        </DCArtboard>
      </DCSection>

      {/* ── D · BRAND (2 OWNERSHIP) ────────────────────────────── */}
      <DCSection id="brands" title="D · Brand · 2 loại ownership" subtitle="Platform brand (Vinhomes) Thodia maintain · Merchant brand (Nhà Tốt) riêng. BĐS có Projects tab · BH có Plans comparison.">
        <DCArtboard id="d-merchant" label="D1 · Merchant brand · Nhà Tốt" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="brand" initialBrand="nhatot" /></Artboard>
        </DCArtboard>
        <DCArtboard id="d-platform" label="D2 · Platform brand · Vinhomes" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="brand" initialBrand="vinhomes" /></Artboard>
        </DCArtboard>
        <DCArtboard id="d-bh-plans" label="D3 · BH brand · Plans comparison" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="brand" initialBrand="baoan" /></Artboard>
        </DCArtboard>
      </DCSection>

      {/* ── E · PROJECT (BĐS) ──────────────────────────────────── */}
      <DCSection id="projects" title="E · Project · BĐS development" subtitle="Vinhomes Grand Park style · cross-merchant agents · 8 tabs (tổng quan/căn/mặt bằng/tiến độ/tiện ích/agents/tài chính/schema).">
        <DCArtboard id="e-project-vh" label="E1 · Vinhomes Grand Park" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="project" initialProject="vh-grand-park" /></Artboard>
        </DCArtboard>
        <DCArtboard id="em-project" label="E·m · Mobile project" width={MOBILE_W} height={MOBILE_H}>
          <Artboard w={MOBILE_W} h={MOBILE_H}>
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#F5F5F4" }}>
              <AMStatusBar />
              <AMProjectScreen projectId="vh-grand-park" onBack={() => {}} onSelectAgent={() => {}} onSelectProduct={() => {}} />
            </div>
          </Artboard>
        </DCArtboard>
      </DCSection>

      {/* ── F · ONBOARDING (1-STEP) ──────────────────────────── */}
      <DCSection id="onboarding" title="F · Onboarding · 1 step" subtitle="Cá nhân/Agent: email + tên + phone. Merchant: tên + email + MST. Mọi việc khác làm sau trong Settings.">
        <DCArtboard id="f-onb-customer" label="F1 · Customer/User · 1 step" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="simple-onboarding-customer" /></Artboard>
        </DCArtboard>
        <DCArtboard id="f-onb-agent" label="F2 · Agent · 1 step (hint: KYC sau)" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="onboarding" /></Artboard>
        </DCArtboard>
        <DCArtboard id="f-onb-merchant" label="F3 · Merchant · 1 step (GPKD sau)" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="merchant-onboarding" /></Artboard>
        </DCArtboard>
      </DCSection>

      {/* ── G · WORKSPACE · PERSONAL ─────────────────────────── */}
      <DCSection id="ws-personal" title="G · Workspace · Personal" subtitle="Notion-style sidebar · saved · history · my agent profiles (multi-merchant).">
        <DCArtboard id="g-personal-saved" label="G1 · Đã lưu" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA mode="workspace" initialWorkspaceId="ws-personal-quan" initialWorkspaceItem="saved-agents" /></Artboard>
        </DCArtboard>
        <DCArtboard id="g-personal-search" label="G2 · Search trong workspace" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA mode="workspace" initialWorkspaceId="ws-personal-quan" initialWorkspaceItem="search" /></Artboard>
        </DCArtboard>
        <DCArtboard id="g-personal-profiles" label="G3 · Agent profiles của tôi" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA mode="workspace" initialWorkspaceId="ws-personal-quan" initialWorkspaceItem="agent-profiles" /></Artboard>
        </DCArtboard>
        <DCArtboard id="gm-personal" label="G·m · Mobile personal" width={MOBILE_W} height={MOBILE_H}>
          <Artboard w={MOBILE_W} h={MOBILE_H}>
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#F5F5F4", position: "relative" }}>
              <AMWorkspaceShell initialWorkspaceId="ws-personal-quan" initialItem="saved-agents" />
            </div>
          </Artboard>
        </DCArtboard>
      </DCSection>

      {/* ── H · WORKSPACE · MERCHANT ─────────────────────────── */}
      <DCSection id="ws-merchant" title="H · Workspace · Merchant" subtitle="9 sections: Tổng quan · Orders · Inbox · Reviews mod · Q&A · Posts · Brands mgmt · Projects · Members.">
        <DCArtboard id="h-overview" label="H1 · Tổng quan" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA mode="workspace" initialWorkspaceId="ws-nhatot" initialWorkspaceItem="overview" /></Artboard>
        </DCArtboard>
        <DCArtboard id="h-reviews-mod" label="H2 · Reviews moderation" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA mode="workspace" initialWorkspaceId="ws-nhatot" initialWorkspaceItem="reviews-mod" /></Artboard>
        </DCArtboard>
        <DCArtboard id="h-qa" label="H3 · Q&A" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA mode="workspace" initialWorkspaceId="ws-nhatot" initialWorkspaceItem="qa" /></Artboard>
        </DCArtboard>
        <DCArtboard id="h-posts" label="H4 · Posts composer" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA mode="workspace" initialWorkspaceId="ws-nhatot" initialWorkspaceItem="posts" /></Artboard>
        </DCArtboard>
        <DCArtboard id="h-brands" label="H5 · Brands quản lý (riêng + platform mapping)" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA mode="workspace" initialWorkspaceId="ws-nhatot" initialWorkspaceItem="brands-mgmt" /></Artboard>
        </DCArtboard>
        <DCArtboard id="h-projects" label="H6 · Projects (BĐS-specific)" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA mode="workspace" initialWorkspaceId="ws-nhatot" initialWorkspaceItem="projects" /></Artboard>
        </DCArtboard>
        <DCArtboard id="h-members" label="H7 · Members & multi-agent-profile" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA mode="workspace" initialWorkspaceId="ws-nhatot" initialWorkspaceItem="members" /></Artboard>
        </DCArtboard>
        <DCArtboard id="hm-merchant" label="H·m · Mobile merchant workspace" width={MOBILE_W} height={MOBILE_H}>
          <Artboard w={MOBILE_W} h={MOBILE_H}>
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#F5F5F4", position: "relative" }}>
              <AMWorkspaceShell initialWorkspaceId="ws-nhatot" initialItem="orders" />
            </div>
          </Artboard>
        </DCArtboard>
      </DCSection>

      {/* ── I · WORKSPACE · PLATFORM ADMIN ───────────────────── */}
      <DCSection id="ws-platform" title="I · Workspace · Platform admin (Thodia ops)" subtitle="KYC review · fraud · merchant applications · platform brands · schema health.">
        <DCArtboard id="i-apps" label="I1 · Applications" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA mode="workspace" initialWorkspaceId="ws-thodia-platform" initialWorkspaceItem="applications" /></Artboard>
        </DCArtboard>
        <DCArtboard id="i-kyc" label="I2 · KYC queue" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA mode="workspace" initialWorkspaceId="ws-thodia-platform" initialWorkspaceItem="kyc-queue" /></Artboard>
        </DCArtboard>
        <DCArtboard id="i-fraud" label="I3 · Fraud detection" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA mode="workspace" initialWorkspaceId="ws-thodia-platform" initialWorkspaceItem="fraud" /></Artboard>
        </DCArtboard>
        <DCArtboard id="i-platform-brands" label="I4 · Platform brands management" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA mode="workspace" initialWorkspaceId="ws-thodia-platform" initialWorkspaceItem="platform-brands" /></Artboard>
        </DCArtboard>
        <DCArtboard id="im-platform" label="I·m · Mobile platform ops" width={MOBILE_W} height={MOBILE_H}>
          <Artboard w={MOBILE_W} h={MOBILE_H}>
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#F5F5F4", position: "relative" }}>
              <AMWorkspaceShell initialWorkspaceId="ws-thodia-platform" initialItem="kyc-queue" />
            </div>
          </Artboard>
        </DCArtboard>
      </DCSection>

      {/* ── J · ORDER CROSS-ACCOUNT ─────────────────────────── */}
      <DCSection id="cross-account" title="J · Order · 1 đơn · 2 góc nhìn" subtitle="Cùng ORD-2026-04812 · agent view (Hoa hồng dự kiến ₫78M) vs merchant view (Doanh thu ₫7.8B). Timeline có marker A/M/·.">
        <DCArtboard id="j-agent" label="J1 · Agent perspective" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="order-detail-agent" /></Artboard>
        </DCArtboard>
        <DCArtboard id="j-merchant" label="J2 · Merchant perspective" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="order-detail-merchant" /></Artboard>
        </DCArtboard>
      </DCSection>

      {/* ── K · CART & CHECKOUT ──────────────────────────────── */}
      <DCSection id="cart" title="K · Cart & Checkout · sản phẩm vật thể" subtitle="Áp dụng Xe cộ · Tech · F&B delivery. BĐS/BH/TC vẫn dùng contact agent (không cart). Top nav có icon 🛒.">
        <DCArtboard id="k-cart" label="K1 · Cart (mixed: xe + F&B)" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="cart" /></Artboard>
        </DCArtboard>
        <DCArtboard id="k-checkout" label="K2 · Checkout · payment + legal upload" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="checkout" /></Artboard>
        </DCArtboard>
      </DCSection>

      {/* ── L · BLOG/NEWS ──────────────────────────────────── */}
      <DCSection id="blog" title="L · Blog & News · 3 owner types" subtitle="Platform editorial (Thodia) · Merchant blog · Agent posts. SEO content + category filter.">
        <DCArtboard id="l-list" label="L1 · Blog list · featured + grid" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="blog" /></Artboard>
        </DCArtboard>
        <DCArtboard id="l-post" label="L2 · Blog post reader" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="blog-post" initialProduct="b1" /></Artboard>
        </DCArtboard>
      </DCSection>

      {/* ── M · INDUSTRY LIBRARY ──────────────────────────── */}
      <DCSection id="industry" title="M · Industry-specific tabs · library" subtitle="Modular tabs plug vào Brand hub hoặc Location: BĐS Projects · F&B Menu · BH Plans · TC Portfolio · Spa Services · Edu Courses.">
        <DCArtboard id="m-tc" label="M1 · Tài chính · Portfolio (An Phú)" width={DESKTOP_W} height={DESKTOP_H}>
          <Artboard><OptionA initialScreen="brand" initialBrand="anphu" /></Artboard>
        </DCArtboard>
        <DCArtboard id="m-fnb" label="M2 · F&B · Menu + Reservation" width={680} height={DESKTOP_H}>
          <div style={{ width: "100%", height: "100%", padding: 20, boxSizing: "border-box", background: "#F5F5F4", overflow: "auto", fontFamily: '"Be Vietnam Pro", sans-serif' }} className="scroll-y">
            <AIndustryMenuTab locationId="huongviet-hk" />
          </div>
        </DCArtboard>
        <DCArtboard id="m-spa" label="M3 · Spa · Service menu" width={680} height={DESKTOP_H}>
          <div style={{ width: "100%", height: "100%", padding: 20, boxSizing: "border-box", background: "#F5F5F4", overflow: "auto", fontFamily: '"Be Vietnam Pro", sans-serif' }} className="scroll-y">
            <AIndustryServiceTab locationId="spa-demo" />
          </div>
        </DCArtboard>
        <DCArtboard id="m-edu" label="M4 · Education · Course catalog" width={680} height={DESKTOP_H}>
          <div style={{ width: "100%", height: "100%", padding: 20, boxSizing: "border-box", background: "#F5F5F4", overflow: "auto", fontFamily: '"Be Vietnam Pro", sans-serif' }} className="scroll-y">
            <AIndustryCoursesTab brandId="edu-demo" />
          </div>
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

// ─── Brief card ──────────────────────────────────────────────
function BriefCard() {
  return (
    <div style={{ width: "100%", height: "100%", padding: "40px 44px", boxSizing: "border-box", background: "#FBFAF7", overflow: "auto", fontFamily: '"Be Vietnam Pro", system-ui, sans-serif', color: "#1C1917" }}>
      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: "#A8A29E", fontWeight: 600, letterSpacing: 1.5, marginBottom: 10 }}>THODIA · DESIGN v4 · MERGED · 16.05.2026</div>
      <h1 style={{ margin: 0, fontSize: 32, fontWeight: 700, letterSpacing: -0.9, lineHeight: 1.1 }}>
        Một canvas duy nhất.<br/>Mọi feature ở zone đầu của nó.
      </h1>
      <p style={{ fontSize: 14, color: "#57534E", lineHeight: 1.6, marginTop: 14 }}>
        v4 consolidates: bỏ tách v1/v2/v3 versions, mỗi tính năng có 1 zone chính với latest design. Default flow giờ dùng auth v2 (OTP only + magic link), search v3 (category-first), onboarding 1-step, agent hero v2 (cover + 180px avatar + trust).
      </p>

      <div style={{ height: 1, background: "#E7E5E4", margin: "24px 0" }} />

      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: "#A8A29E", fontWeight: 600, letterSpacing: 1.5, marginBottom: 12 }}>13 ZONES</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
        {[
          ["A", "Đăng nhập / Đăng ký"],
          ["B", "Public search (category-first)"],
          ["C", "Entity profiles"],
          ["D", "Brand · 2 ownership types"],
          ["E", "Project (BĐS)"],
          ["F", "Onboarding 1-step"],
          ["G", "Workspace · Personal"],
          ["H", "Workspace · Merchant"],
          ["I", "Workspace · Platform admin"],
          ["J", "Order cross-account"],
          ["K", "Cart & Checkout"],
          ["L", "Blog & News"],
          ["M", "Industry library"],
        ].map(([k, n]) => (
          <div key={k} style={{ display: "flex", gap: 10, padding: "6px 10px", border: "1px solid #E7E5E4", borderRadius: 5, background: "#FFF" }}>
            <span style={{ width: 18, height: 18, borderRadius: 3, background: "#1E40AF", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, fontFamily: '"JetBrains Mono", monospace' }}>{k}</span>
            <span style={{ fontSize: 12, fontWeight: 500 }}>{n}</span>
          </div>
        ))}
      </div>

      <div style={{ height: 1, background: "#E7E5E4", margin: "24px 0" }} />

      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: "#A8A29E", fontWeight: 600, letterSpacing: 1.5, marginBottom: 8 }}>NHỮNG THỨ ÁP DỤNG NHẤT QUÁN</div>
      <ul style={{ fontSize: 12, color: "#57534E", lineHeight: 1.75, paddingLeft: 18, margin: 0 }}>
        <li><strong>Auth:</strong> 1 OTP duy nhất + magic link trong email (click auto-login)</li>
        <li><strong>Search:</strong> category là filter chính (sidebar rail), entity là phụ. Xe cộ có subcategories. City dropdown searchable.</li>
        <li><strong>Onboarding:</strong> 1 step duy nhất cho cả customer/agent/merchant. KYC + giấy phép + brand làm sau trong Settings.</li>
        <li><strong>Agent hero:</strong> cover photo + avatar 180px + 4 trust badges (KYC/License/Top/Verified by) + social proof big numbers + video intro.</li>
        <li><strong>Brand:</strong> Platform (Thodia maintains, mọi merchant mapping) vs Merchant (riêng). Merchant không tạo trùng tên platform.</li>
        <li><strong>Workspace:</strong> Notion-style sidebar · personal/merchant/platform · workspace switcher · 1 user · N workspace · N agent profile.</li>
        <li><strong>Cart:</strong> chỉ cho SP vật thể (Xe cộ, Tech, F&B delivery). BĐS/BH/TC vẫn flow contact agent.</li>
        <li><strong>Blog:</strong> 3 nguồn (Thodia · merchant · agent) cùng template, badge nguồn rõ ràng.</li>
      </ul>
    </div>
  );
}

// ─── Zones map (mini diagram) ────────────────────────────────
function ZonesMapCard() {
  const Z = ({ label, kicker, color, children }) => (
    <div style={{ flex: 1, padding: 16, background: "#FFF", border: `2px solid ${color}`, borderRadius: 8 }}>
      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9, color, fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>{kicker}</div>
      <div style={{ fontFamily: '"Inter", sans-serif', fontSize: 15, fontWeight: 700, marginBottom: 10 }}>{label}</div>
      {children}
    </div>
  );
  const Li = ({ children }) => <li style={{ fontSize: 12, color: "#1C1917", lineHeight: 1.7 }}>{children}</li>;
  return (
    <div style={{ width: "100%", height: "100%", padding: "30px 40px", boxSizing: "border-box", background: "#FBFAF7", overflow: "auto", fontFamily: '"Be Vietnam Pro", sans-serif', color: "#1C1917" }}>
      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: "#A8A29E", fontWeight: 600, letterSpacing: 1.5, marginBottom: 6 }}>THODIA · 3 ZONES · MERGED v4</div>
      <h1 style={{ margin: "0 0 10px", fontSize: 26, fontWeight: 700, letterSpacing: -0.5 }}>3 zone giao diện · 1 user model</h1>
      <p style={{ margin: 0, fontSize: 13, color: "#57534E", lineHeight: 1.55 }}>Tách bạch theo context · ai đang xem & họ đang quản lý gì.</p>

      <div style={{ marginTop: 24, display: "flex", gap: 14 }}>
        <Z label="Public discovery" kicker="ANYONE" color="#15803D">
          <ul style={{ margin: 0, paddingLeft: 16 }}>
            <Li>Mixed/category search</Li>
            <Li>Entity profiles (5 loại)</Li>
            <Li>Blog · Q&A · Reviews đọc</Li>
            <Li>Cart + Checkout (SP vật thể)</Li>
            <Li>Auth flow</Li>
          </ul>
        </Z>
        <Z label="Personal workspace" kicker="LOGGED IN" color="#1E40AF">
          <ul style={{ margin: 0, paddingLeft: 16 }}>
            <Li>Saved entities (agent · location · brand)</Li>
            <Li>Contact history · alerts</Li>
            <Li>My reviews + privacy</Li>
            <Li>My agent profiles (multi-merchant)</Li>
            <Li>Personal blog/posts</Li>
          </ul>
        </Z>
        <Z label="Org workspace" kicker="MERCHANT/PLATFORM" color="#5B21B6">
          <ul style={{ margin: 0, paddingLeft: 16 }}>
            <Li>Merchant: orders · leads · brands · projects</Li>
            <Li>Reviews/Q&A/Posts moderation</Li>
            <Li>Members + multi-agent-profile</Li>
            <Li>Platform: KYC · fraud · brands mgmt</Li>
          </ul>
        </Z>
      </div>

      <div style={{ marginTop: 26, padding: 18, border: "1px solid #E7E5E4", borderRadius: 8, background: "#FFF" }}>
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: "#A8A29E", fontWeight: 600, letterSpacing: 1.5, marginBottom: 12 }}>ACCOUNT MODEL · 1 USER · N WORKSPACE</div>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
          <div style={{ padding: "8px 14px", border: "2px solid #1C1917", borderRadius: 6, fontWeight: 700, fontSize: 14 }}>1 User Account (email)</div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 12, fontFamily: '"JetBrains Mono", monospace', fontSize: 11, color: "#57534E" }}>↓ thuộc về N workspaces ↓</div>
        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
          {[
            ["Personal", "#1E40AF", "Mặc định"],
            ["Merchant A", "#0a6c4a", "Agent · 2 profiles"],
            ["Merchant B", "#3a2e6c", "Agent · 1 profile"],
            ["Platform Ops", "#1C1917", "Thodia staff"],
          ].map(([n, c, d]) => (
            <div key={n} style={{ flex: 1, padding: 10, border: `1.5px solid ${c}`, borderRadius: 6, textAlign: "center", background: "#FFF" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: c }}>{n}</div>
              <div style={{ fontSize: 10, color: "#57534E", marginTop: 4 }}>{d}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, padding: 10, background: "#FAFAF9", borderRadius: 5, fontSize: 12, color: "#57534E", lineHeight: 1.6 }}>
          Mỗi workspace có thể có <strong>nhiều Agent profile</strong> (vd: 1 profile chuyên căn hộ + 1 profile chuyên cho thuê thương mại trong cùng Nhà Tốt). Đơn hàng xuất hiện <strong>đồng thời</strong> ở 2 workspace với KPI khác nhau.
        </div>
      </div>

      <div style={{ marginTop: 22, padding: 18, border: "1px solid #E7E5E4", borderRadius: 8, background: "#FFF" }}>
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: "#A8A29E", fontWeight: 600, letterSpacing: 1.5, marginBottom: 12 }}>BRAND OWNERSHIP · 2 LOẠI</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div style={{ padding: 14, border: "1.5px solid #5B21B6", borderRadius: 6 }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: "#5B21B6", fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>PLATFORM BRAND</div>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>Thodia maintain</div>
            <div style={{ fontSize: 12, color: "#57534E", lineHeight: 1.55 }}>Vinhomes · Apple · Toyota · Samsung. Không thuộc merchant nào. Mọi merchant đều mapping được. Merchant KHÔNG tạo brand riêng trùng tên.</div>
          </div>
          <div style={{ padding: 14, border: "1.5px solid #1E40AF", borderRadius: 6 }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: "#1E40AF", fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>MERCHANT BRAND</div>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>Owned by merchant</div>
            <div style={{ fontSize: 12, color: "#57534E", lineHeight: 1.55 }}>Nhà Tốt · Hương Việt · Bảo An. 1 merchant duy nhất quản lý. Có thể có sub-brands.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
