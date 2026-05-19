// Option A — Mobile workspace shell (Notion-style on phone).
// Workspace switcher in top bar · sidebar drawer slides in from left ·
// Same workspace nav items, rendered as full-screen sections.

function AMWorkspaceShell({ initialWorkspaceId = "ws-personal-quan", initialItem = "overview" }) {
  const [workspaceId, setWorkspaceId] = React.useState(initialWorkspaceId);
  const [item, setItem] = React.useState(initialItem);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [switcherOpen, setSwitcherOpen] = React.useState(false);
  const workspace = WORKSPACES.find(w => w.id === workspaceId) || WORKSPACES[0];
  const nav = SIDEBAR_NAV[workspace.type] || [];
  const activeLabel = nav.flatMap(s => s.items).find(i => i.id === item)?.label || item;

  return (
    <>
      <AMStatusBar />

      {/* Top bar with workspace switcher */}
      <div style={{ height: 52, display: "flex", alignItems: "center", padding: "0 4px", background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}`, flexShrink: 0 }}>
        <button onClick={() => setDrawerOpen(true)} style={{ width: 44, height: 44, padding: 0, border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="14" viewBox="0 0 24 24" fill="none" stroke={A_TOKENS.text} strokeWidth="2" strokeLinecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        </button>
        <button onClick={() => setSwitcherOpen(o => !o)} style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, padding: "6px 10px", background: switcherOpen ? "#FAFAF9" : "transparent", border: "none", borderRadius: 5, cursor: "pointer", margin: "0 4px" }}>
          <div style={{ width: 22, height: 22, borderRadius: 5, background: workspace.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 10, flexShrink: 0 }}>{workspace.icon}</div>
          <div style={{ flex: 1, textAlign: "left", minWidth: 0 }}>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600, color: A_TOKENS.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{activeLabel}</div>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3 }}>{workspace.name}</div>
          </div>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={A_TOKENS.text3} strokeWidth="2" strokeLinecap="round" style={{ transform: switcherOpen ? "rotate(180deg)" : "" }}><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <button style={{ width: 44, height: 44, padding: 0, border: "none", background: "transparent", cursor: "pointer", fontSize: 16, color: A_TOKENS.text2 }}>🔔</button>
      </div>

      {/* Workspace switcher inline dropdown */}
      {switcherOpen && (
        <div style={{ background: A_TOKENS.surface, borderBottom: `1px solid ${A_TOKENS.border}`, padding: 8, display: "flex", flexDirection: "column", gap: 4, flexShrink: 0 }}>
          {WORKSPACES.map(w => (
            <button key={w.id} onClick={() => { setWorkspaceId(w.id); setSwitcherOpen(false); setItem(SIDEBAR_NAV[w.type]?.[0]?.items?.[0]?.id || "overview"); }} style={{
              display: "flex", gap: 10, alignItems: "center", padding: "8px 10px",
              background: w.id === workspace.id ? A_TOKENS.accentSoft : "transparent",
              border: "none", borderRadius: 5, cursor: "pointer", textAlign: "left",
            }}>
              <div style={{ width: 28, height: 28, borderRadius: 5, background: w.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 11 }}>{w.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>{w.name}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text2 }}>{w.role} · {w.members} thành viên</div>
              </div>
              {w.id === workspace.id && <span style={{ color: A_TOKENS.accent }}><ACheck size={12}/></span>}
            </button>
          ))}
          <div style={{ height: 1, background: A_TOKENS.border, margin: "4px 4px" }} />
          <button style={{ padding: "8px 10px", background: "transparent", border: "none", borderRadius: 5, cursor: "pointer", fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, textAlign: "left" }}>+ Tạo workspace · Quản lý tài khoản · Đăng xuất</button>
        </div>
      )}

      {/* Drawer (sidebar) */}
      {drawerOpen && (
        <div style={{ position: "absolute", inset: 0, zIndex: 50 }}>
          <div onClick={() => setDrawerOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)" }} />
          <div style={{ position: "absolute", top: 0, left: 0, bottom: 0, width: 280, background: A_TOKENS.surface, display: "flex", flexDirection: "column", animation: "slideIn .2s ease" }}>
            <div style={{ padding: "14px 14px 10px", borderBottom: `1px solid ${A_TOKENS.border}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: 6, background: workspace.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 12 }}>{workspace.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 700, color: A_TOKENS.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{workspace.name}</div>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3 }}>{workspace.role} · {workspace.members} thành viên</div>
                </div>
                <button onClick={() => setDrawerOpen(false)} style={{ width: 28, height: 28, padding: 0, border: "none", background: "transparent", color: A_TOKENS.text2, fontSize: 18, cursor: "pointer" }}>×</button>
              </div>
              <div style={{ position: "relative" }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={A_TOKENS.text3} strokeWidth="2" style={{ position: "absolute", left: 9, top: "50%", transform: "translateY(-50%)" }}>
                  <circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3" strokeLinecap="round"/>
                </svg>
                <input placeholder="Tìm trong workspace..." style={{ width: "100%", boxSizing: "border-box", height: 32, padding: "0 8px 0 26px", background: "#FAFAF9", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text, outline: "none" }} />
              </div>
            </div>
            <div className="scroll-y" style={{ flex: 1, overflow: "auto", padding: "4px 8px 12px" }}>
              {nav.map(group => (
                <div key={group.section} style={{ marginTop: 10 }}>
                  <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.text3, fontWeight: 600, letterSpacing: 1, padding: "6px 10px 4px", textTransform: "uppercase" }}>{group.section}</div>
                  {group.items.map(i => (
                    <ASidebarItem key={i.id} item={i} active={item === i.id} onClick={() => { setItem(i.id); setDrawerOpen(false); }} />
                  ))}
                </div>
              ))}
            </div>
            <div style={{ padding: "10px 12px", borderTop: `1px solid ${A_TOKENS.border}`, display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 24, height: 24, borderRadius: 12, background: A_TOKENS.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 600, fontSize: 10 }}>Q</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>Phạm Quân</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3 }}>quan.pham@gmail.com</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main content area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minHeight: 0 }}>
        <AMWorkspaceContent workspace={workspace} item={item} />
      </div>
    </>
  );
}

