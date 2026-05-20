"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

export default function AuthPage() {
  const [step, setStep] = useState<"email" | "verify" | "success">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  return (
    <div className="flex-1 flex bg-bg justify-center w-full min-h-0">
      <div className="w-full max-w-[1130px] bg-bg min-h-full border-x border-border flex overflow-hidden">
      {/* Left Brand Panel */}
      <div className="w-[440px] bg-[#1C1917] text-white py-11 px-10 flex flex-col shrink-0">
        <Link href="/" className="flex items-center gap-2.5 mb-9 hover:opacity-80 transition-opacity">
          <span className="w-[26px] h-[26px] rounded-md bg-white text-[#1C1917] inline-flex items-center justify-center font-mono font-bold text-[15px]">T</span>
          <span className="font-sans font-bold text-[18px] tracking-[-0.4px]">thodia</span>
        </Link>
        <h1 className="m-0 font-sans text-[28px] font-bold tracking-[-0.7px] leading-[1.2]">
          Đăng nhập trong 10 giây.
        </h1>
        <p className="mt-3.5 font-sans text-[14px] text-[#A8A29E] leading-[1.65]">
          Nhập email → nhận mã OTP. Click link trong email để đăng nhập ngay, hoặc copy mã 6 số.
        </p>
        
        <div className="mt-8 pt-6 border-t border-[#292524]">
          <div className="font-mono text-[10px] text-[#57534E] tracking-[1.2px] mb-3 uppercase">VÌ SAO KHÔNG PASSWORD</div>
          <div className="flex flex-col gap-3">
            {[
              ["🔐", "Không bao giờ bị leak password vì không có"],
              ["⚡", "Đăng nhập nhanh: 1 click từ inbox"],
              ["🛡", "Mỗi lần login = 1 OTP mới hết hạn 10 phút"],
            ].map(([icon, text]) => (
              <div key={text} className="flex gap-2.5 font-sans text-[12px] text-white">
                <span className="shrink-0">{icon}</span>
                <span className="leading-[1.5]">{text}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-auto pt-6 font-sans text-[11px] text-[#57534E]">
          © Thodia · Privacy · Terms
        </div>
      </div>

      {/* Right Auth Area */}
      <div className="flex-1 flex items-center justify-center p-10">
        <div className="w-[380px]">
          {step === "email" && <AuthEmail email={email} setEmail={setEmail} onContinue={() => setStep("verify")} />}
          {step === "verify" && <AuthVerify email={email} otp={otp} setOtp={setOtp} onBack={() => setStep("email")} onSuccess={() => setStep("success")} />}
          {step === "success" && <AuthSuccess />}
        </div>
      </div>
      </div>
    </div>
  );
}

function AuthEmail({ email, setEmail, onContinue }: { email: string, setEmail: (e: string) => void, onContinue: () => void }) {
  return (
    <>
      <h2 className="m-0 mb-1.5 font-sans text-[22px] font-bold text-text-main tracking-[-0.4px]">Email của bạn</h2>
      <p className="m-0 font-sans text-[13px] text-text-2 leading-[1.55] mb-5.5">
        Mới hay cũ đều dùng cùng 1 input. Nếu chưa có tài khoản, Thodia tự tạo cho bạn.
      </p>
      <input 
        value={email} 
        onChange={e => setEmail(e.target.value)} 
        placeholder="ban@cong-ty.vn" 
        className="w-full box-border h-[46px] px-3.5 border border-border rounded-md font-sans text-[15px] text-text-main outline-none mb-3.5 focus:border-accent" 
      />
      <button 
        onClick={onContinue} 
        disabled={!email.includes("@")}
        className="w-full h-[46px] bg-accent text-white border-none rounded-md font-sans text-[14px] font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
      >
        Gửi mã OTP →
      </button>
      
      <div className="flex items-center gap-2.5 my-5">
        <div className="flex-1 h-px bg-border" />
        <span className="font-sans text-[11px] text-text-3">HOẶC</span>
        <div className="flex-1 h-px bg-border" />
      </div>
      
      <div className="flex flex-col gap-2">
        {[["G", "Google"], ["A", "Apple"], ["Z", "Zalo"]].map(([icon, label]) => (
          <button key={label} className="w-full h-[42px] bg-surface text-text-main border border-border rounded-md font-sans text-[13px] font-medium cursor-pointer flex items-center justify-center gap-2.5 hover:bg-bg transition-colors">
            <span className="w-[22px] h-[22px] rounded-full bg-text-main text-white inline-flex items-center justify-center font-mono text-[11px] font-bold">
              {icon}
            </span>
            Tiếp tục với {label}
          </button>
        ))}
      </div>
      
      <p className="m-0 mt-5 font-sans text-[11px] text-text-3 text-center leading-[1.55]">
        Tiếp tục đồng nghĩa với việc đồng ý <span className="text-accent cursor-pointer hover:underline">Điều khoản</span> và <span className="text-accent cursor-pointer hover:underline">Quyền riêng tư</span>.
      </p>
    </>
  );
}

function AuthVerify({ email, otp, setOtp, onBack, onSuccess }: { email: string, otp: string[], setOtp: (o: string[]) => void, onBack: () => void, onSuccess: () => void }) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const handleInput = (index: number, value: string) => {
    let char = value;
    if (char.length > 1) char = char.slice(-1);
    char = char.replace(/[^0-9]/g, "");
    
    const newOtp = [...otp];
    newOtp[index] = char;
    setOtp(newOtp);
    
    if (char && index < 5) {
      refs.current[index + 1]?.focus();
    }
    
    if (newOtp.every(d => d) && index === 5) {
      setTimeout(onSuccess, 500);
    }
  };

  const isComplete = otp.every(d => d !== "");

  return (
    <>
      <button onClick={onBack} className="border-none bg-transparent text-text-2 font-sans text-[12px] cursor-pointer p-0 mb-4.5 hover:text-text-main">
        ← Đổi email
      </button>
      <h2 className="m-0 mb-1.5 font-sans text-[22px] font-bold text-text-main tracking-[-0.4px]">Kiểm tra hộp thư</h2>
      <p className="m-0 font-sans text-[13px] text-text-2 leading-[1.6] mb-2">
        Đã gửi mã 6 số tới <span className="text-text-main font-semibold">{email}</span>.
      </p>

      {/* Magic link callout */}
      <div className="p-3.5 bg-brand-purple-soft border border-[#BFDBFE] rounded-md mt-3.5 mb-4.5 flex gap-3">
        <span className="text-[22px] shrink-0">⚡</span>
        <div className="flex-1">
          <div className="font-sans text-[13px] font-semibold text-brand-purple mb-1">Click link trong email để đăng nhập ngay</div>
          <div className="font-sans text-[11px] text-brand-purple leading-[1.5]">
            Nếu tab này còn mở, link sẽ auto verify dùm. Nếu không, copy mã OTP 6 số trong email và paste vào ô bên dưới.
          </div>
        </div>
      </div>

      <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1px] mb-2 uppercase">HOẶC NHẬP OTP THỦ CÔNG</div>
      
      <div className="flex gap-2 justify-center mb-4">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={el => { refs.current[index] = el; }}
            value={digit}
            onChange={e => handleInput(index, e.target.value)}
            maxLength={1}
            className={`w-12 h-14 text-center border-[1.5px] rounded-md font-mono text-[22px] font-bold outline-none transition-colors ${
              digit ? "border-accent bg-accent-soft text-text-main" : "border-border bg-surface text-text-main focus:border-border-strong"
            }`}
          />
        ))}
      </div>
      
      <button 
        onClick={onSuccess} 
        disabled={!isComplete} 
        className={`w-full h-11 border-none rounded-md font-sans text-[14px] font-semibold transition-colors ${
          isComplete ? "bg-accent text-white cursor-pointer hover:opacity-90" : "bg-border text-white cursor-not-allowed"
        }`}
      >
        Xác minh →
      </button>

      <div className="mt-4.5 flex justify-between items-center font-sans text-[12px]">
        <span className="text-text-3">Chưa nhận được?</span>
        <button className="border-none bg-transparent text-accent font-sans text-[12px] font-semibold cursor-pointer p-0 hover:underline">
          Gửi lại (00:48)
        </button>
      </div>
    </>
  );
}

