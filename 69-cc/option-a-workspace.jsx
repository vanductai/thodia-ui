// Option A — Workspace shell + sidebar (Notion-style).
// Wraps app with workspace context. Sidebar shows workspace switcher + nav
// per workspace type (personal · merchant · platform).

// ─── Workspace context ────────────────────────────────────────────
const WorkspaceContext = React.createContext(null);
function useWorkspace() { return React.useContext(WorkspaceContext); }

function AWorkspaceProvider({ initialWorkspaceId = "ws-personal-quan", children }) {
  const [workspaceId, setWorkspaceId] = React.useState(initialWorkspaceId);
  const workspace = WORKSPACES.find(w => w.id === workspaceId) || WORKSPACES[0];
  return (
    <WorkspaceContext.Provider value={{ workspace, setWorkspaceId, workspaces: WORKSPACES }}>
      {children}
    </WorkspaceContext.Provider>
  );
}

// ─── Workspace switcher (top of sidebar) ──────────────────────────
function AWorkspaceSwitcher({ workspace, onChange }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{ position: "relative" }}>
      <button onClick={() => setOpen(o => !o)} style={{
        width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "8px 10px",
        background: open ? "#FAFAF9" : "transparent", border: "none", borderRadius: 5,
        cursor: "pointer", textAlign: "left",
      }}>
        <div style={{ width: 26, height: 26, borderRadius: 5, background: workspace.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 11, flexShrink: 0 }}>{workspace.icon}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{workspace.name}</div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3, marginTop: 1 }}>{workspace.type === "personal" ? "Cá nhân" : workspace.type === "platform" ? "Platform" : "Merchant"} · {workspace.role}</div>
        </div>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={A_TOKENS.text3} strokeWidth="2" strokeLinecap="round" style={{ transform: open ? "rotate(180deg)" : "" }}><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      {open && (
        <div style={{ position: "absolute", top: 44, left: 0, right: 0, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.borderStrong}`, borderRadius: 6, padding: 6, boxShadow: "0 8px 24px rgba(0,0,0,.08)", zIndex: 10 }}>
          <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, padding: "6px 8px 4px" }}>WORKSPACES</div>
          {WORKSPACES.map(w => (
            <button key={w.id} onClick={() => { onChange(w.id); setOpen(false); }} style={{
              width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "8px 8px",
              background: w.id === workspace.id ? A_TOKENS.accentSoft : "transparent",
              border: "none", borderRadius: 5, cursor: "pointer", textAlign: "left",
            }}>
              <div style={{ width: 24, height: 24, borderRadius: 5, background: w.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 10 }}>{w.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text }}>{w.name}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text2 }}>{w.role} · {w.members} thành viên</div>
              </div>
              {w.id === workspace.id && <span style={{ color: A_TOKENS.accent }}><ACheck size={12}/></span>}
            </button>
          ))}
          <div style={{ height: 1, background: A_TOKENS.border, margin: "6px 4px" }} />
          <button style={{ width: "100%", display: "flex", gap: 8, padding: "8px 10px", background: "transparent", border: "none", borderRadius: 5, cursor: "pointer", fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, textAlign: "left" }}>
            <span style={{ width: 22, height: 22, borderRadius: 4, border: `1px dashed ${A_TOKENS.text3}`, display: "inline-flex", alignItems: "center", justifyContent: "center", color: A_TOKENS.text3 }}>+</span>
            Tạo workspace mới
          </button>
          <button style={{ width: "100%", padding: "6px 10px", background: "transparent", border: "none", borderRadius: 5, cursor: "pointer", fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, textAlign: "left" }}>Quản lý tài khoản · Đăng xuất</button>
        </div>
      )}
    </div>
  );
}

// ─── Sidebar nav (workspace-aware) ────────────────────────────────
const SIDEBAR_NAV = {
  personal: [
    { section: "Khám phá", items: [
      { id: "search", label: "Tra cứu", icon: "🔍" },
      { id: "saved-agents", label: "Agents đã lưu", icon: "👤", count: SAVED_AGENTS.length },
      { id: "saved-locations", label: "Địa điểm đã lưu", icon: "📍", count: SAVED_LOCATIONS.length },
      { id: "saved-brands", label: "Brands theo dõi", icon: "🏷", count: SAVED_BRANDS.length },
    ]},
    { section: "Hoạt động", items: [
      { id: "history", label: "Lịch sử contact", icon: "💬", count: 7 },
      { id: "my-reviews", label: "Đánh giá của tôi", icon: "⭐", count: 3 },
      { id: "alerts", label: "Cảnh báo & gợi ý", icon: "🔔", badge: "4" },
    ]},
    { section: "Tài khoản", items: [
      { id: "profile", label: "Hồ sơ cá nhân", icon: "🪪" },
      { id: "privacy", label: "Quyền riêng tư", icon: "🔒" },
      { id: "agent-profiles", label: "Agent profiles của tôi", icon: "💼", count: AGENT_PROFILES.length },
    ]},
  ],
  merchant: [
    { section: "Workspace", items: [
      { id: "overview", label: "Tổng quan", icon: "📊" },
      { id: "orders", label: "Đơn hàng", icon: "🧾", count: 8 },
      { id: "inbox", label: "Inbox / Leads", icon: "📥", badge: "4" },
    ]},
    { section: "Hồ sơ public", items: [
      { id: "reviews-mod", label: "Reviews moderation", icon: "⭐", badge: "2" },
      { id: "qa", label: "Q&A", icon: "❓", count: 1 },
      { id: "posts", label: "Posts / Updates", icon: "📢", count: 3 },
    ]},
    { section: "Mạng lưới", items: [
      { id: "agents", label: "Agents", icon: "👥", count: 6 },
      { id: "locations", label: "Locations", icon: "📍", count: 3 },
      { id: "products", label: "Sản phẩm", icon: "🏠", count: 14 },
      { id: "projects", label: "Dự án (BĐS)", icon: "🏗", count: 2 },
      { id: "brands-mgmt", label: "Brands quản lý", icon: "🏷", count: 1 },
    ]},
    { section: "Cài đặt", items: [
      { id: "members", label: "Thành viên & quyền", icon: "🛡" },
      { id: "schema-health", label: "Schema health", icon: "🩺" },
      { id: "billing", label: "Gói & thanh toán", icon: "💳" },
    ]},
  ],
  platform: [
    { section: "Vận hành Thodia", items: [
      { id: "applications", label: "Đơn đăng ký", icon: "📋", badge: "12" },
      { id: "kyc-queue", label: "KYC review", icon: "🪪", badge: "28" },
      { id: "fraud", label: "Fraud detection", icon: "🚨", badge: "7" },
    ]},
    { section: "Catalog", items: [
      { id: "platform-brands", label: "Platform brands", icon: "🏷", count: 3 },
      { id: "industry-tax", label: "Phân loại ngành", icon: "📚" },
    ]},
    { section: "Quản trị", items: [
      { id: "merchants", label: "Tất cả merchants", icon: "🏢", count: 184 },
      { id: "schema-mon", label: "Schema monitoring", icon: "🩺" },
      { id: "metrics", label: "Platform metrics", icon: "📈" },
      { id: "audit", label: "Audit log", icon: "📜" },
    ]},
  ],
};

function ASidebarItem({ item, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      display: "flex", alignItems: "center", gap: 10, padding: "6px 10px",
      width: "100%", border: "none",
      background: active ? A_TOKENS.accentSoft : "transparent",
      borderLeft: `3px solid ${active ? A_TOKENS.accent : "transparent"}`,
      borderRadius: 5,
      cursor: "pointer", textAlign: "left",
    }}>
      <span style={{ fontSize: 14, width: 18 }}>{item.icon}</span>
      <span style={{ flex: 1, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: active ? 600 : 500, color: active ? A_TOKENS.accent : A_TOKENS.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.label}</span>
      {item.count !== undefined && <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3 }}>{item.count}</span>}
      {item.badge && <span style={{ padding: "1px 6px", borderRadius: 9, background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 10, fontWeight: 700 }}>{item.badge}</span>}
    </button>
  );
}

function AWorkspaceSidebar({ workspace, onChangeWorkspace, activeItem, onItem }) {
  const nav = SIDEBAR_NAV[workspace.type] || [];
  return (
    <aside style={{
      width: 240, borderRight: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface,
      display: "flex", flexDirection: "column", flexShrink: 0, overflow: "hidden",
    }}>
      <div style={{ padding: "12px 10px 6px", borderBottom: `1px solid ${A_TOKENS.border}` }}>
        <AWorkspaceSwitcher workspace={workspace} onChange={onChangeWorkspace} />
      </div>

      {/* Search */}
      <div style={{ padding: "10px 12px 6px" }}>
        <div style={{ position: "relative" }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={A_TOKENS.text3} strokeWidth="2" style={{ position: "absolute", left: 9, top: "50%", transform: "translateY(-50%)" }}>
            <circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3" strokeLinecap="round"/>
          </svg>
          <input placeholder="Tìm..." style={{ width: "100%", boxSizing: "border-box", height: 30, padding: "0 8px 0 26px", background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, outline: "none" }} />
          <span style={{ position: "absolute", right: 7, top: "50%", transform: "translateY(-50%)", fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.text3, background: A_TOKENS.surface, padding: "1px 4px", borderRadius: 3, border: `1px solid ${A_TOKENS.border}` }}>⌘K</span>
        </div>
      </div>

      <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "4px 8px 12px" }}>
        {nav.map(group => (
          <div key={group.section} style={{ marginTop: 10 }}>
            <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, padding: "6px 10px 4px", textTransform: "uppercase" }}>{group.section}</div>
            {group.items.map(item => (
              <ASidebarItem key={item.id} item={item} active={activeItem === item.id} onClick={() => onItem(item.id)} />
            ))}
          </div>
        ))}
      </div>

      <div style={{ padding: "10px 12px", borderTop: `1px solid ${A_TOKENS.border}`, display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 24, height: 24, borderRadius: 12, background: A_TOKENS.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 10 }}>Q</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text }}>Phạm Quân</div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3 }}>quan.pham@gmail.com</div>
        </div>
        <button style={{ width: 24, height: 24, padding: 0, border: "none", background: "transparent", cursor: "pointer", color: A_TOKENS.text2 }}>⚙</button>
      </div>
    </aside>
  );
}

// ─── Top breadcrumb bar (within workspace) ────────────────────────
function AWorkspaceTopBar({ workspace, breadcrumbs = [] }) {
  return (
    <div style={{
      height: 44, borderBottom: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface,
      display: "flex", alignItems: "center", padding: "0 18px", gap: 8, flexShrink: 0,
    }}>
      <div style={{ width: 14, height: 14, borderRadius: 3, background: workspace.color, color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.mono, fontSize: 8, fontWeight: 700 }}>{workspace.icon}</div>
      <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>{workspace.name}</span>
      {breadcrumbs.map((b, i) => (
        <React.Fragment key={i}>
          <span style={{ color: A_TOKENS.text3 }}>/</span>
          <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: i === breadcrumbs.length - 1 ? A_TOKENS.text : A_TOKENS.text2, fontWeight: i === breadcrumbs.length - 1 ? 600 : 400 }}>{b}</span>
        </React.Fragment>
      ))}
      <div style={{ flex: 1 }} />
      <button style={{ padding: "4px 10px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 11, fontWeight: 500, borderRadius: 4, cursor: "pointer" }}>+ New</button>
      <button style={{ width: 28, height: 28, padding: 0, border: "none", background: "transparent", cursor: "pointer", color: A_TOKENS.text2, fontSize: 14 }}>🔔</button>
    </div>
  );
}

// ─── Workspace settings — members / invites / billing ─────────────
function AWorkspaceSettingsScreen({ section = "members", workspace }) {
  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "24px 28px 28px", background: A_TOKENS.bg }}>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1 }}>WORKSPACE SETTINGS · {workspace.name.toUpperCase()}</div>
        <h1 style={{ margin: "4px 0 0", fontFamily: A_TOKENS.font, fontSize: 22, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.4 }}>Thành viên & quyền</h1>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
        <ADashKpiInline label="Tổng thành viên" value={String(workspace.members)} sub="trên workspace" />
        <ADashKpiInline label="Đang chờ join" value="3" sub="invite gửi 7d qua" amber />
      </div>

      <ACard title="Mời thành viên mới">
        <div style={{ display: "flex", gap: 8 }}>
          <input placeholder="email@cong-ty.vn (ngăn cách bởi dấu phẩy nếu nhiều)" style={{ flex: 1, height: 36, padding: "0 10px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 13, color: A_TOKENS.text, outline: "none" }} />
          <select style={{ width: 140, height: 36, padding: "0 8px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, background: A_TOKENS.surface }}>
            <option>Agent</option>
            <option>Admin</option>
            <option>Owner</option>
          </select>
          <button style={{ padding: "0 18px", height: 36, border: "none", background: A_TOKENS.accent, color: "#fff", fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, borderRadius: 5, cursor: "pointer" }}>Gửi mời</button>
        </div>
        <div style={{ marginTop: 8, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3 }}>Người nhận sẽ thấy invite trong workspace switcher và email.</div>
      </ACard>

      <div style={{ height: 14 }} />

      <ACard title={`${workspace.members} thành viên hiện tại`}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${A_TOKENS.border}` }}>
              {["THÀNH VIÊN", "EMAIL", "VAI TRÒ", "AGENT PROFILES", "LẦN HOẠT ĐỘNG"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 6px", fontFamily: A_TOKENS.mono, fontSize: 10, fontWeight: 600, color: A_TOKENS.text3, letterSpacing: 0.6 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {AGENTS.filter(a => a.brand === workspace.merchantId).slice(0, 6).map(a => (
              <tr key={a.id} style={{ borderBottom: `1px solid ${A_TOKENS.border}` }}>
                <td style={{ padding: "10px 6px" }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <div style={{ width: 26, height: 26, borderRadius: 5, background: a.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontSize: 10, fontWeight: 600 }}>{a.avatar}</div>
                    <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text }}>{a.name}</span>
                  </div>
                </td>
                <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text2 }}>{a.id}@thodia.vn</td>
                <td style={{ padding: "10px 6px" }}><ABadge kind={a.id === "minhanh" ? "license" : "neutral"}>{a.id === "minhanh" ? "ADMIN" : "AGENT"}</ABadge></td>
                <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.mono, fontSize: 12, color: A_TOKENS.text }}>{a.id === "minhanh" ? 2 : 1}</td>
                <td style={{ padding: "10px 6px", fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2 }}>{a.responseTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </ACard>

      <div style={{ height: 14 }} />

      <ACard title="Agent profiles của Phạm Quân (tại workspace này)">
        <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginBottom: 12 }}>
          1 user có thể có nhiều agent profile cùng 1 workspace. Vd: profile chính + profile chuyên 1 mảng.
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {AGENT_PROFILES.filter(p => p.workspaceId === workspace.id).map(p => (
            <div key={p.id} style={{ display: "flex", gap: 12, padding: 12, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, alignItems: "center" }}>
              <div style={{ width: 36, height: 36, borderRadius: 6, background: workspace.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 13 }}>MA</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text }}>{p.role}</div>
                <div style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text3, marginTop: 2 }}>{p.id} · {p.customLabel || (p.isPrimary ? "Profile chính" : "Profile phụ")}</div>
              </div>
              {p.isPrimary && <ABadge kind="kyc">Mặc định</ABadge>}
              <button style={{ padding: "5px 10px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text, borderRadius: 4, cursor: "pointer" }}>Sửa</button>
            </div>
          ))}
          <button style={{ padding: "10px 14px", border: `1.5px dashed ${A_TOKENS.borderStrong}`, background: "#FAFAF9", color: A_TOKENS.text, fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, borderRadius: 6, cursor: "pointer" }}>+ Thêm agent profile (vd: chuyên Cho thuê dài hạn)</button>
        </div>
      </ACard>
    </div>
  );
}

Object.assign(window, { WorkspaceContext, useWorkspace, AWorkspaceProvider, AWorkspaceSwitcher, AWorkspaceSidebar, AWorkspaceTopBar, AWorkspaceSettingsScreen, SIDEBAR_NAV });