function AMWorkspaceContent({ workspace, item }) {
  // Personal workspace items
  if (workspace.type === "personal") {
    if (item === "search") return <AMSearchMixedScreen onSelectAgent={() => {}} onSelectProduct={() => {}} onSelectLocation={() => {}} onSelectBrand={() => {}} onSelectProject={() => {}} />;
    if (item === "saved-agents" || item === "saved-locations" || item === "saved-brands") {
      return (
        <div className="scroll-y" style={{ flex: 1, overflowY: "auto", padding: 10, background: A_TOKENS.bg }}>
          {item === "saved-agents" && SAVED_AGENTS.map(id => AGENTS.find(a => a.id === id)).filter(Boolean).map(a => <AMAgentCard key={a.id} agent={a} onClick={() => {}} />)}
          {item === "saved-locations" && SAVED_LOCATIONS.map(id => LOCATIONS.find(l => l.id === id)).filter(Boolean).map(l => <AMLocationCard key={l.id} loc={l} onClick={() => {}} />)}
          {item === "saved-brands" && SAVED_BRANDS.map(id => BRANDS[id]).filter(Boolean).map(b => <AMBrandCard key={b.id} brand={b} onClick={() => {}} />)}
        </div>
      );
    }
    if (item === "history") {
      return (
        <div className="scroll-y" style={{ flex: 1, overflowY: "auto", padding: 10, background: A_TOKENS.bg }}>
          {CONTACT_HISTORY.map(h => {
            const icon = { call: "📞", message: "💬", form: "📝", view: "👁" }[h.type];
            return (
              <div key={h.id} style={{ display: "flex", gap: 10, padding: 10, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, marginBottom: 6 }}>
                <span style={{ fontSize: 18 }}>{icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600, color: A_TOKENS.text }}>{h.note}</div>
                  <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.text3, marginTop: 2 }}>{h.date}</div>
                </div>
              </div>
            );
          })}
        </div>
      );
    }
    if (item === "agent-profiles") {
      return (
        <div className="scroll-y" style={{ flex: 1, overflowY: "auto", padding: 10, background: A_TOKENS.bg }}>
          <AMSection title={`${AGENT_PROFILES.length} agent profiles của tôi`}>
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginBottom: 10, lineHeight: 1.55 }}>1 user có thể có nhiều profile · phân theo merchant hoặc mảng chuyên môn.</div>
            {AGENT_PROFILES.map(p => {
              const ws = WORKSPACES.find(w => w.id === p.workspaceId);
              return (
                <div key={p.id} style={{ display: "flex", gap: 10, padding: 10, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, alignItems: "center", marginBottom: 6 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 6, background: ws?.color || A_TOKENS.text, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: A_TOKENS.font, fontWeight: 700, fontSize: 12 }}>{ws?.icon || "?"}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>{p.role}</div>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text2 }}>{ws?.name} {p.customLabel ? `· ${p.customLabel}` : ""}</div>
                  </div>
                  {p.isPrimary && <ABadge kind="kyc">CHÍNH</ABadge>}
                </div>
              );
            })}
          </AMSection>
        </div>
      );
    }
    return <div style={{ flex: 1, padding: 14, color: A_TOKENS.text3, fontFamily: A_TOKENS.font, fontSize: 13, textAlign: "center" }}>(Tab {item} đang được xây dựng)</div>;
  }

  // Platform admin items (compact mobile views)
  if (workspace.type === "platform") {
    return (
      <div className="scroll-y" style={{ flex: 1, overflowY: "auto", padding: 10, background: A_TOKENS.bg }}>
        {item === "applications" && (
          <AMSection title="Đơn đăng ký mới (12)">
            {[["APP-1842", "Thiên Long Group", "F&B", 92], ["APP-1841", "Vincom Real Plus", "BĐS", 96], ["APP-1840", "An Khang Pharmacy", "Dược", 74]].map(([id, n, ind, sc]) => (
              <div key={id} style={{ padding: 10, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, marginBottom: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.accent, fontWeight: 600 }}>{id}</span>
                  <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, fontWeight: 700, color: sc >= 85 ? A_TOKENS.green : A_TOKENS.amber }}>{sc}</span>
                </div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>{n}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text2, marginTop: 2 }}>{ind}</div>
              </div>
            ))}
          </AMSection>
        )}
        {item === "kyc-queue" && (
          <AMSection title="KYC review queue (28)">
            <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, marginBottom: 10 }}>Selfie + CCCD cross-check qua VNeID. Ưu tiên high-risk.</div>
            {[["KYC-2841", "Phạm Quốc Toàn", "Agent BĐS", 48], ["KYC-2840", "Nguyễn Thiên Long", "Merchant rep", 62], ["KYC-2839", "Lê Mỹ Hạnh", "Agent Spa", 71]].map(([id, n, t, r]) => (
              <div key={id} style={{ padding: 10, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, marginBottom: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.accent, fontWeight: 600 }}>{id}</span>
                  <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, fontWeight: 700, color: r >= 60 ? A_TOKENS.rose : A_TOKENS.amber }}>Risk {r}</span>
                </div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>{n}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text2, marginTop: 2 }}>{t}</div>
              </div>
            ))}
          </AMSection>
        )}
        {item === "fraud" && (
          <AMSection title="Fraud cases (7 high)">
            {[["FR-2841", "Fake review burst", 94], ["FR-2840", "Account farming", 91], ["FR-2839", "Phishing Q&A", 87]].map(([id, t, s]) => (
              <div key={id} style={{ padding: 10, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, marginBottom: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                  <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.rose, fontWeight: 700 }}>{id}</span>
                  <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, fontWeight: 700, color: A_TOKENS.rose }}>{s}%</span>
                </div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>{t}</div>
              </div>
            ))}
          </AMSection>
        )}
        {item === "platform-brands" && (
          <AMSection title="Platform brands">
            {Object.values(PLATFORM_BRANDS).map(b => (
              <div key={b.id} style={{ display: "flex", gap: 10, padding: 10, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, alignItems: "center", marginBottom: 6 }}>
                <div style={{ width: 36, height: 36, borderRadius: 5, background: b.cover, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 700 }}>{b.name}</div>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text2 }}>{b.mappedMerchants} mc · {fmtNum(b.products)} SP</div>
                </div>
                <ABadge kind="license">PLATFORM</ABadge>
              </div>
            ))}
          </AMSection>
        )}
        {!["applications", "kyc-queue", "fraud", "platform-brands"].includes(item) && (
          <div style={{ flex: 1, padding: 14, color: A_TOKENS.text3, fontFamily: A_TOKENS.font, fontSize: 13, textAlign: "center" }}>Section "{item}" — coming soon</div>
        )}
      </div>
    );
  }

  // Merchant workspace items
  return (
    <div className="scroll-y" style={{ flex: 1, overflowY: "auto", padding: 10, background: A_TOKENS.bg }}>
      {item === "overview" && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
            {[["Views", "48.2K", "+12%"], ["Leads", "184", "+8%"], ["Đơn HT", "62", "+22%"], ["Doanh thu", "₫240B", "+18%"]].map(([k, v, d]) => (
              <div key={k} style={{ padding: 12, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8 }}>
                <div style={{ fontFamily: A_TOKENS.mono, fontSize: 9, color: A_TOKENS.text3, letterSpacing: 0.5, fontWeight: 600 }}>{k.toUpperCase()}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 20, fontWeight: 700, marginTop: 4 }}>{v}</div>
                <div style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.green, fontWeight: 600 }}>{d}</div>
              </div>
            ))}
          </div>
          <AMSection title="Đơn hôm nay (3)">
            {ORDERS.slice(0, 3).map(o => (
              <div key={o.id} style={{ padding: 10, border: `1px solid ${A_TOKENS.border}`, borderRadius: 5, marginBottom: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                  <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.accent, fontWeight: 600 }}>{o.id}</span>
                  <span style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text, fontWeight: 700 }}>{o.amount.replace(/\.000\.000\.000/, "B").replace(/\.000\.000/, "M")}</span>
                </div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>{o.customer}</div>
                <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text2, marginTop: 2 }}>{o.product}</div>
              </div>
            ))}
          </AMSection>
        </>
      )}
      {item === "orders" && ORDERS.map(o => (
        <div key={o.id} style={{ padding: 10, background: A_TOKENS.surface, border: `1px solid ${A_TOKENS.border}`, borderRadius: 6, marginBottom: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
            <span style={{ fontFamily: A_TOKENS.mono, fontSize: 10, color: A_TOKENS.accent, fontWeight: 600 }}>{o.id}</span>
            <span style={{ padding: "1px 6px", borderRadius: 3, fontFamily: A_TOKENS.font, fontSize: 10, fontWeight: 600, background: ORDER_STATUS[o.status]?.bg, color: ORDER_STATUS[o.status]?.fg }}>{ORDER_STATUS[o.status]?.label}</span>
          </div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 12, fontWeight: 600 }}>{o.customer}</div>
          <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text2, marginTop: 2 }}>{o.product}</div>
          <div style={{ fontFamily: A_TOKENS.mono, fontSize: 11, color: A_TOKENS.text, fontWeight: 700, marginTop: 4 }}>{o.amount}</div>
        </div>
      ))}
      {item === "agents" && AGENTS.filter(a => a.brand === workspace.merchantId).map(a => <AMAgentCard key={a.id} agent={a} onClick={() => {}} />)}
      {item === "locations" && LOCATIONS.filter(l => l.brand === workspace.merchantId).map(l => <AMLocationCard key={l.id} loc={l} onClick={() => {}} />)}
      {!["overview", "orders", "agents", "locations"].includes(item) && (
        <div style={{ flex: 1, padding: 14, color: A_TOKENS.text3, fontFamily: A_TOKENS.font, fontSize: 13, textAlign: "center" }}>"{item}" mobile view — coming soon</div>
      )}
    </div>
  );
}

Object.assign(window, { AMWorkspaceShell, AMWorkspaceContent });
