"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PROJECTS, BRANDS, PLATFORM_BRANDS, AGENTS, PRODUCTS_EXT } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Star, Check } from "lucide-react";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default function ProjectDetailPage({ params }: Props) {
  const [tab, setTab] = useState("overview");
  const { id: projectId } = React.use(params);
  
  const project = PROJECTS.find(p => p.id === projectId) || PROJECTS[0];
  const brand = PLATFORM_BRANDS[project.brandId] || BRANDS[project.brandId];
  const projectAgents = AGENTS.slice(0, project.keyMerchants?.length ? 4 : 0);
  const projectProducts = PRODUCTS_EXT.slice(0, 4); 

  const fmtNum = (num: number) => num.toLocaleString("vi-VN");
  const fmtRating = (r: number) => r.toFixed(1);

  return (
    <div className="flex-1 overflow-y-auto bg-bg flex justify-center w-full">
      <div className="w-full max-w-[1130px] bg-bg min-h-full border-x border-border flex flex-col font-sans">
      {/* Breadcrumb */}
      <div className="px-7 py-3.5 border-b border-border bg-surface text-[12px] text-text-2 flex items-center shrink-0">
        <button onClick={() => window.history.back()} className="border-none bg-transparent text-text-2 cursor-pointer p-0 hover:text-text-main">
          Tra cứu
        </button>
        <span className="mx-2 text-text-3">/</span>
        <span>Dự án BĐS</span>
        {brand && (
          <>
            <span className="mx-2 text-text-3">/</span>
            <Link href={`/brand/${brand.id}`} className="hover:text-text-main transition-colors">{brand.name}</Link>
          </>
        )}
        <span className="mx-2 text-text-3">/</span>
        <span className="text-text-main font-semibold">{project.name}</span>
      </div>

      {/* Hero */}
      <div className="px-7 pt-6">
        <div className="bg-surface border border-border rounded-[10px] overflow-hidden">
          <div className="h-[200px] relative bg-gradient-to-r from-stone-400 to-stone-500">
            <div className="absolute top-3.5 left-3.5 flex gap-1.5">
              <Badge kind="kyc">Verified project</Badge>
              <Badge kind="license">{project.status}</Badge>
              {brand?.ownership === "platform" && <Badge kind="top">Platform brand · {brand.name}</Badge>}
            </div>
            <div className="absolute bottom-3.5 right-3.5 px-2.5 py-1 bg-black/55 text-white font-mono text-[11px] rounded-[4px]">
              {project.photos} ảnh · drone & 360°
            </div>
            <div className="absolute bottom-3.5 left-3.5 px-3 py-1.5 bg-white/95 rounded-[5px] flex items-center gap-2.5">
              <span className="font-mono text-[10px] text-text-3 font-semibold">TIẾN ĐỘ</span>
              <div className="w-[140px] h-1.5 bg-border rounded-[3px] overflow-hidden">
                <div className="h-full bg-success" style={{ width: `${project.progress}%` }} />
              </div>
              <span className="font-mono text-[12px] text-text-main font-bold">{project.progress}%</span>
            </div>
          </div>

          <div className="p-6 flex gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <h1 className="m-0 text-[28px] font-bold text-text-main tracking-[-0.6px]">{project.name}</h1>
                {project.verified && <span className="w-5 h-5 rounded-full bg-accent text-white flex items-center justify-center"><Check size={12}/></span>}
                <span className="font-mono text-[11px] text-text-3 ml-1">thodia.vn/dx/{project.id}</span>
              </div>
              <div className="text-[14px] text-text-2 mb-2.5">
                {project.type} · Chủ đầu tư {brand ? (
                  <Link href={`/brand/${brand.id}`} className="text-accent font-medium hover:underline decoration-transparent">
                    {project.developer}
                  </Link>
                ) : (
                  <span className="font-medium text-text-main">{project.developer}</span>
                )}
              </div>
              <div className="text-[13px] text-text-2 mb-1.5">📍 {project.address}</div>
              <div className="flex gap-3.5 text-[12px] text-text-2 mt-2">
                <span>Diện tích: <strong className="text-text-main">{project.landArea}</strong></span>
                <span>·</span>
                <span>Tổng số căn: <strong className="text-text-main font-mono">{fmtNum(project.totalUnits)}</strong></span>
                <span>·</span>
                <span>Đã bán: <strong className="text-success font-mono">{fmtNum(project.soldUnits)} ({Math.round(project.soldUnits / project.totalUnits * 100)}%)</strong></span>
                <span>·</span>
                <span>Bàn giao: <strong className="text-text-main">{project.handoverFrom} – {project.handoverTo}</strong></span>
              </div>
            </div>
            <div className="w-[220px] flex flex-col gap-2 shrink-0">
              <button className="w-full h-10 bg-accent text-white border-none rounded-md text-[13px] font-semibold cursor-pointer hover:opacity-90 transition-opacity">Đặt lịch tham quan</button>
              <button className="w-full h-10 bg-surface text-text-main border border-border-strong rounded-md text-[13px] font-medium cursor-pointer hover:bg-bg transition-colors">Nhận bảng giá</button>
              <button className="w-full h-8 bg-transparent text-text-2 border-none text-[12px] cursor-pointer hover:text-text-main hover:underline">So sánh với dự án khác</button>
            </div>
          </div>

          <div className="mx-6 mb-4 p-3.5 bg-accent-soft border border-blue-200 rounded-md flex gap-3">
            <span className="text-[18px]">💡</span>
            <div className="flex-1">
              <div className="text-[13px] font-semibold text-accent mb-1">Dự án cross-merchant</div>
              <div className="text-[12px] text-accent leading-[1.55]">
                {project.name} được phân phối bởi <strong>{project.agents} agents từ {project.keyMerchants?.length || 1} merchant khác nhau</strong>. Khách có thể chọn agent tin tưởng nhất — giá niêm yết là 1, không có chênh lệch giữa các kênh.
              </div>
            </div>
          </div>

          <div className="grid grid-cols-6 border-t border-border py-4 px-6 gap-0">
            <Kpi label="Đánh giá" value={fmtRating(project.rating)} sub={`${fmtNum(project.reviews)} reviews`} />
            <Kpi label="Khoảng giá" value={(project.priceRange.min < 1000 ? project.priceRange.min + "tr" : (project.priceRange.min/1000).toFixed(1) + "B") + "+"} sub={`đến ₫${(project.priceRange.max/1000).toFixed(1)} tỷ`} />
            <Kpi label="Agents phụ trách" value={String(project.agents)} sub={`từ ${project.keyMerchants?.length || 1} merchants`} />
            <Kpi label="Số loại sản phẩm" value={String(project.productTypes.length)} sub="phân khu" />
            <Kpi label="Tiến độ" value={project.progress + "%"} sub={project.status} highlight={project.progress >= 70} />
            <Kpi label="Schema" value="Place + RES" sub="Local SEO ready" last />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-7 pt-5">
        <div className="flex border-b border-border overflow-x-auto scrollbar-hide">
          {[
            ["overview", "Tổng quan"],
            ["units", `Sản phẩm · căn (${projectProducts.length})`],
            ["floorplans", "Mặt bằng & phân khu"],
            ["timeline", "Tiến độ xây dựng"],
            ["amenities", "Tiện ích nội khu"],
            ["agents", `Agents (${project.agents})`],
            ["financing", "Tài chính & ngân hàng"],
            ["schema", "Local SEO"],
          ].map(([k, lbl]) => (
            <button 
              key={k} 
              onClick={() => setTab(k)} 
              className={`px-4 py-2.5 border-none bg-transparent text-[13px] whitespace-nowrap cursor-pointer transition-colors border-b-2 -mb-px
                ${tab === k ? "font-semibold text-text-main border-text-main" : "font-medium text-text-2 border-transparent hover:text-text-main"}
              `}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="p-7">
        {tab === "overview" && <ProjectOverview project={project} />}
        {tab === "units" && <ProjectUnits project={project} products={projectProducts} />}
        {tab === "timeline" && <ProjectTimeline project={project} />}
        {tab === "amenities" && <ProjectAmenities project={project} />}
        {tab === "agents" && <ProjectAgents agents={projectAgents} project={project} />}
        {tab === "schema" && <ProjectSchema project={project} brand={brand} />}
      </div>
    </div>
  </div>
);
}

function ProjectOverview({ project }: any) {
  return (
    <div className="grid grid-cols-[1fr_320px] gap-5 items-start">
      <div className="flex flex-col gap-4">
        <Card title="Mô tả dự án">
          <p className="m-0 text-[14px] text-text-main leading-[1.7]">
            <strong>{project.name}</strong> là {project.type.toLowerCase()} quy mô {project.landArea}, tọa lạc tại {project.cityArea}.
            Dự án có <strong>{project.totalUnits.toLocaleString("vi-VN")} căn</strong> thuộc {project.productTypes.length} phân khu chính, dự kiến hoàn tất {project.handoverTo}.
          </p>
          <p className="m-0 mt-3 text-[14px] text-text-main leading-[1.7]">
            Chủ đầu tư <strong>{project.developer}</strong> được Thodia xác minh tư cách pháp lý và lịch sử dự án. Tất cả agent phụ trách dự án đều có KYC và license hành nghề.
          </p>
        </Card>

        <Card title="Phân khu dự án">
          <div className="flex flex-col gap-2">
            {project.productTypes.map((t: string, i: number) => {
              const minPrice = Math.round(project.priceRange.min * (1 + i * 0.2));
              const sold = Math.round((project.soldUnits / project.totalUnits) * 100 - i * 5);
              return (
                <div key={t} className="flex gap-3.5 items-center p-3 border border-border rounded-md">
                  <div className="w-12 h-12 rounded-md bg-stone-300 shrink-0" style={{ opacity: 0.7 - i * 0.1 }} />
                  <div className="flex-1">
                    <div className="text-[13px] font-semibold text-text-main">{t}</div>
                    <div className="flex gap-3.5 mt-1 text-[11px] text-text-2">
                      <span>Từ <span className="font-mono text-text-main font-semibold">{minPrice < 1000 ? minPrice + "tr" : (minPrice/1000).toFixed(1) + " tỷ"}</span></span>
                      <span>·</span>
                      <span>Đã bán <span className="font-mono text-success font-semibold">{Math.max(0, sold)}%</span></span>
                    </div>
                  </div>
                  <div className="w-[60px] h-1 bg-bg rounded-sm overflow-hidden">
                    <div className="h-full bg-success" style={{ width: `${Math.max(0, sold)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="sticky top-6 flex flex-col gap-3.5">
        <Card title="Tìm căn phù hợp">
          <div className="text-[12px] text-text-2 mb-2.5">Filter nhanh các căn còn lại</div>
          <div className="flex flex-col gap-2">
            <select className="h-[34px] px-2.5 border border-border rounded-md text-[12px] bg-surface outline-none focus:border-accent">
              <option>Tất cả phân khu</option>
              {project.productTypes.map((t: string) => <option key={t}>{t}</option>)}
            </select>
            <select className="h-[34px] px-2.5 border border-border rounded-md text-[12px] bg-surface outline-none focus:border-accent">
              <option>Ngân sách</option>
              <option>Dưới 3 tỷ</option>
              <option>3 – 5 tỷ</option>
            </select>
            <button className="h-9 bg-accent text-white border-none rounded-md text-[13px] font-semibold cursor-pointer hover:opacity-90">
              Xem 142 căn phù hợp →
            </button>
          </div>
        </Card>
        
        <Card title="Chủ đầu tư & uy tín">
          <div className="flex flex-col gap-2">
            {[["Năm hoạt động", "18 năm"], ["Dự án đã giao", "82"], ["Tỷ lệ đúng tiến độ", "94%"], ["Tài chính minh bạch", "S&P A-"]].map(([k, v]) => (
              <div key={k} className="flex justify-between text-[12px]">
                <span className="text-text-2">{k}</span>
                <span className="text-text-main font-semibold font-mono">{v}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function ProjectUnits({ project, products }: any) {
  return (
    <Card title={`${products.length}+ căn đang mở bán tại ${project.name}`}>
      <table className="w-full border-collapse mt-2">
        <thead>
          <tr className="border-b border-border bg-bg/50">
            {["CĂN", "PHÂN KHU", "DIỆN TÍCH", "HƯỚNG", "GIÁ", "AGENT", ""].map(h => (
              <th key={h} className="text-left py-2 px-2 font-mono text-[10px] font-semibold text-text-3 tracking-[0.6px]">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map((p: any, i: number) => {
            const agent = AGENTS.find(a => a.id === p.agentId);
            return (
              <tr key={p.id} className="border-b border-border hover:bg-bg cursor-pointer transition-colors">
                <td className="py-2.5 px-2 font-mono text-[12px] text-accent font-semibold">S{i + 2}-{String(i * 8 + 12).padStart(3, "0")}</td>
                <td className="py-2.5 px-2 text-[12px] text-text-2">{project.productTypes[i % project.productTypes.length]}</td>
                <td className="py-2.5 px-2 font-mono text-[12px] text-text-main">{p.area}</td>
                <td className="py-2.5 px-2 text-[12px] text-text-main">{["Đông Nam", "Tây Bắc", "Đông", "Nam"][i % 4]}</td>
                <td className="py-2.5 px-2 font-mono text-[13px] text-text-main font-bold">{p.price}</td>
                <td className="py-2.5 px-2">
                  {agent && (
                    <div className="flex gap-1.5 items-center">
                      <div className="w-5 h-5 rounded-full text-white flex items-center justify-center text-[9px] font-semibold" style={{ backgroundColor: agent.avatarColor }}>{agent.avatar}</div>
                      <span className="text-[11px] text-text-2">{agent.name.split(" ").slice(-1)[0]}</span>
                    </div>
                  )}
                </td>
                <td className="py-2.5 px-2 text-right">
                  <button className="px-2.5 py-1 border-none bg-accent text-white text-[11px] font-semibold rounded cursor-pointer hover:opacity-90">Liên hệ</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Card>
  );
}

function ProjectTimeline({ project }: any) {
  const milestones = [
    { date: "Q4 2023", title: "Khởi công", status: "done" },
    { date: "Q2 2024", title: "Đào móng & xây ngầm", status: "done" },
    { date: "Q4 2024", title: "Cất nóc Tower 1, 2", status: "done" },
    { date: "Q3 2024", title: "Bàn giao Phase 1 (S1.01–S1.05)", status: "done" },
    { date: "Q2 2026", title: "Cất nóc Tower 3, 4", status: "current" },
    { date: "Q4 2026", title: "Hoàn thiện nội thất & cảnh quan", status: "future" },
    { date: "Q2 2027", title: "Bàn giao Phase 2 (S2.01–S2.06)", status: "future" },
    { date: "Q4 2027", title: "Bàn giao toàn dự án", status: "future" },
  ];
  return (
    <Card title={`Roadmap dự án · ${project.progress}% hoàn thành`}>
      <div className="relative pl-6">
        <div className="absolute left-[7px] top-1.5 bottom-1.5 w-0.5 bg-border" />
        {milestones.map((m, i) => (
          <div key={i} className="relative mb-4 pl-5">
            <div className={`absolute -left-[23px] top-0.5 w-4 h-4 rounded-full flex items-center justify-center text-white
              ${m.status === "done" ? "bg-success" : m.status === "current" ? "bg-warning" : "bg-surface border-2 border-border box-border"}
            `}>
              {m.status === "done" && <Check size={10} />}
              {m.status === "current" && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
            </div>
            <div className="flex gap-3 items-baseline">
              <span className="font-mono text-[11px] text-text-3 font-semibold tracking-[0.5px] min-w-[70px]">{m.date}</span>
              <span className={`text-[13px] ${m.status === "current" ? "font-bold text-text-main" : "font-medium text-text-main"}`}>{m.title}</span>
              {m.status === "current" && <Badge kind="top">Đang thực hiện</Badge>}
              {m.status === "done" && <Badge kind="verified">Hoàn thành</Badge>}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ProjectAmenities({ project }: any) {
  const icons = ["🌳", "🏊", "🏫", "🏥", "🛒", "⛳", "🚌", "🎢"];
  return (
    <Card title={`${project.amenities.length} tiện ích nội khu`}>
      <div className="grid grid-cols-4 gap-2.5">
        {project.amenities.map((a: string, i: number) => (
          <div key={a} className="p-3.5 bg-bg border border-border rounded-md text-center hover:border-border-strong transition-colors">
            <div className="text-[26px] mb-1.5">{icons[i % icons.length]}</div>
            <div className="text-[12px] font-medium text-text-main leading-[1.4]">{a}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ProjectAgents({ agents, project }: any) {
  return (
    <Card title={`${project.agents} agents đang phụ trách dự án`}>
      <div className="grid grid-cols-2 gap-2.5 mt-4">
        {agents.map((a: any) => (
          <Link href={`/agent/${a.id}`} key={a.id} className="flex gap-3 p-3 border border-border rounded-md cursor-pointer hover:border-accent transition-colors decoration-transparent text-left">
            <div className="w-11 h-11 rounded-md text-white flex items-center justify-center font-semibold text-[15px] shrink-0" style={{ backgroundColor: a.avatarColor }}>{a.avatar}</div>
            <div className="flex-1 min-w-0">
              <div className="flex gap-1.5 items-center">
                <span className="font-semibold text-[13px] text-text-main truncate">{a.name}</span>
                {a.verified && <span className="w-3.5 h-3.5 rounded-full bg-accent text-white flex items-center justify-center shrink-0"><Check size={8}/></span>}
              </div>
              <div className="text-[11px] text-text-2 mt-0.5 truncate">{BRANDS[a.brand]?.name}</div>
              <div className="flex items-center gap-1.5 mt-1 text-[11px]">
                <Star size={10} className="text-warning fill-warning" />
                <span className="font-semibold text-text-main">{a.rating.toFixed(1)}</span>
                <span className="text-text-3">({a.reviewCount})</span>
              </div>
            </div>
            <button className="self-center px-2.5 py-1.5 border-none bg-accent text-white font-semibold text-[11px] rounded-[4px] cursor-pointer hover:opacity-90">Chat</button>
          </Link>
        ))}
      </div>
    </Card>
  );
}

function ProjectSchema({ project, brand }: any) {
  const rows = [
    ["@type", "Place + RealEstateListing"],
    ["@id", `https://thodia.vn/dx/${project.id}`],
    ["name", project.name],
    ["@subType", project.type],
    ["address.streetAddress", project.address.split(",")[0]],
    ["geo.latitude", project.coords.split(",")[0].trim()],
    ["geo.longitude", project.coords.split(",")[1].trim()],
    ["developer.name", project.developer],
    ["aggregateRating.ratingValue", project.rating.toFixed(1)],
  ];
  return (
    <Card title="Schema.org Place + RealEstateListing · markup tự sinh">
      <div className="border border-border rounded-md overflow-hidden">
        {rows.map(([k, v], i) => (
          <div key={k} className={`grid grid-cols-[240px_1fr] font-mono text-[11px] ${i === rows.length - 1 ? "" : "border-b border-border"} ${i % 2 ? "bg-bg" : "bg-surface"}`}>
            <div className="p-2 font-medium text-accent">{k}</div>
            <div className="p-2 text-text-main border-l border-border">{v}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function Kpi({ label, value, sub, highlight = false, last = false }: any) {
  return (
    <div className={`px-6 ${last ? "" : "border-r border-border"}`}>
      <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[0.6px] uppercase mb-1.5">{label}</div>
      <div className={`text-[20px] font-bold tracking-[-0.4px] ${highlight ? "text-accent" : "text-text-main"}`}>{value}</div>
      <div className="text-[12px] text-text-2 mt-1">{sub}</div>
    </div>
  );
}

function Card({ title, children }: any) {
  return (
    <div className="bg-surface border border-border rounded-lg p-4.5">
      <h3 className="m-0 mb-3 text-[14px] font-semibold text-text-main tracking-[-0.1px]">{title}</h3>
      {children}
    </div>
  );
}
