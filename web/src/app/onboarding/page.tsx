"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { BRANDS } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

const ONBOARDING_STEPS = [
  { id: "welcome", label: "Bắt đầu", short: "01" },
  { id: "identity", label: "Thông tin cá nhân", short: "02" },
  { id: "kyc", label: "Xác minh CCCD", short: "03" },
  { id: "license", label: "Giấy phép hành nghề", short: "04" },
  { id: "brand", label: "Liên kết thương hiệu", short: "05" },
  { id: "profile", label: "Hoàn thiện hồ sơ", short: "06" },
  { id: "review", label: "Xem lại & gửi", short: "07" },
];

function useOnboardingState() {
  const [data, setData] = useState({
    accountType: "agent-with-brand",
    name: "Phạm Quốc Toàn",
    dob: "12/08/1992",
    phone: "0903 xxx 4128",
    email: "toan.pham@gmail.com",
    cccd: "079092xxxxxx",
    cccdFront: true,
    cccdBack: true,
    selfie: false,
    licenseType: "bds",
    licenseNumber: "BĐS-2024-08412",
    licenseIssuer: "Bộ Xây dựng",
    licenseExpiry: "08/2027",
    licenseFile: false,
    brandRequest: "nhatot",
    specialty: ["Căn hộ cao cấp"],
    cities: ["TP. Hồ Chí Minh"],
    languages: ["Tiếng Việt"],
    bio: "",
  });
  
  const update = (patch: Partial<typeof data>) => setData(d => ({ ...d, ...patch }));
  return [data, update] as const;
}

export default function OnboardingPage() {
  const [stepIdx, setStepIdx] = useState(0);
  const [data, update] = useOnboardingState();
  const step = ONBOARDING_STEPS[stepIdx];
  const progress = ((stepIdx + 1) / ONBOARDING_STEPS.length) * 100;

  const goNext = () => setStepIdx(s => Math.min(s + 1, ONBOARDING_STEPS.length - 1));
  const goBack = () => setStepIdx(s => Math.max(s - 1, 0));

  return (
    <div className="flex-1 overflow-y-auto bg-bg flex justify-center w-full">
      <div className="w-full max-w-[1130px] bg-bg min-h-full border-x border-border flex flex-col font-sans">
      <div className="px-7 py-3.5 border-b border-border bg-surface flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-text-2 text-[12px] hover:text-text-main transition-colors">← Thoát</Link>
          <div className="w-px h-3.5 bg-border" />
          <div>
            <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1px]">SALES AGENT · SELF-ONBOARDING</div>
            <div className="text-[14px] font-semibold text-text-main mt-0.5">Đăng ký tài khoản Thodia</div>
          </div>
        </div>
        <div className="font-mono text-[11px] text-text-2">
          Bước {stepIdx + 1} / {ONBOARDING_STEPS.length} · ~ 8 phút
        </div>
      </div>

      <div className="px-7 py-6 grid grid-cols-[260px_1fr_320px] gap-5 items-start">
        {/* Left Sidebar: Stepper */}
        <div className="sticky top-4">
          <div className="mb-3.5">
            <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1px] mb-1.5 uppercase">TIẾN TRÌNH</div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1 bg-[#F5F5F4] rounded-full overflow-hidden">
                <div className="h-full bg-accent transition-all duration-300" style={{ width: `${progress}%` }} />
              </div>
              <span className="font-mono text-[10px] text-text-2 font-semibold">{Math.round(progress)}%</span>
            </div>
          </div>
          <div className="flex flex-col gap-px">
            {ONBOARDING_STEPS.map((s, i) => {
              const isPast = i < stepIdx;
              const isCurrent = i === stepIdx;
              const isFuture = i > stepIdx;
              
              return (
                <button 
                  key={s.id} 
                  onClick={() => !isFuture && setStepIdx(i)}
                  disabled={isFuture}
                  className={`flex gap-3 items-center px-3 py-2.5 rounded-md text-left transition-colors
                    ${isCurrent ? "bg-accent-soft" : "bg-transparent"}
                    ${isFuture ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:bg-bg"}
                  `}
                >
                  <span className={`w-6 h-6 rounded-full shrink-0 font-mono text-[10px] font-bold flex items-center justify-center
                    ${isPast ? "bg-success text-white" : isCurrent ? "bg-accent text-white" : "bg-surface border border-border text-text-3"}
                  `}>
                    {isPast ? <Check size={11} /> : s.short}
                  </span>
                  <span className={`text-[13px] ${isCurrent ? "font-semibold text-accent" : "font-medium text-text-main"}`}>
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-4.5 p-3 bg-bg border border-border rounded-md">
            <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1px] mb-1.5 uppercase">HỖ TRỢ</div>
            <div className="text-[12px] text-text-main leading-[1.55]">
              Bị kẹt? Liên hệ <span className="text-accent font-medium">support@thodia.vn</span> hoặc hotline <span className="font-mono">1900 8324</span>.
            </div>
          </div>
        </div>

        {/* Center: Main Form Area */}
        <div className="bg-surface border border-border rounded-[10px] p-7 min-h-[460px] flex flex-col">
          <div className="flex-1">
            {step.id === "welcome" && <StepWelcome data={data} update={update} />}
            {step.id === "identity" && <StepIdentity data={data} update={update} />}
            {step.id === "kyc" && <StepKYC data={data} update={update} />}
            {step.id === "license" && <StepLicense data={data} update={update} />}
            {step.id === "brand" && <StepBrand data={data} update={update} />}
            {step.id === "profile" && <StepProfile data={data} update={update} />}
            {step.id === "review" && <StepReview data={data} />}
          </div>

          <div className="mt-8 pt-4.5 border-t border-border flex justify-between items-center">
            <button 
              onClick={goBack} 
              disabled={stepIdx === 0} 
              className="px-3.5 py-2 border border-border bg-surface text-text-2 text-[13px] font-medium rounded-md hover:bg-bg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              ← Bước trước
            </button>
            <button className="px-3.5 py-2 bg-transparent text-text-2 text-[12px] hover:text-text-main hover:underline">
              Lưu nháp & thoát
            </button>
            <button 
              onClick={goNext} 
              className="px-5 py-2.5 bg-accent text-white text-[13px] font-semibold rounded-md hover:opacity-90 transition-opacity"
            >
              {stepIdx === ONBOARDING_STEPS.length - 1 ? "Gửi & chờ xác minh" : "Tiếp tục →"}
            </button>
          </div>
        </div>

        {/* Right Sidebar: Live Preview */}
        <div className="sticky top-4">
          <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1px] mb-1.5 uppercase">XEM TRƯỚC HỒ SƠ</div>
          <ProfilePreview data={data} />
        </div>
      </div>
    </div>
  </div>
);
}

