// Option A — Cart Context + helpers.
// Cart state lives in OptionA root via CartProvider.
// Add to cart works ONLY for physical categories (F&B · Tech · Xe cộ).
// BĐS · Bảo hiểm · Tài chính · Dịch vụ → lead-gen CTA (no cart).

const PHYSICAL_CATEGORIES = ["F&B", "Tech", "Xe cộ"];
const isPhysicalCategory = (cat) => PHYSICAL_CATEGORIES.includes(cat);

// Parse "₫480k" / "₫12tr" / "₫48tr/năm" → number in VND. Returns 0 for non-physical / unparseable.
function parsePriceVND(priceStr) {
  if (!priceStr) return 0;
  const s = String(priceStr).replace(/[^\d.,kKtMmTtỷ]/g, "").toLowerCase();
  const m = s.match(/([\d.,]+)\s*(k|tr|t|m|ỷ)?/);
  if (!m) return 0;
  const num = parseFloat(m[1].replace(/,/g, "")) || 0;
  const unit = m[2] || "";
  if (unit === "k") return Math.round(num * 1000);
  if (unit === "tr" || unit === "m") return Math.round(num * 1_000_000);
  if (unit === "ỷ" || unit === "t") return Math.round(num * 1_000_000_000);
  return Math.round(num);
}

const fmtVND = (n) => {
  if (n >= 1_000_000_000) return `₫${(n / 1_000_000_000).toFixed(n % 1_000_000_000 === 0 ? 0 : 1)} tỷ`;
  if (n >= 1_000_000) return `₫${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}tr`;
  if (n >= 1_000) return `₫${(n / 1_000).toFixed(0)}k`;
  return `₫${n}`;
};

const CartContext = React.createContext(null);

// Convert legacy CART_ITEMS (unitPrice in millions) to context shape.
function seedFromLegacy() {
  if (typeof CART_ITEMS === "undefined") return [];
  return CART_ITEMS.map(c => ({
    key: c.id,
    id: c.productId,
    productName: c.productName,
    brand: c.brand,
    subcategory: c.subcategory,
    unitPrice: Math.round((c.unitPrice || 0) * 1_000_000),
    priceLabel: c.priceLabel,
    qty: c.qty,
    note: c.note,
    image: c.image,
    category: /xe|toyota|vinfast|honda/i.test(c.brand || c.subcategory || "") ? "Xe cộ" : "F&B",
  }));
}

function CartProvider({ children, initialItems }) {
  const seed = React.useMemo(() => initialItems != null ? initialItems : seedFromLegacy(), [initialItems]);
  const [items, setItems] = React.useState(seed);
  const [lastAdded, setLastAdded] = React.useState(null); // { name, ts } — for toast
  const [bumpKey, setBumpKey] = React.useState(0); // increments → cart icon bumps

  const addItem = React.useCallback((product, qty = 1, variant = null, note = null) => {
    if (!product || !isPhysicalCategory(product.category)) return;
    const unitPrice = parsePriceVND(product.price);
    setItems(prev => {
      const key = product.id + (variant ? `::${variant}` : "");
      const existing = prev.find(i => i.key === key);
      if (existing) {
        return prev.map(i => i.key === key ? { ...i, qty: i.qty + qty } : i);
      }
      return [...prev, {
        key,
        id: product.id,
        productName: product.name,
        brand: product.brand,
        subcategory: variant || product.type,
        unitPrice,
        priceLabel: product.price,
        qty,
        note,
        category: product.category,
      }];
    });
    setLastAdded({ name: product.name, qty, ts: Date.now() });
    setBumpKey(k => k + 1);
  }, []);

  const updateQty = React.useCallback((key, delta) => {
    setItems(prev => prev.map(i => i.key === key ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  }, []);

  const removeItem = React.useCallback((key) => {
    setItems(prev => prev.filter(i => i.key !== key));
  }, []);

  const clearCart = React.useCallback(() => setItems([]), []);

  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.unitPrice * i.qty, 0);

  const value = React.useMemo(() => ({
    items, count, subtotal, lastAdded, bumpKey,
    addItem, updateQty, removeItem, clearCart,
  }), [items, count, subtotal, lastAdded, bumpKey, addItem, updateQty, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

function useCart() {
  const ctx = React.useContext(CartContext);
  // Fallback if used outside provider (defensive — shouldn't happen)
  if (!ctx) return { items: [], count: 0, subtotal: 0, lastAdded: null, bumpKey: 0, addItem: () => {}, updateQty: () => {}, removeItem: () => {}, clearCart: () => {} };
  return ctx;
}

// ─── Toast — small floating "added" notification ─────────────────
function ACartToast() {
  const { lastAdded } = useCart();
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (!lastAdded) return;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 2400);
    return () => clearTimeout(t);
  }, [lastAdded]);

  if (!lastAdded) return null;

  return (
    <div style={{
      position: "absolute", top: 68, right: 24, zIndex: 50,
      background: A_TOKENS.text, color: "#fff", padding: "10px 14px", borderRadius: 8,
      fontFamily: A_TOKENS.font, fontSize: 13, fontWeight: 500,
      display: "flex", alignItems: "center", gap: 10,
      boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(-8px)",
      pointerEvents: visible ? "auto" : "none",
      transition: "opacity 220ms ease, transform 220ms ease",
      maxWidth: 320,
    }}>
      <span style={{
        width: 22, height: 22, borderRadius: 11,
        background: A_TOKENS.green || "#0a8a5c", color: "#fff",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 12, flexShrink: 0,
      }}>✓</span>
      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        Đã thêm <strong>×{lastAdded.qty}</strong> · {lastAdded.name}
      </span>
    </div>
  );
}

// CSS keyframes for cart icon bump — inject once.
if (typeof document !== "undefined" && !document.getElementById("__cart-bump-css")) {
  const s = document.createElement("style");
  s.id = "__cart-bump-css";
  s.textContent = `
    @keyframes cartBump {
      0% { transform: scale(1); }
      30% { transform: scale(1.22) rotate(-8deg); }
      60% { transform: scale(0.94) rotate(4deg); }
      100% { transform: scale(1) rotate(0); }
    }
    .cart-bump { animation: cartBump 420ms cubic-bezier(.34,1.56,.64,1); }
    @keyframes badgePop {
      0% { transform: scale(0.6); opacity: 0; }
      60% { transform: scale(1.25); opacity: 1; }
      100% { transform: scale(1); opacity: 1; }
    }
    .badge-pop { animation: badgePop 280ms ease-out; }
  `;
  document.head.appendChild(s);
}

Object.assign(window, {
  PHYSICAL_CATEGORIES, isPhysicalCategory,
  parsePriceVND, fmtVND,
  CartContext, CartProvider, useCart,
  ACartToast,
});
