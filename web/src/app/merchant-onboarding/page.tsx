"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, AlertTriangle, Upload, Search, Plus, Trash2 } from "lucide-react";
import { PLATFORM_BRANDS } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

const MERCHANT_ONB_STEPS = [
  { id: "welcome", label: "Loại doanh nghiệp", short: "01" },
  { id: "company", label: "Thông tin doanh nghiệp", short: "02" },
  { id: "legal", label: "GPKD & MST", short: "03" },
  { id: "rep", label: "Người đại diện · KYC", short: "04" },
  { id: "brands", label: "Brands & Platform", short: "05" },
  { id: "locations", label: "Địa điểm chi nhánh", short: "06" },
  { id: "agents", label: "Mời agents", short: "07" },
  { id: "plan", label: "Gói & launch", short: "08" },
];

// Rich platform brands matching thodia-data-v2.jsx
const RICH_PLATFORM_BRANDS: Record<string, any> = {
  vinhomes: {
    id: "vinhomes",
    name: "Vinhomes",
    legalName: "Công ty CP Vinhomes",
    industry: "Bất động sản",
    mappedMerchants: 184,
    products: 84200,
    cover: "linear-gradient(135deg, #1c2c5b 0%, #2a3f7d 100%)",
    color: "#1c2c5b",
  },
  apple: {
    id: "apple",
    name: "Apple",
    legalName: "Apple Inc.",
    industry: "Công nghệ",
    mappedMerchants: 1842,
    products: 184,
    cover: "linear-gradient(135deg, #1C1917 0%, #57534E 100%)",
    color: "#1C1917",
  },
  toyota: {
    id: "toyota",
    name: "Toyota",
    legalName: "Toyota Motor Corporation",
    industry: "Ô tô",
    mappedMerchants: 842,
    products: 38,
    cover: "linear-gradient(135deg, #b91c1c 0%, #ef4444 100%)",
    color: "#b91c1c",
  }
};