// --- Common Components ---

function StepHeader({ kicker, title, sub }: { kicker: string, title: string, sub: string }) {
  return (
    <div className="mb-6">
      <div className="font-mono text-[10px] text-accent font-semibold tracking-[1px] mb-1.5 uppercase">{kicker}</div>
      <h2 className="m-0 mb-1.5 text-[22px] font-bold text-text-main tracking-[-0.4px]">{title}</h2>
      <p className="m-0 text-[13px] text-text-2 leading-[1.6]">{sub}</p>
    </div>
  );
}

function Field({ label, hint, children, required }: { label: string, hint?: string, children: React.ReactNode, required?: boolean }) {
  return (
    <div className="mb-4">
      <div className="text-[12px] font-semibold text-text-main mb-1">
        {label} {required && <span className="text-error">*</span>}
      </div>
      {children}
      {hint && <div className="mt-1 text-[11px] text-text-3">{hint}</div>}
    </div>
  );
}

function Input({ value, onChange, placeholder, mono }: { value: string, onChange: (e: any) => void, placeholder?: string, mono?: boolean }) {
  return (
    <input 
      value={value} 
      onChange={onChange} 
      placeholder={placeholder} 
      className={`w-full box-border h-[38px] px-3 border border-border rounded-md text-[13px] text-text-main outline-none focus:border-accent ${mono ? "font-mono" : "font-sans"}`} 
    />
  );
}

