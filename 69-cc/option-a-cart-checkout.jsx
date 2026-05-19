// Option A — Cart & Checkout (chỉ cho ngành SP vật thể: Xe cộ · Tech · F&B delivery).

function ACartScreen({ onBack, onCheckout }) {
  const { items, updateQty: updateQtyDelta, removeItem, subtotal } = useCart();
  const updateQty = (key, delta) => updateQtyDelta(key, delta);
  const remove = (key) => removeItem(key);

  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", background: A_TOKENS.bg }}>
      <div style={{ padding: "14px 28px", borderBottom: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>
        <button onClick={onBack} style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: "inherit", fontSize: "inherit", cursor: "pointer", padding: 0 }}>Tra cứu</button>
        <span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span>
        <span style={{ color: A_TOKENS.text }}>Giỏ hàng & Yêu cầu báo giá</span>
      </div>

      <div style={{ padding: "24px 28px 28px", display: "grid", gridTemplateColumns: "1fr 360px", gap: 24, alignItems: "start" }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
            <h1 style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 24, fontWeight: 700, color: A_TOKENS.text, letterSpacing: -0.5 }}>Giỏ hàng ({items.length})</h1>
            <span style={{ fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>Chỉ áp dụng cho sản phẩm vật thể · không gồm BĐS, BH, TC...</span>
          </div>

          <ACard title="Sản phẩm">
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {items.map(it => (
                <div key={it.key} style={{ display: "flex", gap: 14, padding: 12, border: `1px solid ${A_TOKENS.border}`, borderRadius: 8 }}>
                  <div style={{ width: 84, height: 84, borderRadius: 6, background: it.image || "linear-gradient(135deg, #d6d3d1, #a8a29e)", flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, color: A_TOKENS.text }}>{it.productName}</div>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, marginTop: 2 }}>{it.brand} · {it.subcategory}</div>
                    {it.note && <div style={{ marginTop: 6, fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text2, fontStyle: "italic" }}>📝 {it.note}</div>}
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
                      <div style={{ display: "flex", alignItems: "center", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5 }}>
                        <button onClick={() => updateQty(it.key, -1)} style={{ width: 26, height: 26, padding: 0, border: "none", background: "transparent", cursor: "pointer", fontFamily: A_TOKENS.mono, fontSize: 14, color: A_TOKENS.text }}>−</button>
                        <span style={{ width: 28, textAlign: "center", fontFamily: A_TOKENS.mono, fontSize: 13, fontWeight: 600 }}>{it.qty}</span>
                        <button onClick={() => updateQty(it.key, 1)} style={{ width: 26, height: 26, padding: 0, border: "none", background: "transparent", cursor: "pointer", fontFamily: A_TOKENS.mono, fontSize: 14, color: A_TOKENS.text }}>+</button>
                      </div>
                      <button onClick={() => remove(it.key)} style={{ border: "none", background: "transparent", color: A_TOKENS.rose, fontFamily: A_TOKENS.font, fontSize: 12, cursor: "pointer", padding: 0 }}>Xóa</button>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: A_TOKENS.mono, fontSize: 16, fontWeight: 700, color: A_TOKENS.text }}>{it.priceLabel}</div>
                    {it.qty > 1 && <div style={{ fontFamily: A_TOKENS.font, fontSize: 10, color: A_TOKENS.text3, marginTop: 4 }}>x{it.qty}</div>}
                  </div>
                </div>
              ))}
              {items.length === 0 && (
                <div style={{ padding: 32, textAlign: "center", color: A_TOKENS.text3, fontFamily: A_TOKENS.font, fontSize: 13 }}>Giỏ trống. <button style={{ border: "none", background: "transparent", color: A_TOKENS.accent, fontFamily: "inherit", fontSize: "inherit", cursor: "pointer", padding: 0, fontWeight: 600 }}>Khám phá sản phẩm →</button></div>
              )}
            </div>
          </ACard>

          <div style={{ height: 14 }} />

          <ACard title="Loại yêu cầu">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
              {[
                ["quote", "📋 Yêu cầu báo giá", "Agent sẽ liên hệ với giá tốt nhất + ưu đãi"],
                ["instant", "⚡ Đặt hàng ngay", "Thanh toán online, giao trong 24-48h"],
              ].map(([k, t, d], i) => (
                <label key={k} style={{ padding: 14, border: `1.5px solid ${i === 0 ? A_TOKENS.accent : A_TOKENS.border}`, borderRadius: 6, cursor: "pointer", background: i === 0 ? A_TOKENS.accentSoft : A_TOKENS.surface }}>
                  <input type="radio" name="type" defaultChecked={i === 0} style={{ accentColor: A_TOKENS.accent, marginRight: 6 }} />
                  <span style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600 }}>{t}</span>
                  <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, marginTop: 4, lineHeight: 1.5 }}>{d}</div>
                </label>
              ))}
            </div>
          </ACard>
        </div>

        {/* Summary sticky */}
        <aside style={{ position: "sticky", top: 16 }}>
          <ACard title="Tóm tắt đơn hàng">
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 }}>
              {items.map(it => (
                <div key={it.key} style={{ display: "flex", justifyContent: "space-between", fontFamily: A_TOKENS.font, fontSize: 12 }}>
                  <span style={{ color: A_TOKENS.text2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}>{it.productName} {it.qty > 1 && `(x${it.qty})`}</span>
                  <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text, fontWeight: 500, flexShrink: 0, marginLeft: 8 }}>{it.priceLabel}</span>
                </div>
              ))}
            </div>
            <div style={{ borderTop: `1px solid ${A_TOKENS.border}`, paddingTop: 12, display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>
                <span>Tạm tính</span><span style={{ fontFamily: A_TOKENS.mono }}>{fmtVND(subtotal)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>
                <span>Phí giao dịch · ước tính</span><span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.green }}>Miễn phí</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 700, color: A_TOKENS.text, marginTop: 6, paddingTop: 6, borderTop: `1px solid ${A_TOKENS.border}` }}>
                <span>Tổng cộng</span><span style={{ fontFamily: A_TOKENS.mono, fontSize: 18 }}>{fmtVND(subtotal)}</span>
              </div>
            </div>
            <button onClick={onCheckout} style={{ width: "100%", marginTop: 14, height: 44, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Tiến hành checkout →</button>
            <button style={{ width: "100%", marginTop: 8, height: 38, background: A_TOKENS.surface, color: A_TOKENS.text, border: `1px solid ${A_TOKENS.borderStrong}`, borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>📋 Gửi yêu cầu báo giá</button>
          </ACard>
        </aside>
      </div>
    </div>
  );
}

function ACheckoutScreen({ onBack }) {
  const { items, subtotal } = useCart();
  return (
    <div className="scroll-y" style={{ flex: 1, overflow: "auto", background: A_TOKENS.bg }}>
      <div style={{ padding: "14px 28px", borderBottom: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2 }}>
        <button onClick={onBack} style={{ border: "none", background: "transparent", color: A_TOKENS.text2, fontFamily: "inherit", fontSize: "inherit", cursor: "pointer", padding: 0 }}>Giỏ hàng</button>
        <span style={{ margin: "0 6px", color: A_TOKENS.text3 }}>/</span>
        <span style={{ color: A_TOKENS.text }}>Checkout</span>
      </div>

      <div style={{ padding: "24px 28px 28px", display: "grid", gridTemplateColumns: "1fr 360px", gap: 24, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <ACard title="1. Thông tin giao hàng">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <AOnbField label="Họ tên" required><AOnbInput placeholder="Phạm Quân" /></AOnbField>
              <AOnbField label="Điện thoại" required><AOnbInput placeholder="0903 xxx xxxx" mono /></AOnbField>
            </div>
            <AOnbField label="Địa chỉ giao hàng" required>
              <AOnbInput placeholder="Số nhà, đường, phường, quận" />
            </AOnbField>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <AOnbField label="Tỉnh / Thành phố"><ACitySelector value="TP. Hồ Chí Minh" onChange={() => {}} /></AOnbField>
              <AOnbField label="Ghi chú giao hàng"><AOnbInput placeholder="VD: gọi trước 30 phút" /></AOnbField>
            </div>
          </ACard>

          <ACard title="2. Phương thức thanh toán">
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                ["bank", "Chuyển khoản ngân hàng", "VCB · BIDV · TCB", true],
                ["card", "Thẻ tín dụng / ATM", "Visa · MasterCard · Napas", false],
                ["zalo", "Ví ZaloPay / MoMo", "Thanh toán nhanh qua app", false],
                ["cash", "Tiền mặt khi nhận hàng", "Áp dụng dưới ₫20tr", false],
                ["install", "Trả góp 0% · 6-24 tháng", "Áp dụng cho xe & sản phẩm > ₫50tr", false],
              ].map(([k, t, d, def]) => (
                <label key={k} style={{ display: "flex", gap: 10, padding: 12, border: `1.5px solid ${def ? A_TOKENS.accent : A_TOKENS.border}`, borderRadius: 6, cursor: "pointer", background: def ? A_TOKENS.accentSoft : A_TOKENS.surface, alignItems: "center" }}>
                  <input type="radio" name="payment" defaultChecked={def} style={{ accentColor: A_TOKENS.accent }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 600 }}>{t}</div>
                    <div style={{ fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, marginTop: 2 }}>{d}</div>
                  </div>
                </label>
              ))}
            </div>
          </ACard>

          <ACard title="3. Đối chiếu pháp lý (cho Xe cộ)">
            <p style={{ margin: 0, fontFamily: A_TOKENS.font, fontSize: 12, color: A_TOKENS.text2, lineHeight: 1.55, marginBottom: 10 }}>Với xe cộ, cần verify giấy tờ trước khi giao. Có thể upload sau.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                ["CCCD/CMND người mua", true],
                ["Đăng ký hộ khẩu", false],
                ["Hợp đồng vay (nếu có)", false],
              ].map(([k, done], i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", border: `1px solid ${A_TOKENS.border}`, borderRadius: 5 }}>
                  <span style={{ fontFamily: A_TOKENS.font, fontSize: 12 }}>{k}</span>
                  <button style={{ padding: "3px 10px", border: `1px solid ${A_TOKENS.border}`, background: A_TOKENS.surface, color: A_TOKENS.text2, fontFamily: A_TOKENS.font, fontSize: 11, borderRadius: 4, cursor: "pointer" }}>{done ? "✓ Đã upload" : "Upload"}</button>
                </div>
              ))}
            </div>
          </ACard>
        </div>

        <aside style={{ position: "sticky", top: 16 }}>
          <ACard title="Tóm tắt">
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 12 }}>
              {items.map(it => (
                <div key={it.key} style={{ display: "flex", justifyContent: "space-between", fontFamily: A_TOKENS.font, fontSize: 12 }}>
                  <span style={{ color: A_TOKENS.text2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}>{it.productName.slice(0, 28)}{it.productName.length > 28 ? "..." : ""} {it.qty > 1 && `(x${it.qty})`}</span>
                  <span style={{ fontFamily: A_TOKENS.mono, color: A_TOKENS.text, fontWeight: 500, marginLeft: 8 }}>{it.priceLabel}</span>
                </div>
              ))}
            </div>
            <div style={{ borderTop: `1px solid ${A_TOKENS.border}`, paddingTop: 12, display: "flex", justifyContent: "space-between", fontFamily: A_TOKENS.font, fontSize: 16, fontWeight: 700 }}>
              <span>Tổng</span><span style={{ fontFamily: A_TOKENS.mono, fontSize: 20 }}>{fmtVND(subtotal)}</span>
            </div>
            <button style={{ width: "100%", marginTop: 14, height: 48, background: A_TOKENS.accent, color: "#fff", border: "none", borderRadius: 6, fontFamily: A_TOKENS.font, fontSize: 15, fontWeight: 600, cursor: "pointer" }}>Đặt hàng & thanh toán</button>
            <p style={{ margin: "10px 0 0", fontFamily: A_TOKENS.font, fontSize: 11, color: A_TOKENS.text3, textAlign: "center", lineHeight: 1.55 }}>Đặt hàng đồng nghĩa đồng ý <a style={{ color: A_TOKENS.accent }}>Điều khoản mua hàng</a></p>
          </ACard>
        </aside>
      </div>
    </div>
  );
}

Object.assign(window, { ACartScreen, ACheckoutScreen });