export default function MerchantOnboardingPage() {
  const [stepIdx, setStepIdx] = useState(0);
  const [data, setData] = useState({
    businessType: "company", // company | household | foreign
    companyName: "Công ty Cổ phần Thiên Long Group",
    tradingName: "Thiên Long",
    industry: "fnb",
    taxId: "0312485992",
    gpkdNumber: "GPKD-0312485992",
    gpkdIssuedAt: "12/04/2018",
    gpkdIssuer: "Sở KH&ĐT TP.HCM",
    gpkdFile: true,
    repName: "Nguyễn Thiên Long",
    repTitle: "Tổng Giám đốc",
    repCccd: "079085xxxxxx",
    repKycFront: true,
    repKycBack: true,
    repSelfie: false,
    brandStrategy: "single", // single | multi
    mappedPlatform: ["vinhomes"],
    brands: [
      { name: "Thiên Long Coffee", industry: "F&B", verified: true },
      { name: "Thiên Long Express", industry: "F&B", verified: false }
    ],
    locations: [
      { name: "Thiên Long Coffee · Hoàn Kiếm", address: "28 Hàng Bè, Q. Hoàn Kiếm, Hà Nội", coords: "21.0312, 105.8524" },
      { name: "Thiên Long Coffee · Bến Thành", address: "142 Lê Lợi, Q.1, TP.HCM", coords: "10.7717, 106.6986" }
    ],
    invitedAgents: ["manager@thienlong.vn", "lead@thienlong.vn"],
    plan: "growth", // starter | growth | enterprise
  });

  const update = (patch: Partial<typeof data>) => setData(d => ({ ...d, ...patch }));
  const step = MERCHANT_ONB_STEPS[stepIdx];
  const progress = ((stepIdx + 1) / MERCHANT_ONB_STEPS.length) * 100;

  const goNext = () => setStepIdx(s => Math.min(s + 1, MERCHANT_ONB_STEPS.length - 1));
  const goBack = () => setStepIdx(s => Math.max(s - 1, 0));

  return (
    <div className="flex-1 overflow-y-auto bg-bg flex justify-center w-full min-h-screen">
      <div className="w-full max-w-[1130px] bg-bg min-h-full border-x border-border flex flex-col font-sans pb-12">
      {/* Header */}
      <div className="px-7 py-3.5 border-b border-border bg-surface flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-text-2 text-[12px] hover:text-text-main transition-colors">
            ← Thoát
          </Link>
          <div className="w-px h-3.5 bg-border" />
          <div>
            <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1.5px] uppercase">
              MERCHANT · SELF-ONBOARDING
            </div>
            <div className="text-[14px] font-semibold text-text-main mt-0.5">
              Đăng ký doanh nghiệp lên Thodia
            </div>
          </div>
        </div>
        <div className="font-mono text-[11px] text-text-2">
          Bước {stepIdx + 1} / {MERCHANT_ONB_STEPS.length} · ~ 15 phút
        </div>
      </div>

      <div className="px-4 md:px-7 py-6 grid grid-cols-1 lg:grid-cols-[260px_1fr_320px] gap-6 items-start max-w-[1400px] mx-auto w-full">
        {/* Left Sidebar: Stepper */}
        <div className="lg:sticky lg:top-[70px] bg-surface border border-border p-4.5 rounded-lg w-full">
          <div>
            <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1px] mb-1.5 uppercase">
              TIẾN TRÌNH
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1 bg-[#F5F5F4] rounded-full overflow-hidden">
                <div className="h-full bg-accent transition-all duration-300" style={{ width: `${progress}%` }} />
              </div>
              <span className="font-mono text-[10px] text-text-2 font-semibold">{Math.round(progress)}%</span>
            </div>
          </div>
          <div className="hidden lg:flex flex-col gap-px mt-4">
            {MERCHANT_ONB_STEPS.map((s, i) => {
              const isPast = i < stepIdx;
              const isCurrent = i === stepIdx;
              const isFuture = i > stepIdx;

              return (
                <button
                  key={s.id}
                  onClick={() => !isFuture && setStepIdx(i)}
                  disabled={isFuture}
                  className={`flex gap-3 items-center px-2.5 py-2 rounded-md text-left transition-colors w-full active-premium
                    ${isCurrent ? "bg-accent-soft" : "bg-transparent"}
                    ${isFuture ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:bg-bg"}
                  `}
                >
                  <span className={`w-5.5 h-5.5 rounded-full shrink-0 font-mono text-[9.5px] font-bold flex items-center justify-center
                    ${isPast ? "bg-success text-white" : isCurrent ? "bg-accent text-white" : "bg-bg border border-border text-text-3"}
                  `}>
                    {isPast ? <Check size={10} /> : s.short}
                  </span>
                  <span className={`text-[12.5px] ${isCurrent ? "font-semibold text-accent" : "font-medium text-text-main"}`}>
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="hidden lg:block mt-4.5 p-3 bg-bg border border-border rounded-md text-[11.5px] text-text-2 leading-[1.5]">
            <div className="font-mono text-[9px] text-text-3 font-semibold tracking-[1px] mb-1 uppercase">
              SAU KHI XÁC MINH
            </div>
            <ul className="list-disc pl-4 space-y-1">
              <li>Workspace được tạo</li>
              <li>Brand & location chuẩn schema</li>
              <li>Agents nhận email tự join</li>
            </ul>
          </div>
        </div>

        {/* Center: Main Form Area */}
        <div className="bg-surface border border-border rounded-[10px] p-6.5 min-h-[500px] flex flex-col justify-between">
          <div className="flex-1">
            {step.id === "welcome" && <StepWelcome data={data} update={update} />}
            {step.id === "company" && <StepCompany data={data} update={update} />}
            {step.id === "legal" && <StepLegal data={data} update={update} />}
            {step.id === "rep" && <StepRep data={data} update={update} />}
            {step.id === "brands" && <StepBrands data={data} update={update} />}
            {step.id === "locations" && <StepLocations data={data} update={update} />}
            {step.id === "agents" && <StepAgents data={data} update={update} />}
            {step.id === "plan" && <StepPlan data={data} update={update} />}
          </div>

          {/* Stepper Footer Controls */}
          <div className="mt-8 pt-4.5 border-t border-border flex justify-between items-center">
            <button
              onClick={goBack}
              disabled={stepIdx === 0}
              className="px-3.5 py-2 border border-border bg-surface text-text-2 text-[12.5px] font-medium rounded-md hover:bg-bg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              ← Bước trước
            </button>
            <button className="px-3.5 py-2 bg-transparent text-text-2 text-[12px] hover:text-text-main hover:underline">
              Lưu nháp & thoát
            </button>
            <button
              onClick={goNext}
              className="px-5 py-2.5 bg-accent text-white text-[12.5px] font-semibold rounded-md hover:opacity-90 transition-opacity"
            >
              {stepIdx === MERCHANT_ONB_STEPS.length - 1 ? (
                <Link href="/w/overview">Hoàn tất & launch workspace</Link>
              ) : (
                "Tiếp tục →"
              )}
            </button>
          </div>
        </div>

        {/* Right Sidebar: Live Preview */}
        <div className="sticky top-[70px] bg-surface border border-border p-4.5 rounded-lg flex flex-col gap-4">
          <div>
            <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1px] mb-1.5 uppercase">
              XEM TRƯỚC WORKSPACE
            </div>
            <div className="flex gap-3 items-center p-3 bg-bg rounded-lg border border-border">
              <div className="w-10 h-10 rounded-md bg-accent text-white flex items-center justify-center font-bold text-[14px]">
                {data.tradingName ? data.tradingName.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase() : "?"}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-[13.5px] text-text-main truncate">
                  {data.tradingName || "Tên thương mại"}
                </div>
                <div className="text-[11px] text-text-2 mt-0.5 uppercase tracking-wide">
                  {data.businessType === "company" ? "Doanh nghiệp" : "Hộ kinh doanh"} · {data.industry.toUpperCase()}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 font-sans text-[12px] border-t border-border pt-3">
            <div className="flex justify-between">
              <span className="text-text-3">Mã số thuế:</span>
              <span className="font-mono font-medium text-text-main">{data.taxId || "—"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-3">GPKD:</span>
              <span className="font-mono font-medium text-text-main truncate max-w-[150px]">{data.gpkdNumber || "—"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-3">Người đại diện:</span>
              <span className="font-medium text-text-main truncate max-w-[150px]">{data.repName || "—"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-3">Brands liên kết:</span>
              <span className="font-mono font-medium text-text-main">
                {data.brands.length + data.mappedPlatform.length} brand(s)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-3">Locations chi nhánh:</span>
              <span className="font-mono font-medium text-text-main">{data.locations.length} chi nhánh</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-3">Agents mời join:</span>
              <span className="font-mono font-medium text-text-main">{data.invitedAgents.length} agents</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-3">Gói lựa chọn:</span>
              <span className="font-mono font-bold text-accent uppercase">{data.plan}</span>
            </div>
          </div>

          <div className="p-3 bg-bg rounded-lg border border-border font-mono text-[9px] text-text-3 leading-relaxed break-all">
            {"{"}
            <br />
            &nbsp;&nbsp;&quot;@context&quot;: &quot;https://schema.org&quot;,
            <br />
            &nbsp;&nbsp;&quot;@type&quot;: &quot;Organization&quot;,
            <br />
            &nbsp;&nbsp;&quot;name&quot;: &quot;{data.companyName}&quot;,
            <br />
            &nbsp;&nbsp;&quot;alternateName&quot;: &quot;{data.tradingName}&quot;,
            <br />
            &nbsp;&nbsp;&quot;taxID&quot;: &quot;{data.taxId}&quot;,
            <br />
            &nbsp;&nbsp;&quot;numberOfLocations&quot;: {data.locations.length},
            <br />
            &nbsp;&nbsp;&quot;verificationStatus&quot;: &quot;{stepIdx >= 7 ? "approved" : "pending"}&quot;
            <br />
            {"}"}
          </div>
        </div>
      </div>
    </div>
  </div>
);
}

// --- Common Components ---

interface StepHeaderProps {
  kicker: string;
  title: string;
  sub: string;
}

function StepHeader({ kicker, title, sub }: StepHeaderProps) {
  return (
    <div className="mb-5.5">
      <div className="font-mono text-[10px] text-accent font-semibold tracking-[1px] mb-1.5 uppercase">
        {kicker}
      </div>
      <h2 className="m-0 mb-1.5 text-[20px] font-bold text-text-main tracking-[-0.3px]">
        {title}
      </h2>
      <p className="m-0 text-[13px] text-text-2 leading-[1.6]">
        {sub}
      </p>
    </div>
  );
}

interface FieldProps {
  label: string;
  hint?: string;
  children: React.ReactNode;
  required?: boolean;
}

function Field({ label, hint, children, required }: FieldProps) {
  return (
    <div className="mb-4">
      <div className="text-[12.5px] font-semibold text-text-main mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </div>
      {children}
      {hint && <div className="mt-1 text-[11px] text-text-3 font-sans leading-relaxed">{hint}</div>}
    </div>
  );
}

interface InputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  mono?: boolean;
}

function Input({ value, onChange, placeholder, mono }: InputProps) {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full box-border h-[38px] px-3 border border-border rounded-md text-[13px] text-text-main outline-none focus:border-accent bg-surface ${
        mono ? "font-mono" : "font-sans"
      }`}
    />
  );
}

interface UploadAreaProps {
  done: boolean;
  label: string;
  hint: string;
  kind?: "doc" | "selfie";
  onUpload?: () => void;
}

function UploadArea({ done, label, hint, kind = "doc", onUpload }: UploadAreaProps) {
  return (
    <div
      onClick={onUpload}
      className={`border-[1.5px] border-dashed rounded-md p-4 flex gap-3.5 items-center cursor-pointer hover:border-accent transition-colors
        ${done ? "border-success bg-success-soft" : "border-border-strong bg-bg"}
      `}
    >
      <div
        className={`w-10 h-10 rounded-md flex items-center justify-center shrink-0
          ${done ? "bg-success text-white border-none" : "bg-surface border border-border text-text-3"}
        `}
      >
        {done ? <Check size={18} /> : kind === "selfie" ? "📷" : <Upload size={16} />}
      </div>
      <div className="flex-1">
        <div className={`text-[12.5px] font-semibold ${done ? "text-success" : "text-text-main"}`}>
          {done ? `✓ Đã tải lên · scan_${label.toLowerCase().replace(/ /g, "_")}.jpg` : label}
        </div>
        <div className="text-[11px] text-text-3 mt-0.5">{hint}</div>
      </div>
      <button className="px-3 py-1.5 border border-border bg-surface text-text-2 text-[11px] font-medium rounded hover:bg-bg transition-colors shrink-0">
        {done ? "Đổi" : "Chọn file"}
      </button>
    </div>
  );
}

// --- Step Content Components ---

function StepWelcome({ data, update }: any) {
  return (
    <>
      <StepHeader
        kicker="BƯỚC 1 / 8"
        title="Loại hình doanh nghiệp của bạn?"
        sub="Quy định pháp lý tại Việt Nam phân biệt 3 loại — Thodia có quy trình xác minh (KYC/KYB) riêng biệt cho từng loại."
      />
      <div className="flex flex-col gap-3">
        {[
          {
            key: "company",
            title: "Doanh nghiệp / Công ty",
            desc: "Công ty Cổ phần, TNHH, MTV... có mã số thuế doanh nghiệp và GPKD do Sở KH&ĐT cấp.",
            icon: "🏢"
          },
          {
            key: "household",
            title: "Hộ kinh doanh cá thể",
            desc: "Có giấy chứng nhận đăng ký hộ kinh doanh do UBND Quận/Huyện cấp, mã số thuế cá nhân đại diện.",
            icon: "🏠"
          },
          {
            key: "foreign",
            title: "Doanh nghiệp FDI / Nước ngoài",
            desc: "Doanh nghiệp có vốn đầu tư nước ngoài, có giấy phép đầu tư và văn phòng đại diện hợp pháp tại VN.",
            icon: "🌏"
          }
        ].map(item => {
          const isSelected = data.businessType === item.key;
          return (
            <label
              key={item.key}
              className={`flex gap-3.5 p-4 border-[1.5px] rounded-lg cursor-pointer transition-colors
                ${isSelected ? "border-accent bg-accent-soft" : "border-border bg-surface hover:border-border-strong"}
              `}
            >
              <input
                type="radio"
                checked={isSelected}
                onChange={() => update({ businessType: item.key })}
                className="mt-0.5 accent-accent w-4 h-4 shrink-0"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[18px]">{item.icon}</span>
                  <span className="text-[13.5px] font-bold text-text-main">{item.title}</span>
                </div>
                <div className="text-[12px] text-text-2 leading-relaxed">{item.desc}</div>
              </div>
            </label>
          );
        })}
      </div>

      <div className="mt-5.5 p-3.5 bg-bg border border-border rounded-md">
        <div className="text-[12px] font-semibold text-text-main mb-2">Hồ sơ cần chuẩn bị ở các bước sau:</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[12px] text-text-2">
          <div>📄 Giấy phép kinh doanh scan (PDF/JPG)</div>
          <div>🔢 Mã số thuế doanh nghiệp</div>
          <div>🪪 CCCD của Người đại diện pháp lý</div>
          <div>🏷 Logo và hình ảnh thương hiệu</div>
        </div>
      </div>
    </>
  );
}

function StepCompany({ data, update }: any) {
  return (
    <>
      <StepHeader
        kicker="BƯỚC 2 / 8"
        title="Thông tin doanh nghiệp"
        sub="Thông tin đăng ký chính thức phục vụ Schema Organization chuẩn Google Local Search."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Tên đầy đủ pháp lý" required hint="Theo giấy phép kinh doanh (GPKD)">
          <Input
            value={data.companyName}
            onChange={e => update({ companyName: e.target.value })}
            placeholder="Vd: Công ty Cổ phần Thiên Long Group"
          />
        </Field>
        <Field label="Tên thương hiệu thường gọi" hint="AlternateName - Tên khách hàng hay tìm kiếm">
          <Input
            value={data.tradingName}
            onChange={e => update({ tradingName: e.target.value })}
            placeholder="Vd: Thiên Long Coffee"
          />
        </Field>
        <Field label="Ngành nghề kinh doanh" required>
          <select
            value={data.industry}
            onChange={e => update({ industry: e.target.value })}
            className="w-full box-border h-[38px] px-3 border border-border rounded-md text-[13px] text-text-main outline-none focus:border-accent bg-surface font-sans"
          >
            <option value="bds">Bất động sản</option>
            <option value="baohiem">Bảo hiểm</option>
            <option value="fnb">F&B / Nhà hàng / Coffee</option>
            <option value="taichinh">Tài chính / Đầu tư</option>
            <option value="beauty">Spa / Làm đẹp</option>
            <option value="education">Giáo dục / Trường học</option>
          </select>
        </Field>
        <Field label="Năm thành lập" required>
          <Input value="2018" onChange={() => {}} mono />
        </Field>
        <Field label="Email liên hệ chính" required hint="Sẽ gửi OTP verify">
          <Input value="contact@thienlong.vn" onChange={() => {}} />
        </Field>
        <Field label="Số điện thoại / Hotline" required>
          <Input value="1900 1234" onChange={() => {}} mono />
        </Field>
      </div>

      <div className="mt-4">
        <Field label="Logo thương hiệu" hint="Hình vuông, tối thiểu 400x400px, định dạng PNG/JPG">
          <div className="flex gap-4 items-center mt-1">
            <div className="w-14 h-14 rounded-lg bg-bg border border-dashed border-border-strong flex items-center justify-center text-text-3 text-[10px] font-mono font-bold">
              LOGO
            </div>
            <button className="px-3.5 py-2 border border-border bg-surface text-[12px] text-text-main rounded-md hover:bg-bg transition-colors">
              Upload logo
            </button>
            <span className="text-[11px] text-text-3">Hoặc sử dụng logo tạo tự động theo tên viết tắt</span>
          </div>
        </Field>
      </div>
    </>
  );
}

function StepLegal({ data, update }: any) {
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(true);

  return (
    <>
      <StepHeader
        kicker="BƯỚC 3 / 8"
        title="Thông tin Pháp lý & MST"
        sub="Thodia tự động đối chiếu thông tin với CSDL Cổng thông tin đăng ký doanh nghiệp quốc gia."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <Field label="Mã số thuế (MST)" required hint="Mã số gồm 10 hoặc 13 số">
          <Input value={data.taxId} onChange={e => update({ taxId: e.target.value })} mono />
        </Field>
        <Field label="Số giấy phép kinh doanh" required>
          <Input value={data.gpkdNumber} onChange={e => update({ gpkdNumber: e.target.value })} mono />
        </Field>
        <Field label="Ngày cấp phép" required>
          <Input value={data.gpkdIssuedAt} onChange={e => update({ gpkdIssuedAt: e.target.value })} mono />
        </Field>
        <Field label="Cơ quan cấp phép" required>
          <Input value={data.gpkdIssuer} onChange={e => update({ gpkdIssuer: e.target.value })} />
        </Field>
      </div>

      {verified && (
        <div className="p-3 bg-success-soft border border-[#BBF7D0] rounded-md flex gap-3 items-center mb-5.5">
          <Check size={16} className="text-success shrink-0" />
          <div className="text-[12px]">
            <div className="font-semibold text-success">✓ Dữ liệu khớp 100% với CSDL Quốc Gia</div>
            <div className="text-success mt-0.5">Công ty đang hoạt động · Đại diện pháp luật: Nguyễn Thiên Long</div>
          </div>
        </div>
      )}

      <Field label="Ảnh scan GPKD bản chính" required hint="File định dạng PDF hoặc ảnh JPG rõ nét, đầy đủ con dấu mộc đỏ">
        <UploadArea done={data.gpkdFile} label="Tải lên scan GPKD" hint="PDF / JPG · Dung lượng ≤ 10MB" />
      </Field>
    </>
  );
}

function StepRep({ data, update }: any) {
  return (
    <>
      <StepHeader
        kicker="BƯỚC 4 / 8"
        title="Người đại diện pháp lý"
        sub="Người chịu trách nhiệm pháp lý cao nhất và là Owner đầu tiên quản trị Workspace này."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <Field label="Họ tên đầy đủ" required hint="Khớp chính xác với CCCD">
          <Input value={data.repName} onChange={e => update({ repName: e.target.value })} />
        </Field>
        <Field label="Chức vụ tại doanh nghiệp" required>
          <Input value={data.repTitle} onChange={e => update({ repTitle: e.target.value })} />
        </Field>
        <Field label="Số CCCD / Hộ chiếu" required hint="Sẽ đối chiếu qua VNeID">
          <Input value={data.repCccd} onChange={e => update({ repCccd: e.target.value })} mono />
        </Field>
        <Field label="Email đăng nhập quản trị" required hint="Tài khoản Owner chính">
          <Input value="long.nguyen@thienlong.vn" onChange={() => {}} mono />
        </Field>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4.5">
        <Field label="CCCD Mặt trước" required>
          <UploadArea done={data.repKycFront} label="Tải lên CCCD mặt trước" hint="Ảnh rõ nét, không mờ sáng" />
        </Field>
        <Field label="CCCD Mặt sau" required>
          <UploadArea done={data.repKycBack} label="Tải lên CCCD mặt sau" hint="Ảnh rõ nét, không che góc" />
        </Field>
      </div>

      <Field label="Selfie chân dung cầm CCCD" required hint="Xác thực sinh trắc học thời gian thực chống giả mạo">
        <UploadArea
          done={data.repSelfie}
          label="Mở camera selfie xác minh"
          hint="Không đeo kính mát, khẩu trang, nhìn thẳng ống kính"
          kind="selfie"
          onUpload={() => update({ repSelfie: true })}
        />
      </Field>

      <div className="p-3 bg-brand-purple-soft border border-[#BFDBFE] rounded-md text-[12px] text-brand-purple leading-relaxed mt-4">
        🔒 <strong>Bảo mật thông tin:</strong> Ảnh CCCD chỉ được mã hóa lưu trữ phục vụ xác minh KYB, không bao giờ hiển thị công khai trên hồ sơ doanh nghiệp.
      </div>
    </>
  );
}

function StepBrands({ data, update }: any) {
  const [ownBrandInput, setOwnBrandInput] = useState("");
  const [ownBrandInd, setOwnBrandInd] = useState("F&B");
  const [conflictMsg, setConflictMsg] = useState("");

  const updateOwnBrandName = (index: number, newName: string) => {
    const next = [...data.brands];
    next[index].name = newName;
    update({ brands: next });
  };

  const updateOwnBrandInd = (index: number, newInd: string) => {
    const next = [...data.brands];
    next[index].industry = newInd;
    update({ brands: next });
  };

  const removeOwnBrand = (index: number) => {
    update({ brands: data.brands.filter((_: any, idx: number) => idx !== index) });
  };

  const checkConflict = (name: string) => {
    const matched = Object.values(RICH_PLATFORM_BRANDS).find(
      b => b.name.toLowerCase() === name.trim().toLowerCase()
    );
    return matched;
  };

  const addOwnBrand = () => {
    if (!ownBrandInput.trim()) return;
    const conflict = checkConflict(ownBrandInput);
    if (conflict) {
      setConflictMsg(conflict.name);
      return;
    }
    setConflictMsg("");
    update({
      brands: [...data.brands, { name: ownBrandInput, industry: ownBrandInd, verified: false }]
    });
    setOwnBrandInput("");
  };

  const togglePlatformBrand = (id: string) => {
    const next = data.mappedPlatform.includes(id)
      ? data.mappedPlatform.filter((x: string) => x !== id)
      : [...data.mappedPlatform, id];
    update({ mappedPlatform: next });
  };

  return (
    <>
      <StepHeader
        kicker="BƯỚC 5 / 8"
        title="Quản lý Brands & Platform Mapping"
        sub="Tick chọn các Platform Brands có sẵn (bán/phân phối miễn phí) hoặc thêm thương hiệu riêng của bạn."
      />

      {/* Platform Brands mapping */}
      <Field label="Brands có sẵn trên Platform" hint="Thodia quản lý nội dung chính - Tick để liên kết và phân phối">
        <div className="flex flex-col gap-2.5 mt-1.5">
          {Object.values(RICH_PLATFORM_BRANDS).map((b: any) => {
            const checked = data.mappedPlatform.includes(b.id);
            return (
              <label
                key={b.id}
                className={`flex gap-3.5 p-3 border rounded-lg cursor-pointer transition-colors items-center
                  ${checked ? "border-accent bg-accent-soft" : "border-border bg-surface hover:border-border-strong"}
                `}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => togglePlatformBrand(b.id)}
                  className="accent-accent w-4 h-4 shrink-0"
                />
                <div
                  className="w-10 h-10 rounded-md shrink-0 flex items-center justify-center text-white font-bold font-mono text-[14px]"
                  style={{ background: b.cover }}
                >
                  {b.name.substring(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex gap-2 items-center">
                    <span className="text-[13px] font-bold text-text-main truncate">{b.name}</span>
                    <Badge kind="verified" className="text-[9px]">PLATFORM</Badge>
                  </div>
                  <div className="text-[11px] text-text-2 mt-0.5">
                    {b.industry} · {b.mappedMerchants} merchants đang phân phối · {b.products} sản phẩm
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </Field>

      <div className="p-3.5 bg-accent-soft border border-[#BFDBFE] rounded-lg text-[12px] text-accent leading-relaxed mb-5.5">
        💡 <strong>Liên kết Platform Brand:</strong> Tiết kiệm thời gian, tự động đồng bộ hóa thông tin, logo và mô tả chính thức từ Thodia Catalog. Doanh nghiệp chỉ cần map sản phẩm/agents trực thuộc chi nhánh của mình.
      </div>

      {/* Own Brand Management */}
      <Field label="Thương hiệu riêng của doanh nghiệp" hint="Tự quản lý hồ sơ, logo và nội dung schema">
        <div className="flex flex-col gap-3 mt-1.5">
          {data.brands.map((b: any, index: number) => {
            const conflict = checkConflict(b.name);
            return (
              <div
                key={index}
                className={`p-3 border.5 rounded-lg flex flex-col gap-2.5 bg-surface border ${
                  conflict ? "border-danger bg-red-50/20" : "border-border"
                }`}
              >
                <div className="flex gap-3 items-center">
                  <div className="w-9 h-9 rounded bg-gradient-to-br from-[#b8451e] to-[#d97706] text-white flex items-center justify-center font-bold text-[13px] shrink-0">
                    {b.name ? b.name.charAt(0).toUpperCase() : "?"}
                  </div>
                  <input
                    type="text"
                    value={b.name}
                    onChange={e => updateOwnBrandName(index, e.target.value)}
                    placeholder="Tên thương hiệu riêng"
                    className="flex-1 h-[32px] px-2.5 border border-border rounded text-[12.5px] outline-none focus:border-accent"
                  />
                  <select
                    value={b.industry}
                    onChange={e => updateOwnBrandInd(index, e.target.value)}
                    className="h-[32px] px-2 border border-border rounded text-[11.5px] bg-surface outline-none"
                  >
                    <option value="F&B">F&B</option>
                    <option value="BĐS">Bất động sản</option>
                    <option value="Bảo hiểm">Bảo hiểm</option>
                    <option value="Tài chính">Tài chính</option>
                    <option value="Spa">Làm đẹp</option>
                  </select>
                  <button
                    onClick={() => removeOwnBrand(index)}
                    className="w-[32px] h-[32px] border border-border rounded bg-surface hover:bg-bg flex items-center justify-center text-text-2 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
                {conflict && (
                  <div className="p-2.5 bg-red-50 border border-red-200 rounded text-[11.5px] text-red-700 flex gap-2 items-start">
                    <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                    <div>
                      <strong>Trùng lặp platform brand:</strong> &quot;{conflict.name}&quot; đã tồn tại trên Platform Thodia. Bạn không được tạo brand riêng trùng tên. Hãy tick chọn mapping ở phần phía trên.
                      <button
                        onClick={() => {
                          togglePlatformBrand(conflict.id);
                          removeOwnBrand(index);
                        }}
                        className="mt-1.5 block px-2.5 py-1 bg-accent text-white font-semibold rounded text-[10px] hover:opacity-90"
                      >
                        Chuyển sang Platform Mapping
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex gap-2.5 items-center p-3 bg-bg border border-dashed border-border-strong rounded-lg">
            <input
              type="text"
              value={ownBrandInput}
              onChange={e => setOwnBrandInput(e.target.value)}
              placeholder="Tên thương hiệu riêng muốn thêm..."
              className="flex-1 h-[34px] px-2.5 border border-border rounded text-[12.5px] bg-surface outline-none focus:border-accent"
            />
            <select
              value={ownBrandInd}
              onChange={e => setOwnBrandInd(e.target.value)}
              className="h-[34px] px-2 border border-border rounded text-[12px] bg-surface outline-none"
            >
              <option value="F&B">F&B</option>
              <option value="BĐS">Bất động sản</option>
              <option value="Bảo hiểm">Bảo hiểm</option>
              <option value="Tài chính">Tài chính</option>
              <option value="Spa">Làm đẹp</option>
            </select>
            <button
              onClick={addOwnBrand}
              className="px-3.5 h-[34px] bg-accent text-white font-semibold rounded text-[12px] hover:opacity-90 transition-opacity flex items-center gap-1.5 shrink-0"
            >
              <Plus size={14} /> Thêm
            </button>
          </div>

          {conflictMsg && (
            <div className="p-2.5 bg-amber-50 border border-amber-200 text-amber-800 rounded text-[11.5px] flex gap-2">
              <AlertTriangle size={14} className="shrink-0 mt-0.5" />
              <span>
                Thương hiệu <strong>{conflictMsg}</strong> là platform brand. Hãy click chọn mapping ở trên thay vì thêm brand riêng.
              </span>
            </div>
          )}
        </div>
      </Field>
    </>
  );
}

function StepLocations({ data, update }: any) {
  const [locName, setLocName] = useState("");
  const [locAddr, setLocAddr] = useState("");
  const [locCoords, setLocCoords] = useState("10.7717, 106.6986");

  const addLocation = () => {
    if (!locName.trim() || !locAddr.trim()) return;
    update({
      locations: [...data.locations, { name: locName, address: locAddr, coords: locCoords }]
    });
    setLocName("");
    setLocAddr("");
  };

  const removeLocation = (index: number) => {
    update({
      locations: data.locations.filter((_: any, idx: number) => idx !== index)
    });
  };

  return (
    <>
      <StepHeader
        kicker="BƯỚC 6 / 8"
        title="Địa điểm chi nhánh (Locations)"
        sub="Mỗi địa điểm vật lý sẽ có 1 trang Local SEO chuẩn LocalBusiness riêng có pin định vị trên bản đồ Thodia."
      />
      <div className="flex flex-col gap-3.5 mb-5">
        {data.locations.map((loc: any, i: number) => (
          <div key={i} className="p-3 bg-surface border border-border rounded-lg flex items-center gap-3 justify-between">
            <div className="w-7 h-7 rounded-full bg-success/10 text-success flex items-center justify-center shrink-0">
              <Check size={13} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-bold text-text-main truncate">{loc.name}</div>
              <div className="text-[11px] text-text-2 mt-0.5 truncate">📍 {loc.address}</div>
            </div>
            <div className="font-mono text-[10px] text-text-3 shrink-0 hidden md:block">{loc.coords}</div>
            <button
              onClick={() => removeLocation(i)}
              className="text-text-3 hover:text-red-500 font-sans text-[12px] p-1 cursor-pointer transition-colors"
            >
              Xóa
            </button>
          </div>
        ))}

        <div className="p-4 bg-bg border border-dashed border-border-strong rounded-lg flex flex-col gap-3">
          <div className="text-[12.5px] font-bold text-text-main">Thêm địa điểm mới</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              value={locName}
              onChange={e => setLocName(e.target.value)}
              placeholder="Tên chi nhánh (Vd: Thiên Long - Hoàn Kiếm)"
              className="h-[36px] px-2.5 border border-border rounded text-[12.5px] bg-surface outline-none focus:border-accent"
            />
            <input
              type="text"
              value={locCoords}
              onChange={e => setLocCoords(e.target.value)}
              placeholder="Tọa độ GPS (Vd: 21.0285, 105.8542)"
              className="h-[36px] px-2.5 border border-border rounded text-[12.5px] bg-surface outline-none focus:border-accent font-mono"
            />
          </div>
          <input
            type="text"
            value={locAddr}
            onChange={e => setLocAddr(e.target.value)}
            placeholder="Địa chỉ chi tiết chi nhánh..."
            className="h-[36px] px-2.5 border border-border rounded text-[12.5px] bg-surface outline-none focus:border-accent"
          />
          <button
            onClick={addLocation}
            className="self-end px-4 py-1.5 bg-accent text-white font-semibold rounded text-[12px] hover:opacity-90 transition-opacity"
          >
            + Thêm vào danh sách
          </button>
        </div>
      </div>

      <div className="p-3.5 bg-accent-soft border border-[#BFDBFE] rounded-lg text-[12px] text-accent leading-relaxed">
        💡 <strong>Bulk Import (Nhập hàng loạt):</strong> Nếu doanh nghiệp có chuỗi lớn trên 20 địa điểm, vui lòng tải về file CSV mẫu để import nhanh trong 1 click.
      </div>
      <div className="flex gap-2.5 mt-3.5">
        <button className="px-3.5 py-1.5 border border-border bg-surface text-text-2 text-[12px] rounded hover:bg-bg transition-colors font-medium">
          📥 Tải file mẫu CSV
        </button>
        <button className="px-3.5 py-1.5 border border-border bg-surface text-text-2 text-[12px] rounded hover:bg-bg transition-colors font-medium">
          📤 Upload file CSV chi nhánh
        </button>
      </div>
    </>
  );
}

function StepAgents({ data, update }: any) {
  const [emailInput, setEmailInput] = useState("");

  const addAgent = () => {
    if (!emailInput.trim() || !emailInput.includes("@")) return;
    update({
      invitedAgents: [...data.invitedAgents, emailInput.trim()]
    });
    setEmailInput("");
  };

  const removeAgent = (email: string) => {
    update({
      invitedAgents: data.invitedAgents.filter((e: string) => e !== email)
    });
  };

  return (
    <>
      <StepHeader
        kicker="BƯỚC 7 / 8"
        title="Mời Agents vào doanh nghiệp"
        sub="Gửi email mời nhân viên tư vấn tham gia Workspace. Họ sẽ tự động thực hiện KYC cá nhân của Agent."
      />
      <div className="mb-4">
        <Field label="Email các nhân viên (mỗi dòng 1 email)">
          <textarea
            value={data.invitedAgents.join("\n")}
            onChange={e => update({ invitedAgents: e.target.value.split("\n") })}
            className="w-full box-border min-h-[110px] p-3 border border-border rounded-md text-[12.5px] font-mono text-text-main bg-surface outline-none focus:border-accent resize-y"
            placeholder="agent1@thienlong.vn&#10;agent2@thienlong.vn"
          />
        </Field>
      </div>

      <div className="flex gap-2.5 items-center mb-4.5">
        <input
          type="email"
          value={emailInput}
          onChange={e => setEmailInput(e.target.value)}
          placeholder="Thêm nhanh email..."
          className="flex-1 h-[36px] px-2.5 border border-border rounded text-[12.5px] bg-surface outline-none focus:border-accent font-mono"
        />
        <button
          onClick={addAgent}
          className="px-4 h-[36px] bg-accent text-white font-semibold rounded text-[12.5px] hover:opacity-90 shrink-0"
        >
          + Thêm
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Vai trò phân bổ khi Agent đồng ý tham gia">
          <select className="w-full box-border h-[38px] px-3 border border-border rounded-md text-[13px] text-text-main outline-none focus:border-accent bg-surface font-sans">
            <option>Agent (Chuyên viên tư vấn thông thường)</option>
            <option>Senior Agent (Quản trị viên nhóm chi nhánh)</option>
            <option>Manager (Quản trị toàn quyền mạng lưới)</option>
          </select>
        </Field>
        <Field label="Nội dung thư mời tự động gửi qua email">
          <textarea
            defaultValue="Chào bạn, Thiên Long Group mời bạn tham gia workspace quản trị trên Thodia. Vui lòng click liên kết để onboarding tài khoản Agent."
            className="w-full box-border h-[38px] px-3 border border-border rounded-md text-[12.5px] text-text-main outline-none focus:border-accent bg-surface font-sans resize-none"
          />
        </Field>
      </div>
    </>
  );
}

function StepPlan({ data, update }: any) {
  const [selectedPlan, setSelectedPlan] = useState(data.plan);

  const selectPlan = (planId: string) => {
    setSelectedPlan(planId);
    update({ plan: planId });
  };

  return (
    <>
      <StepHeader
        kicker="BƯỚC 8 / 8"
        title="Lựa chọn gói & Launch Workspace"
        sub="Dùng thử miễn phí 30 ngày cho mọi gói trả phí. Không cần nhập thông tin thanh toán trước."
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4.5 mb-5.5">
        {[
          {
            id: "starter",
            name: "Starter",
            price: "₫0",
            period: "",
            sub: "Miễn phí trọn đời",
            features: ["1 brand quản lý", "3 chi nhánh (locations)", "5 agents tư vấn", "Schema chuẩn SEO cơ bản"]
          },
          {
            id: "growth",
            name: "Growth",
            price: "₫990k",
            period: "/ tháng",
            sub: "Phổ biến nhất cho SME",
            popular: true,
            features: ["3 brand quản lý", "20 chi nhánh (locations)", "50 agents tư vấn", "AI fraud check reviews", "Bulk CSV import dữ liệu", "Quản trị đơn hàng & lead"]
          },
          {
            id: "enterprise",
            name: "Enterprise",
            price: "₫4.9M",
            period: "/ tháng",
            sub: "Dành cho tập đoàn lớn",
            features: ["Không giới hạn brands/locs/agents", "Tích hợp ERP / API", "Subdomain tùy chỉnh (brand.thodia.vn)", "CSM hỗ trợ riêng 24/7", "Cam kết SLA 99.9%"]
          }
        ].map(p => {
          const isSelected = selectedPlan === p.id;
          return (
            <label
              key={p.id}
              onClick={() => selectPlan(p.id)}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all flex flex-col justify-between relative
                ${isSelected ? "border-accent bg-accent-soft" : "border-border bg-surface hover:border-border-strong"}
              `}
            >
              {p.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-accent text-white font-mono text-[9px] font-bold tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                  ★ KHUYÊN DÙNG
                </div>
              )}
              <div>
                <input
                  type="radio"
                  checked={isSelected}
                  onChange={() => {}}
                  className="accent-accent w-4 h-4"
                />
                <div className="font-bold text-[17px] text-text-main mt-3">{p.name}</div>
                <div className="flex items-baseline gap-1 mt-2.5">
                  <span className="text-[26px] font-bold text-text-main tracking-tight">{p.price}</span>
                  {p.period && <span className="text-[11px] text-text-2">{p.period}</span>}
                </div>
                <div className="text-[11px] text-text-3 mt-1">{p.sub}</div>
              </div>
              <ul className="mt-4 pt-3 border-t border-border/60 list-none p-0 text-[11.5px] text-text-2 space-y-2">
                {p.features.map(f => (
                  <li key={f} className="flex gap-2 items-start">
                    <Check size={11} className="text-success shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </label>
          );
        })}
      </div>

      <label className="flex gap-3 p-3.5 bg-bg border border-border rounded-lg cursor-pointer items-start">
        <input type="checkbox" defaultChecked className="mt-0.5 accent-accent w-4 h-4 shrink-0" />
        <span className="text-[12px] text-text-2 leading-relaxed">
          Tôi cam kết toàn bộ thông tin kê khai là chính xác và đồng ý với{" "}
          <span className="text-accent hover:underline cursor-pointer font-medium">Điều khoản Merchant Thodia</span> và{" "}
          <span className="text-accent hover:underline cursor-pointer font-medium">Chính sách Bảo mật</span>.
        </span>
      </label>
    </>
  );
}