function UploadArea({ done, label, hint, kind = "doc" }: { done: boolean, label: string, hint: string, kind?: "doc" | "selfie" }) {
  return (
    <div className={`border-[1.5px] border-dashed rounded-md p-4 flex gap-3 items-center cursor-pointer hover:border-accent transition-colors
      ${done ? "border-success bg-success/10" : "border-border-strong bg-bg"}
    `}>
      <div className={`w-10 h-10 rounded-md flex items-center justify-center shrink-0
        ${done ? "bg-success text-white border-none" : "bg-surface border border-border text-text-3"}
      `}>
        {done ? <Check size={18} /> : <span className="text-[18px]">{kind === "selfie" ? "📷" : "📄"}</span>}
      </div>
      <div className="flex-1">
        <div className={`text-[13px] font-semibold ${done ? "text-success" : "text-text-main"}`}>
          {done ? `✓ Đã upload · scan_${label.toLowerCase().replace(/ /g, "_")}.jpg` : label}
        </div>
        <div className="text-[11px] text-text-3 mt-0.5">{hint}</div>
      </div>
      <button className="px-3 py-1.5 border border-border bg-surface text-text-2 text-[11px] font-medium rounded hover:bg-bg transition-colors">
        {done ? "Đổi" : "Chọn file"}
      </button>
    </div>
  );
}

// --- Steps ---