function AuthSuccess() {
  const [profileData, setProfileData] = useState({ name: "Phạm Quân", phone: "" });
  
  return (
    <>
      <div className="w-12 h-12 rounded-full bg-success text-white flex items-center justify-center mb-4.5">
        <Check size={24} />
      </div>
      <h2 className="m-0 mb-1.5 font-sans text-[22px] font-bold text-text-main tracking-[-0.4px]">Hoàn tất tài khoản</h2>
      <p className="m-0 font-sans text-[13px] text-text-2 leading-[1.55] mb-5.5">
        Chỉ 1 bước nữa. Phần còn lại bạn cập nhật sau trong Profile.
      </p>
      
      <div className="flex flex-col gap-2.5 mb-4.5">
        <div>
          <div className="font-sans text-[12px] font-semibold text-text-main mb-1.5">Tên hiển thị</div>
          <input 
            value={profileData.name} 
            onChange={e => setProfileData(p => ({ ...p, name: e.target.value }))} 
            className="w-full box-border h-10 px-3 border border-border rounded-md font-sans text-[14px] text-text-main outline-none focus:border-accent" 
          />
        </div>
        <div>
          <div className="font-sans text-[12px] font-semibold text-text-main mb-1.5">Số điện thoại</div>
          <input 
            value={profileData.phone} 
            placeholder="0903 xxx xxxx" 
            onChange={e => setProfileData(p => ({ ...p, phone: e.target.value }))} 
            className="w-full box-border h-10 px-3 border border-border rounded-md font-mono text-[14px] text-text-main outline-none focus:border-accent" 
          />
        </div>
      </div>
      
      <Link href="/" className="flex items-center justify-center w-full h-11 bg-accent text-white border-none rounded-md font-sans text-[14px] font-semibold cursor-pointer hover:opacity-90 transition-opacity decoration-transparent">
        Vào Thodia →
      </Link>
      <button className="w-full mt-2.5 h-9 bg-transparent text-text-2 border-none font-sans text-[12px] cursor-pointer hover:text-text-main hover:underline">
        Bỏ qua · cập nhật sau trong profile
      </button>
    </>
  );
}
