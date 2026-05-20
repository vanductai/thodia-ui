"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BLOG_POSTS, BLOG_CATEGORIES, fmtNum } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

export default function BlogListPage() {
  const [activeOwner, setActiveOwner] = useState("all");
  const [activeCat, setActiveCat] = useState("all");

  const owners = [
    { id: "all", label: "Tất cả nguồn", count: BLOG_POSTS.length, color: "#1C1917" },
    { id: "platform", label: "Thodia Editorial", count: BLOG_POSTS.filter(p => p.owner === "platform").length, color: "#1E40AF" },
    { id: "merchant", label: "Merchant blogs", count: BLOG_POSTS.filter(p => p.owner === "merchant").length, color: "#5B21B6" },
    { id: "agent", label: "Agent posts", count: BLOG_POSTS.filter(p => p.owner === "agent").length, color: "#15803D" },
  ];

  // Filtering
  const posts = BLOG_POSTS.filter(p => {
    if (activeOwner !== "all" && p.owner !== activeOwner) return false;
    if (activeCat !== "all" && p.category.toLowerCase() !== BLOG_CATEGORIES.find(c => c.id === activeCat)?.label.toLowerCase()) {
      // Allow partial match or exact match depending on category
      const catLabel = BLOG_CATEGORIES.find(c => c.id === activeCat)?.label || "";
      if (!p.category.toLowerCase().includes(catLabel.toLowerCase())) return false;
    }
    return true;
  });

  const featured = posts.find(p => p.featured) || posts[0];
  const grid = posts.filter(p => p.id !== (featured?.id || ""));

  return (
    <div className="flex-1 overflow-y-auto bg-bg flex justify-center w-full">
      <div className="w-full max-w-[1130px] bg-bg min-h-full border-x border-border flex flex-col font-sans">
      {/* Header */}
      <div className="px-7 py-6 bg-surface border-b border-border">
        <div className="font-mono text-[10px] text-text-3 font-semibold tracking-[1px] uppercase mb-1">
          THODIA · INSIGHTS & STORIES
        </div>
        <h1 className="m-0 text-[28px] font-bold text-text-main tracking-[-0.6px]">
          Blog & Tin tức
        </h1>
        <p className="m-0 mt-1.5 text-[14px] text-text-2 max-w-[760px] leading-[1.6]">
          Nội dung từ Thodia editorial, các thương hiệu (merchants) tự xuất bản và các agent chia sẻ kinh nghiệm thực tế.
        </p>

        <div className="flex gap-1.5 mt-5 flex-wrap">
          {owners.map(o => {
            const isActive = activeOwner === o.id;
            return (
              <button
                key={o.id}
                onClick={() => setActiveOwner(o.id)}
                className="px-3 py-1.5 rounded-full border text-[12px] font-semibold cursor-pointer transition-all flex items-center gap-1.5"
                style={{
                  borderColor: isActive ? o.color : "var(--border)",
                  backgroundColor: isActive ? o.color : "var(--surface)",
                  color: isActive ? "#ffffff" : "var(--text)",
                }}
              >
                {o.label}
                <span className="font-mono text-[10px] opacity-75">{o.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Grid */}
      <div className="px-7 py-6 grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-6">
        <div>
          {/* Featured Post */}
          {featured && (
            <Link
              href={`/blog/${featured.id}`}
              className="block bg-surface border border-border rounded-[10px] overflow-hidden cursor-pointer hover:border-border-strong hover:shadow-hover transition-all duration-150 decoration-transparent mb-5"
            >
              <div className="h-[280px] relative" style={{ background: featured.cover }}>
                <div className="absolute top-4 left-4 flex gap-1.5">
                  <Badge kind="top">★ NỔI BẬT</Badge>
                  <Badge kind={featured.owner === "platform" ? "kyc" : featured.owner === "merchant" ? "license" : "verified"}>
                    {featured.owner === "platform" ? "THODIA" : featured.owner === "merchant" ? "MERCHANT" : "AGENT"}
                  </Badge>
                </div>
              </div>
              <div className="p-5.5">
                <div className="font-mono text-[10px] text-accent font-bold tracking-[1px] mb-1.5 uppercase">
                  {featured.category}
                </div>
                <h2 className="m-0 text-[22px] font-bold text-text-main tracking-[-0.5px] leading-[1.3] mb-2.5">
                  {featured.title}
                </h2>
                <p className="m-0 text-[14px] text-text-2 leading-[1.65]">
                  {featured.excerpt}
                </p>
                <div className="flex items-center gap-2.5 mt-4 text-[11px] text-text-3 font-sans">
                  <span className="w-6 h-6 rounded-full bg-text-main text-surface flex items-center justify-center font-bold text-[10px]">
                    {featured.authorAvatar}
                  </span>
                  <span className="text-text-2 font-medium">{featured.author}</span>
                  <span>·</span>
                  <span>{featured.publishedAt}</span>
                  <span>·</span>
                  <span>{featured.readTime} phút đọc</span>
                  <span>·</span>
                  <span>{fmtNum(featured.views)} views</span>
                </div>
              </div>
            </Link>
          )}

          {/* Cards Grid */}
          {grid.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {grid.map(p => {
                const ownerLabel = p.owner === "platform" ? "THODIA" : p.owner === "merchant" ? "MERCHANT" : "AGENT";
                const ownerColor = p.owner === "platform" ? "var(--accent)" : p.owner === "merchant" ? "var(--brand-purple)" : "var(--success)";
                return (
                  <Link
                    href={`/blog/${p.id}`}
                    key={p.id}
                    className="bg-surface border border-border rounded-lg overflow-hidden cursor-pointer hover:border-border-strong hover:shadow-hover transition-all duration-150 decoration-transparent flex flex-col"
                  >
                    <div className="h-[140px] relative" style={{ background: p.cover }}>
                      <span
                        className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[3px] bg-white/95 font-mono text-[9px] font-bold tracking-[0.6px]"
                        style={{ color: ownerColor }}
                      >
                        {ownerLabel}
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <div className="font-mono text-[10px] text-accent font-bold tracking-[0.8px] mb-1 uppercase">
                        {p.category}
                      </div>
                      <h3 className="m-0 text-[15px] font-bold text-text-main leading-[1.35] mb-2 line-clamp-2">
                        {p.title}
                      </h3>
                      <p className="m-0 text-[12px] text-text-2 leading-[1.55] line-clamp-2 mb-3">
                        {p.excerpt}
                      </p>
                      <div className="flex items-center gap-2 mt-auto text-[11px] text-text-3">
                        <span className="w-5 h-5 rounded-full bg-text-2 text-surface flex items-center justify-center font-bold text-[9px]">
                          {p.authorAvatar}
                        </span>
                        <span className="text-text-2 font-medium">{p.author}</span>
                        <span>·</span>
                        <span>{p.readTime} phút</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            featured === undefined && (
              <div className="bg-surface border border-border rounded-lg p-10 text-center text-text-3 text-[14px]">
                Không có bài viết nào phù hợp.
              </div>
            )
          )}
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-4">
          {/* Categories Card */}
          <div className="bg-surface border border-border rounded-lg p-4">
            <h3 className="m-0 mb-3 text-[13px] font-bold text-text-main tracking-[-0.1px] uppercase">
              Chủ đề
            </h3>
            <div className="flex flex-col gap-1">
              <button
                onClick={() => setActiveCat("all")}
                className={`flex justify-between items-center px-2 py-1.5 rounded-md text-[12px] font-medium transition-colors text-left border-none cursor-pointer
                  ${activeCat === "all" ? "bg-accent-soft text-accent font-semibold" : "bg-transparent text-text-2 hover:bg-bg hover:text-text-main"}
                `}
              >
                <span>Tất cả chủ đề</span>
                <span className="font-mono text-[10px] text-text-3">{BLOG_POSTS.length}</span>
              </button>
              {BLOG_CATEGORIES.map(c => {
                const count = BLOG_POSTS.filter(p => p.category.toLowerCase().includes(c.label.toLowerCase())).length;
                return (
                  <button
                    key={c.id}
                    onClick={() => setActiveCat(c.id)}
                    className={`flex justify-between items-center px-2 py-1.5 rounded-md text-[12px] font-medium transition-colors text-left border-none cursor-pointer
                      ${activeCat === c.id ? "bg-accent-soft text-accent font-semibold" : "bg-transparent text-text-2 hover:bg-bg hover:text-text-main"}
                    `}
                  >
                    <span>{c.label}</span>
                    <span className="font-mono text-[10px] text-text-3">{count || c.count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subscribe Card */}
          <div className="bg-surface border border-border rounded-lg p-4">
            <h3 className="m-0 mb-2 text-[13px] font-bold text-text-main tracking-[-0.1px] uppercase">
              Đăng ký nhận tin
            </h3>
            <p className="m-0 mb-3.5 text-[12px] text-text-2 leading-[1.55]">
              Nhận bài viết phân tích thị trường mới nhất mỗi tuần · Không spam.
            </p>
            <input
              placeholder="Email của bạn..."
              className="w-full box-border h-8.5 px-3 border border-border rounded-md text-[12px] text-text-main outline-none focus:border-accent mb-2 bg-surface"
            />
            <button className="w-full h-8.5 border-none bg-accent text-white font-sans text-[12px] font-semibold rounded-md cursor-pointer hover:opacity-90 transition-opacity">
              Đăng ký
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);
}