function StepWelcome({ data, update }: any) {
  return (
    <>
      <StepHeader kicker="BƯỚC 1 / 7" title="Chào mừng đến với Thodia" sub="Trở thành sales agent trên hệ thống danh bạ uy tín nhất. Quy trình mất khoảng 8 phút và đảm bảo 100% tuân thủ Local SEO chuẩn Google." />
      
      <div className="text-[13px] font-semibold text-text-main mb-2.5">Bạn là loại agent nào?</div>
      <div className="flex flex-col gap-2.5">
        {[
          ["agent-with-brand", "Agent thuộc thương hiệu", "Tôi đang/sắp làm việc cho một merchant/brand cụ thể (BĐS, bảo hiểm, F&B...). Profile của tôi sẽ link với brand & location của họ.", "🏢"],
          ["freelance", "Freelance / Brand Ambassador", "Tôi làm việc độc lập, không cố định brand. Profile của tôi tự do — sẽ hiển thị 'Freelance' và có thể nhận job từ nhiều brand.", "✦"],
        ].map(([k, t, d, icon]) => {
          const isSelected = data.accountType === k;
          return (
            <label key={k} className={`flex gap-3.5 p-4 border-[1.5px] rounded-lg cursor-pointer transition-colors
              ${isSelected ? "border-accent bg-accent-soft" : "border-border bg-surface hover:border-border-strong"}
            `}>
              <input type="radio" checked={isSelected} onChange={() => update({ accountType: k })} className="mt-0.5 accent-accent" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[18px]">{icon}</span>
                  <span className="text-[14px] font-semibold text-text-main">{t}</span>
                </div>
                <div className="text-[12px] text-text-2 leading-[1.6]">{d}</div>
              </div>
            </label>
          );
        })}
      </div>
      
      <div className="mt-5.5 p-3.5 bg-bg border border-border rounded-md">
        <div className="text-[12px] font-semibold text-text-main mb-2">Bạn sẽ cần chuẩn bị:</div>
        <div className="grid grid-cols-2 gap-2 text-[12px]">
          {[
            ["📇 CCCD/CMND còn hiệu lực", "Mặt trước + mặt sau + selfie"],
            ["📜 Giấy phép hành nghề", "Nếu ngành cần (BĐS, BH, TC...)"],
            ["📱 Số điện thoại + email", "Để xác minh OTP"],
            ["📷 Ảnh đại diện", "≥ 400×400, nền sáng"],
          ].map(([k, v]) => (
            <div key={k}>
              <span className="font-medium text-text-main">{k}</span>
              <span className="text-text-3"> — {v}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function StepIdentity({ data, update }: any) {
  return (
    <>
      <StepHeader kicker="BƯỚC 2 / 7" title="Thông tin cá nhân" sub="Theo schema Person — sẽ hiển thị trên profile public của bạn. Số điện thoại và email cần xác minh OTP." />
      <div className="grid grid-cols-2 gap-3.5">
        <Field label="Họ và tên" required hint="Khớp với CCCD"><Input value={data.name} onChange={e => update({ name: e.target.value })} placeholder="Nguyễn Văn A" /></Field>
        <Field label="Ngày sinh" required><Input value={data.dob} onChange={e => update({ dob: e.target.value })} mono /></Field>
        <Field label="Số điện thoại" required hint="Sẽ gửi OTP xác minh"><Input value={data.phone} onChange={e => update({ phone: e.target.value })} mono /></Field>
        <Field label="Email" required hint="Đã xác minh ✓"><Input value={data.email} onChange={e => update({ email: e.target.value })} /></Field>
      </div>
      <Field label="Ảnh đại diện" required hint="JPG/PNG · tối thiểu 400×400 · nền sáng">
        <div className="flex gap-3.5 items-center">
          <div className="w-20 h-20 rounded-xl bg-[#1e5a8a] text-white flex items-center justify-center font-bold text-[28px]">
            {data.name.split(" ").map((w: string) => w[0]).slice(-2).join("")}
          </div>
          <button className="px-3.5 py-2 border border-border bg-surface text-[12px] text-text-main rounded-md hover:bg-bg transition-colors">
            Upload ảnh đại diện
          </button>
          <span className="text-[11px] text-text-3">Đang dùng initial · Hệ thống auto-generate</span>
        </div>
      </Field>
    </>
  );
}

function StepKYC({ data, update }: any) {
  return (
    <>
      <StepHeader kicker="BƯỚC 3 / 7" title="Xác minh CCCD (KYC)" sub="Bắt buộc theo quy định pháp luật Việt Nam. Dữ liệu được mã hóa và không hiển thị công khai. Quá trình xác minh: ~2 giờ làm việc." />
      <Field label="Số CCCD/CMND" required hint="12 số · sẽ check qua VNeID"><Input value={data.cccd} onChange={e => update({ cccd: e.target.value })} mono /></Field>
      <Field label="CCCD mặt trước" required hint="Ảnh rõ nét, không che chữ"><UploadArea done={data.cccdFront} label="Tải lên mặt trước" hint="JPG/PNG · ≤ 5MB" /></Field>
      <Field label="CCCD mặt sau" required><UploadArea done={data.cccdBack} label="Tải lên mặt sau" hint="JPG/PNG · ≤ 5MB" /></Field>
      <Field label="Selfie xác minh khuôn mặt" required hint="Soi sáng, không đeo kính/khẩu trang">
        <UploadArea done={data.selfie} label="Chụp selfie real-time hoặc tải lên" hint="Bấm 'Bắt đầu' để mở camera" kind="selfie" />
      </Field>
      
      <div className="mt-3.5 p-3 bg-brand-purple-soft border border-[#BFDBFE] rounded-md text-[12px] text-brand-purple leading-[1.6]">
        🔒 <strong>Bảo mật:</strong> CCCD chỉ dùng để xác minh danh tính. Số CCCD KHÔNG hiển thị trên profile public. Bạn chỉ thấy badge "KYC verified" như những agent đã làm xong.
      </div>
    </>
  );
}

function StepLicense({ data, update }: any) {
  return (
    <>
      <StepHeader kicker="BƯỚC 4 / 7" title="Giấy phép hành nghề" sub="Một số ngành tại VN bắt buộc phải có chứng chỉ (BĐS · Bảo hiểm · Tài chính · Dược...). Thodia sẽ cross-check với cơ quan cấp." />
      
      <Field label="Loại giấy phép" required>
        <div className="grid grid-cols-2 gap-2">
          {[
            ["bds", "Môi giới BĐS · Bộ Xây dựng"],
            ["bh", "Đại lý Bảo hiểm · Bộ Tài chính"],
            ["tc", "Tư vấn Đầu tư · UBCKNN"],
            ["fb", "ATVSTP / F&B · Bộ Y tế"],
            ["none", "Không yêu cầu cho ngành tôi"],
          ].map(([k, l]) => {
            const isSelected = data.licenseType === k;
            return (
              <label key={k} className={`flex gap-2 items-center px-2.5 py-2 border rounded-md cursor-pointer transition-colors
                ${isSelected ? "border-accent bg-accent-soft" : "border-border bg-transparent hover:border-border-strong"}
              `}>
                <input type="radio" checked={isSelected} onChange={() => update({ licenseType: k })} className="accent-accent" />
                <span className="text-[12px] text-text-main">{l}</span>
              </label>
            );
          })}
        </div>
      </Field>
      
      {data.licenseType !== "none" && (
        <>
          <div className="grid grid-cols-2 gap-3.5">
            <Field label="Số giấy phép" required><Input value={data.licenseNumber} onChange={e => update({ licenseNumber: e.target.value })} mono /></Field>
            <Field label="Cơ quan cấp" required><Input value={data.licenseIssuer} onChange={e => update({ licenseIssuer: e.target.value })} /></Field>
            <Field label="Ngày cấp / Còn hiệu lực" required><Input value={data.licenseExpiry} onChange={e => update({ licenseExpiry: e.target.value })} mono /></Field>
            <Field label="Đã xác minh API" hint="Tự động">
              <div className="flex items-center gap-2 px-3 py-[9px] bg-success/10 border border-[#BBF7D0] rounded-md">
                <span className="text-success"><Check size={14} /></span>
                <span className="text-[12px] text-success font-medium">Tìm thấy trong CSDL Bộ Xây dựng</span>
              </div>
            </Field>
          </div>
          <Field label="Ảnh scan giấy phép" required hint="Tăng độ tin cậy + badge LICENSE">
            <UploadArea done={data.licenseFile} label="Tải lên ảnh chứng chỉ" hint="PDF/JPG · ≤ 10MB" />
          </Field>
        </>
      )}
    </>
  );
}

function StepBrand({ data, update }: any) {
  if (data.accountType === "freelance") {
    return (
      <>
        <StepHeader kicker="BƯỚC 5 / 7" title="Bạn đang ở chế độ Freelance" sub="Bạn đã chọn Freelance ở bước đầu — profile sẽ hiển thị badge 'Freelance' thay vì brand. Có thể đổi sang Agent-thuộc-brand sau khi đã onboard." />
        <div className="p-4.5 bg-[#FEF3C7] border border-[#FDE68A] rounded-lg text-[13px] text-[#92400E] leading-[1.65]">
          ✦ Freelance agents thường được khách hàng tin tưởng nhất khi: (1) có ≥ 30 review tích cực, (2) hoạt động trong 1 ngành cụ thể, (3) thường xuyên đăng posts.
        </div>
        <div className="mt-4.5">
          <div className="text-[13px] font-semibold text-text-main mb-2.5">Bạn có muốn nhận job từ các brand đang tìm freelance không?</div>
          {["Có, mở chế độ Marketplace job", "Không, tôi tự tìm khách"].map((l, i) => (
            <label key={l} className="flex items-center gap-2 px-3 py-2.5 border border-border rounded-md mb-1.5 cursor-pointer hover:bg-bg">
              <input type="radio" name="market" defaultChecked={i === 0} className="accent-accent" />
              <span className="text-[13px] text-text-main">{l}</span>
            </label>
          ))}
        </div>
      </>
    );
  }
  return (
    <>
      <StepHeader kicker="BƯỚC 5 / 7" title="Liên kết với thương hiệu" sub="Gửi yêu cầu link profile với một merchant trên Thodia. Merchant sẽ approve trong vòng 24 giờ. Trước khi approve, bạn vẫn xuất hiện nhưng chưa có badge brand." />
      <Field label="Chọn brand bạn đang làm việc" required hint="Brand sẽ nhận thông báo và confirm">
        <div className="flex flex-col gap-2">
          {Object.values(BRANDS).map(b => {
            const isSelected = data.brandRequest === b.id;
            return (
              <label key={b.id} className={`flex gap-3 p-3 border rounded-md cursor-pointer transition-colors
                ${isSelected ? "bg-bg border-accent" : "bg-surface border-border hover:border-border-strong"}
              `} style={isSelected ? { borderColor: b.color } : {}}>
                <input type="radio" checked={isSelected} onChange={() => update({ brandRequest: b.id })} className="mt-2.5" style={{ accentColor: b.color }} />
                <div className="w-10 h-10 rounded-md shrink-0" style={{ backgroundColor: b.cover }} />
                <div className="flex-1">
                  <div className="text-[13px] font-semibold text-text-main">{b.name}</div>
                  <div className="text-[11px] text-text-2">{b.industry} · {b.agents} agents · {b.locations} chi nhánh</div>
                </div>
                {isSelected && <div className="flex items-center"><Badge kind="kyc">Sẽ gửi yêu cầu</Badge></div>}
              </label>
            );
          })}
          <label className="flex gap-3 p-3 border border-dashed border-border-strong rounded-md cursor-pointer hover:bg-bg transition-colors">
            <input type="radio" name="brand" className="accent-accent" />
            <span className="text-[13px] text-text-2 italic">Brand của tôi chưa có trên Thodia · Mời họ đăng ký</span>
          </label>
        </div>
      </Field>
      <Field label="Chi nhánh thường trực (optional)" hint="Bạn có thể bỏ qua, brand sẽ phân bổ sau">
        <select className="w-full box-border h-[38px] px-3 border border-border rounded-md text-[13px] font-sans bg-surface outline-none focus:border-accent">
          <option>Nhà Tốt Q.1 · 142 Lê Lợi</option>
          <option>Nhà Tốt Q.7 · Phú Mỹ Hưng</option>
          <option>Chưa cố định</option>
        </select>
      </Field>
    </>
  );
}

function StepProfile({ data, update }: any) {
  const specs = ["Căn hộ cao cấp", "Nhà phố", "Đất nền", "Cho thuê", "Đầu tư", "Bảo hiểm nhân thọ", "Sức khỏe", "Quỹ mở", "F&B"];
  const langs = ["Tiếng Việt", "English", "中文", "한국어", "日本語"];
  const toggle = (key: string, val: string) => update({ [key]: data[key].includes(val) ? data[key].filter((x: string) => x !== val) : [...data[key], val] });
  
  return (
    <>
      <StepHeader kicker="BƯỚC 6 / 7" title="Hoàn thiện hồ sơ public" sub="Đây là phần khách hàng nhìn thấy. Viết ngắn gọn, chuyên nghiệp, ngôn ngữ tự nhiên. Có thể chỉnh sửa sau." />
      <Field label="Tagline (1 câu)" hint="Vd: Tìm nhà cho gia đình bạn — không chỉ là giao dịch.">
        <Input value="" onChange={() => {}} placeholder="Viết slogan riêng của bạn" />
      </Field>
      <Field label="Tiểu sử (Bio)" hint="2-3 câu mô tả kinh nghiệm và cách bạn làm việc">
        <textarea defaultValue="8 năm trong ngành BĐS, chuyên căn hộ cao cấp khu trung tâm. Tốt nghiệp ĐH Kinh tế TP.HCM, certified bởi NAR Hoa Kỳ." className="w-full box-border min-h-[90px] p-3 border border-border rounded-md text-[13px] font-sans text-text-main outline-none resize-y focus:border-accent" />
      </Field>
      
      <Field label="Chuyên môn (chọn 1-5)" hint="Hiển thị dạng pills trên profile">
        <div className="flex gap-1.5 flex-wrap">
          {specs.map(s => {
            const isSelected = data.specialty.includes(s);
            return (
              <button 
                key={s} 
                onClick={() => toggle("specialty", s)} 
                className={`px-3 py-1.5 rounded-full border text-[12px] font-medium transition-colors
                  ${isSelected ? "border-accent bg-accent text-white" : "border-border bg-surface text-text-2 hover:bg-bg"}
                `}
              >
                {s}
              </button>
            );
          })}
        </div>
      </Field>
      
      <Field label="Ngôn ngữ phục vụ" hint="Schema.org knowsLanguage[]">
        <div className="flex gap-1.5 flex-wrap">
          {langs.map(l => {
            const isSelected = data.languages.includes(l);
            return (
              <button 
                key={l} 
                onClick={() => toggle("languages", l)} 
                className={`px-3 py-1.5 rounded-full border text-[12px] font-medium transition-colors
                  ${isSelected ? "border-accent bg-accent text-white" : "border-border bg-surface text-text-2 hover:bg-bg"}
                `}
              >
                {l}
              </button>
            );
          })}
        </div>
      </Field>
    </>
  );
}

function StepReview({ data }: any) {
  return (
    <>
      <StepHeader kicker="BƯỚC 7 / 7" title="Xem lại trước khi gửi" sub="Kiểm tra tất cả thông tin. Khi gửi, hồ sơ vào hàng đợi xác minh (~2 giờ). Bạn sẽ nhận email khi hoàn tất." />
      
      <div className="flex flex-col gap-3">
        {[
          ["Loại tài khoản", data.accountType === "freelance" ? "Freelance" : "Agent thuộc brand", "verified"],
          ["Họ tên", data.name, null],
          ["Điện thoại", data.phone + " · Đã OTP ✓", "verified"],
          ["Email", data.email + " · Đã verify ✓", "verified"],
          ["CCCD", data.cccd + " · 3/3 ảnh upload", "verified"],
          ["Giấy phép", data.licenseType !== "none" ? `${data.licenseNumber} · ${data.licenseIssuer}` : "Không yêu cầu", "kyc"],
          ["Brand mong muốn", data.accountType === "freelance" ? "— (Freelance)" : BRANDS[data.brandRequest]?.name, null],
          ["Chuyên môn", data.specialty.join(", "), null],
          ["Ngôn ngữ", data.languages.join(", "), null],
        ].map(([k, v, badge]) => (
          <div key={k} className="grid grid-cols-[200px_1fr_100px] items-center p-2.5 bg-bg border border-border rounded-md">
            <span className="font-mono text-[11px] text-text-3 font-medium tracking-[0.4px] uppercase">{k}</span>
            <span className="text-[13px] text-text-main">{v}</span>
            <div className="text-right">
              {badge && <Badge kind={badge as any}>OK</Badge>}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-5.5">
        <label className="flex gap-2.5 items-start cursor-pointer mb-2">
          <input type="checkbox" defaultChecked className="mt-0.5 accent-accent" />
          <span className="text-[12px] text-text-2 leading-[1.55]">Tôi cam đoan thông tin trên là chính xác và đồng ý với <span className="text-accent cursor-pointer hover:underline">Điều khoản dịch vụ Thodia</span> và <span className="text-accent cursor-pointer hover:underline">Chính sách bảo mật dữ liệu</span>.</span>
        </label>
        <label className="flex gap-2.5 items-start cursor-pointer">
          <input type="checkbox" defaultChecked className="mt-0.5 accent-accent" />
          <span className="text-[12px] text-text-2 leading-[1.55]">Đồng ý hiển thị thông tin theo chuẩn <strong>Schema.org Person</strong> để Google index — bắt buộc để xuất hiện trên Local Search.</span>
        </label>
      </div>
    </>
  );
}

function ProfilePreview({ data }: any) {
  const brand = data.accountType === "freelance" ? null : BRANDS[data.brandRequest];
  const initials = data.name.split(" ").map((w: string) => w[0]).slice(-2).join("");
  
  return (
    <div className="bg-surface border border-border rounded-lg p-4">
      <div className="flex gap-3 mb-3">
        <div className="w-14 h-14 rounded-md text-white flex items-center justify-center font-semibold text-[20px] shrink-0" style={{ backgroundColor: brand?.color || "#57534E" }}>
          {initials}
        </div>
        <div className="flex-1">
          <div className="font-bold text-[14px] text-text-main">{data.name}</div>
          <div className="text-[11px] text-text-2 mt-0.5">
            {brand ? `Tại ${brand.name}` : data.accountType === "freelance" ? "Freelance" : "—"}
          </div>
        </div>
      </div>
      
      <div className="flex gap-1 flex-wrap mb-2.5">
        <Badge kind={data.cccdFront && data.cccdBack ? "kyc" : "neutral"}>{data.cccdFront ? "KYC ✓" : "KYC chờ"}</Badge>
        {data.licenseType !== "none" && (
          <Badge kind={data.licenseFile ? "license" : "neutral"}>{data.licenseFile ? "LICENSE" : "License chờ"}</Badge>
        )}
        {data.accountType === "freelance" && <Badge kind="top">FREELANCE</Badge>}
      </div>
      
      <div className="text-[11px] text-text-2 mb-2.5">
        Chuyên môn: {data.specialty.length ? data.specialty.join(", ") : <span className="text-text-3 italic">chưa điền</span>}
      </div>
      
      <div className="text-[11px] text-text-2 mb-2.5">
        Ngôn ngữ: {data.languages.join(", ")}
      </div>
      
      <div className="p-2.5 bg-bg rounded-md font-mono text-[10px] text-text-3 leading-[1.55]">
        @id: thodia.vn/a/{data.name.toLowerCase().split(" ").pop()}
        <br/>@type: Person
        <br/>jobTitle: {data.specialty[0] || "—"}
      </div>
    </div>
  );
}
