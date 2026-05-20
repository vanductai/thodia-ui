"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

// Mock Cart State with Mixed Product Types to trigger Checkout Guards
const MOCK_CART_ITEMS = [
  {
    key: "item-1",
    productName: "VinFast VF 8 Plus",
    brand: "VinFast",
    category: "Xe cộ",
    subcategory: "Xe ô tô điện",
    note: "Màu đỏ / Nâu",
    qty: 1,
    priceLabel: "₫1,270,000,000",
    priceNum: 1270000000,
    type: "physical"
  },
  {
    key: "item-2",
    productName: "Căn hộ Vinhomes Grand Park 2PN",
    brand: "Vinhomes",
    category: "BĐS",
    subcategory: "Căn hộ",
    qty: 1,
    priceLabel: "₫3,200,000,000",
    priceNum: 3200000000,
    type: "bds"
  },
  {
    key: "item-3",
    productName: "Bảo hiểm An Gia Thịnh Vượng",
    brand: "Bảo An Insurance",
    category: "Bảo hiểm",
    subcategory: "Sức khỏe & Nhân thọ",
    qty: 1,
    priceLabel: "₫1,500,000",
    priceNum: 1500000,
    type: "insurance"
  }
];

export default function CartCheckoutPage() {
  const [step, setStep] = useState<"cart" | "checkout">("cart");
  const [items, setItems] = useState(MOCK_CART_ITEMS);
  const [payment, setPayment] = useState("bank");

  const subtotal = items.reduce((sum, item) => sum + (item.priceNum * item.qty), 0);
  const fmtVND = (num: number) => `₫${num.toLocaleString("vi-VN")}`;

  const hasRestrictedItems = items.some(it => it.type === "bds" || it.type === "insurance" || it.type === "xeco");
  const restrictedItems = items.filter(it => it.type === "bds" || it.type === "insurance" || it.type === "xeco");

  const updateQty = (key: string, delta: number) => {
    setItems(items.map(it => {
      if (it.key === key) {
        const newQty = Math.max(1, it.qty + delta);
        return { ...it, qty: newQty };
      }
      return it;
    }));
  };

  const remove = (key: string) => {
    setItems(items.filter(it => it.key !== key));
  };

  return (
    <div className="flex-1 overflow-y-auto bg-bg flex justify-center w-full">
      <div className="w-full max-w-[1130px] bg-bg min-h-full border-x border-border flex flex-col font-sans">
      <div className="px-7 py-3.5 border-b border-border bg-surface text-[12px] text-text-2 flex items-center shrink-0">
        <button onClick={() => step === "checkout" ? setStep("cart") : window.history.back()} className="border-none bg-transparent text-text-2 cursor-pointer p-0 hover:text-text-main">
          {step === "checkout" ? "Giỏ hàng" : "Tra cứu"}
        </button>
        <span className="mx-2 text-text-3">/</span>
        <span className="text-text-main font-semibold">{step === "checkout" ? "Checkout" : "Giỏ hàng & Yêu cầu báo giá"}</span>
      </div>

      <div className="flex-1 p-6 md:p-7 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
        {step === "cart" && (
          <div className="flex flex-col gap-4">
            {hasRestrictedItems && (
              <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-lg flex gap-3 animate-pulse-soft">
                <span className="text-[20px] shrink-0">⚠️</span>
                <div className="flex-1 min-w-0">
                  <div className="font-sans text-[13px] font-bold text-amber-800">
                    Rào chắn phân loại sản phẩm (Checkout Guard)
                  </div>
                  <div className="font-sans text-[12px] text-amber-700 mt-1 leading-[1.55]">
                    Giỏ hàng chứa sản phẩm đặc thù không được checkout online trực tiếp:
                    <ul className="list-disc pl-4.5 mt-1 font-semibold">
                      {restrictedItems.map(it => (
                        <li key={it.key}>{it.productName} ({it.category})</li>
                      ))}
                    </ul>
                    Theo quy định pháp lý, sản phẩm này chỉ được thực hiện qua quy trình tư vấn & báo giá riêng. Vui lòng <strong>xóa các sản phẩm này</strong> để checkout online, hoặc chọn <strong>"Gửi yêu cầu báo giá"</strong>.
                  </div>
                </div>
              </div>
            )}
            <CartPane items={items} updateQty={updateQty} remove={remove} />
          </div>
        )}

        {step === "checkout" && (
          <CheckoutPane payment={payment} setPayment={setPayment} />
        )}

        {/* Summary Sticky */}
        <aside className="sticky top-6">
          <Card title={step === "cart" ? "Tóm tắt đơn hàng" : "Tóm tắt"}>
            <div className="flex flex-col gap-2 mb-3">
              {items.map(it => (
                <div key={it.key} className="flex justify-between text-[12px]">
                  <span className="text-text-2 truncate pr-2 flex-1">
                    {it.productName} {it.qty > 1 && `(x${it.qty})`}
                  </span>
                  <span className="font-mono text-text-main font-medium shrink-0">
                    {fmtVND(it.priceNum * it.qty)}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="border-t border-border pt-3 flex flex-col gap-1.5">
              {step === "cart" && (
                <>
                  <div className="flex justify-between text-[12px] text-text-2">
                    <span>Tạm tính</span><span className="font-mono">{fmtVND(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[12px] text-text-2">
                    <span>Phí giao dịch · ước tính</span><span className="font-mono text-success">Miễn phí</span>
                  </div>
                </>
              )}
              
              <div className={`flex justify-between items-center text-[14px] font-bold text-text-main ${step === "cart" ? "mt-1.5 pt-1.5 border-t border-border" : ""}`}>
                <span>{step === "cart" ? "Tổng cộng" : "Tổng"}</span>
                <span className={`font-mono ${step === "cart" ? "text-[18px]" : "text-[20px]"}`}>{fmtVND(subtotal)}</span>
              </div>
            </div>
            
            {step === "cart" ? (
              <>
                <button 
                  onClick={() => !hasRestrictedItems && setStep("checkout")} 
                  disabled={hasRestrictedItems}
                  className={`w-full mt-3.5 h-11 border-none rounded-md text-[14px] font-semibold transition-all ${
                    hasRestrictedItems 
                      ? "bg-[#E7E5E4] text-[#A8A29E] cursor-not-allowed" 
                      : "bg-accent text-white cursor-pointer hover:opacity-90 active-premium"
                  }`}
                >
                  {hasRestrictedItems ? "Checkout bị khóa (Có BĐS/BH/Xe cộ)" : "Tiến hành checkout →"}
                </button>
                <button className={`w-full mt-2 h-9.5 border rounded-md text-[13px] font-medium cursor-pointer transition-colors active-premium ${
                  hasRestrictedItems 
                    ? "bg-accent-soft border-accent/25 text-accent hover:bg-accent-soft/80" 
                    : "bg-surface border-border-strong text-text-main hover:bg-bg"
                }`}>
                  📋 Gửi yêu cầu báo giá
                </button>
              </>
            ) : (
              <>
                <Link href="/w/overview" className="flex items-center justify-center w-full mt-3.5 h-12 bg-accent text-white border-none rounded-md text-[15px] font-semibold cursor-pointer hover:opacity-90 transition-opacity decoration-transparent active-premium">
                  Đặt hàng & thanh toán
                </Link>
                <p className="m-0 mt-2.5 text-[11px] text-text-3 text-center leading-[1.55]">
                  Đặt hàng đồng nghĩa đồng ý <span className="text-accent cursor-pointer hover:underline">Điều khoản mua hàng</span>
                </p>
              </>
            )}
          </Card>
        </aside>
      </div>
      </div>
    </div>
  );
}

function CartPane({ items, updateQty, remove }: any) {
  return (
    <div>
      <div className="flex justify-between items-baseline mb-3.5">
        <h1 className="m-0 text-[24px] font-bold text-text-main tracking-[-0.5px]">Giỏ hàng ({items.length})</h1>
        <span className="text-[12px] text-text-2">Chỉ áp dụng cho sản phẩm vật thể · không gồm BĐS, BH, TC...</span>
      </div>

      <Card title="Sản phẩm">
        <div className="flex flex-col gap-3">
          {items.map((it: any) => (
            <div key={it.key} className="flex gap-3.5 p-3 border border-border rounded-lg">
              <div className="w-[84px] h-[84px] rounded-md shrink-0 bg-gradient-to-br from-stone-300 to-stone-400" />
              <div className="flex-1 min-w-0">
                <div className="text-[14px] font-semibold text-text-main">{it.productName}</div>
                <div className="text-[11px] text-text-3 mt-0.5">{it.brand} · {it.subcategory}</div>
                {it.note && <div className="mt-1.5 text-[11px] text-text-2 italic">📝 {it.note}</div>}
                
                <div className="flex items-center gap-2.5 mt-2.5">
                  <div className="flex items-center border border-border rounded-[5px]">
                    <button onClick={() => updateQty(it.key, -1)} className="w-[26px] h-[26px] p-0 border-none bg-transparent cursor-pointer font-mono text-[14px] text-text-main hover:bg-bg rounded-l-[5px]">−</button>
                    <span className="w-7 text-center font-mono text-[13px] font-semibold">{it.qty}</span>
                    <button onClick={() => updateQty(it.key, 1)} className="w-[26px] h-[26px] p-0 border-none bg-transparent cursor-pointer font-mono text-[14px] text-text-main hover:bg-bg rounded-r-[5px]">+</button>
                  </div>
                  <button onClick={() => remove(it.key)} className="border-none bg-transparent text-error text-[12px] cursor-pointer p-0 hover:underline">Xóa</button>
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono text-[16px] font-bold text-text-main">{it.priceLabel}</div>
                {it.qty > 1 && <div className="text-[10px] text-text-3 mt-1">x{it.qty}</div>}
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <div className="p-8 text-center text-text-3 text-[13px]">
              Giỏ trống. <Link href="/" className="font-semibold text-accent hover:underline border-none bg-transparent cursor-pointer p-0">Khám phá sản phẩm →</Link>
            </div>
          )}
        </div>
      </Card>

      <div className="h-3.5" />

      <Card title="Loại yêu cầu">
        <div className="grid grid-cols-2 gap-2">
          {[
            ["quote", "📋 Yêu cầu báo giá", "Agent sẽ liên hệ với giá tốt nhất + ưu đãi"],
            ["instant", "⚡ Đặt hàng ngay", "Thanh toán online, giao trong 24-48h"],
          ].map(([k, t, d], i) => (
            <label key={k} className={`p-3.5 border-[1.5px] rounded-md cursor-pointer transition-colors ${i === 0 ? "border-accent bg-accent-soft" : "border-border bg-surface hover:border-border-strong"}`}>
              <div className="flex items-center mb-1">
                <input type="radio" name="type" defaultChecked={i === 0} className="accent-accent mr-1.5" />
                <span className="text-[13px] font-semibold text-text-main">{t}</span>
              </div>
              <div className="text-[11px] text-text-3 leading-[1.5] mt-1 pl-5">{d}</div>
            </label>
          ))}
        </div>
      </Card>
    </div>
  );
}

function CheckoutPane({ payment, setPayment }: any) {
  return (
    <div className="flex flex-col gap-3.5">
      <Card title="1. Thông tin giao hàng">
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <div className="text-[12px] font-semibold text-text-main mb-1">Họ tên <span className="text-error">*</span></div>
            <input placeholder="Phạm Quân" className="w-full h-[38px] px-3 border border-border rounded-md text-[13px] outline-none focus:border-accent" />
          </div>
          <div>
            <div className="text-[12px] font-semibold text-text-main mb-1">Điện thoại <span className="text-error">*</span></div>
            <input placeholder="0903 xxx xxxx" className="w-full h-[38px] px-3 border border-border rounded-md text-[13px] font-mono outline-none focus:border-accent" />
          </div>
        </div>
        <div className="mb-3">
          <div className="text-[12px] font-semibold text-text-main mb-1">Địa chỉ giao hàng <span className="text-error">*</span></div>
          <input placeholder="Số nhà, đường, phường, quận" className="w-full h-[38px] px-3 border border-border rounded-md text-[13px] outline-none focus:border-accent" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="text-[12px] font-semibold text-text-main mb-1">Tỉnh / Thành phố</div>
            <select className="w-full h-[38px] px-3 border border-border rounded-md text-[13px] bg-surface outline-none focus:border-accent">
              <option>TP. Hồ Chí Minh</option>
              <option>Hà Nội</option>
            </select>
          </div>
          <div>
            <div className="text-[12px] font-semibold text-text-main mb-1">Ghi chú giao hàng</div>
            <input placeholder="VD: gọi trước 30 phút" className="w-full h-[38px] px-3 border border-border rounded-md text-[13px] outline-none focus:border-accent" />
          </div>
        </div>
      </Card>

      <Card title="2. Phương thức thanh toán">
        <div className="flex flex-col gap-2">
          {[
            ["bank", "Chuyển khoản ngân hàng", "VCB · BIDV · TCB"],
            ["card", "Thẻ tín dụng / ATM", "Visa · MasterCard · Napas"],
            ["zalo", "Ví ZaloPay / MoMo", "Thanh toán nhanh qua app"],
            ["cash", "Tiền mặt khi nhận hàng", "Áp dụng dưới ₫20tr"],
            ["install", "Trả góp 0% · 6-24 tháng", "Áp dụng cho xe & sản phẩm > ₫50tr"],
          ].map(([k, t, d]) => {
            const isSelected = payment === k;
            return (
              <label key={k} className={`flex gap-2.5 p-3 border-[1.5px] rounded-md cursor-pointer transition-colors items-center ${isSelected ? "border-accent bg-accent-soft" : "border-border bg-surface hover:border-border-strong"}`}>
                <input type="radio" checked={isSelected} onChange={() => setPayment(k)} className="accent-accent" />
                <div className="flex-1">
                  <div className="text-[13px] font-semibold text-text-main">{t}</div>
                  <div className="text-[11px] text-text-3 mt-0.5">{d}</div>
                </div>
              </label>
            );
          })}
        </div>
      </Card>

      <Card title="3. Đối chiếu pháp lý (cho Xe cộ)">
        <p className="m-0 mb-2.5 text-[12px] text-text-2 leading-[1.55]">Với xe cộ, cần verify giấy tờ trước khi giao. Có thể upload sau.</p>
        <div className="flex flex-col gap-2">
          {[
            ["CCCD/CMND người mua", true],
            ["Đăng ký hộ khẩu", false],
            ["Hợp đồng vay (nếu có)", false],
          ].map(([k, done], i) => (
            <div key={i} className="flex justify-between items-center px-3 py-2 border border-border rounded-md bg-surface">
              <span className="text-[12px] text-text-main">{k}</span>
              <button className={`px-2.5 py-1 border rounded-[4px] text-[11px] cursor-pointer transition-colors ${done ? "border-success text-success bg-success/10" : "border-border text-text-2 bg-surface hover:bg-bg"}`}>
                {done ? "✓ Đã upload" : "Upload"}
              </button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Card({ title, children, className = "" }: { title: string, children: React.ReactNode, className?: string }) {
  return (
    <div className={`bg-surface border border-border rounded-lg p-4.5 ${className}`}>
      <h3 className="m-0 mb-3 font-sans text-[14px] font-semibold text-text-main tracking-[-0.1px]">{title}</h3>
      {children}
    </div>
  );
}
