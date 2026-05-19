import React from "react";
import Link from "next/link";
import { type Agent, BRANDS } from "@/lib/mock-data";
import { Badge } from "./badge";
import { VerifiedDot } from "./verified-dot";
import { StarRating } from "./star-rating";

interface AgentCardProps {
  agent: Agent;
}

export function AgentCard({ agent }: AgentCardProps) {
  const brand = agent.brand ? BRANDS[agent.brand] : null;

  return (
    <Link
      href={`/agent/${agent.id}`}
      className="flex gap-4 p-3.5 mb-2 bg-surface border border-border rounded-lg hover:border-border-strong hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all"
    >
      <div
        className="w-[52px] h-[52px] rounded-lg text-surface flex items-center justify-center font-sans font-semibold text-lg shrink-0"
        style={{ backgroundColor: agent.avatarColor }}
      >
        {agent.avatar}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-0.5">
          <span className="font-sans font-semibold text-[14px] text-text-main truncate">
            {agent.name}
          </span>
          {agent.verified && <VerifiedDot />}
          <span className="font-mono text-[10px] text-text-3 ml-1">
            · ID {agent.id.toUpperCase()}
          </span>
        </div>

        <div className="font-sans text-[13px] text-text-2 mb-1.5 truncate">
          {agent.title}{" "}
          {brand && (
            <>
              · <span className="text-accent font-medium">{brand.name}</span>
            </>
          )}{" "}
          {agent.freelance && <span className="text-warning">· Freelance</span>}
        </div>

        <div className="flex gap-1.5 flex-wrap mb-2">
          {agent.specialty.slice(0, 3).map((s) => (
            <span
              key={s}
              className="font-sans text-[11px] text-text-2 bg-[#FAFAF9] border border-border px-[7px] py-[2px] rounded-[3px]"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="flex gap-4 font-sans text-[12px] text-text-2 truncate">
          <span>📍 {agent.location.split("·")[0].trim()}</span>
          <span>🕒 {agent.responseTime}</span>
          <span>💼 {agent.yearsExp} năm</span>
        </div>
      </div>

      <div className="w-[144px] text-right shrink-0">
        <div className="flex justify-end mb-1">
          <StarRating rating={agent.rating} />
        </div>
        <div className="font-mono text-[11px] text-text-3 mb-2">
          {agent.reviewCount} đánh giá
        </div>
        <div className="flex gap-1 justify-end flex-wrap">
          {agent.badges.includes("kyc") && <Badge kind="kyc" />}
          {agent.badges.includes("license") && <Badge kind="license" />}
          {agent.badges.includes("topagent2024") && <Badge kind="topagent2024" />}
          {agent.badges.includes("mdrt") && <Badge kind="mdrt" />}
        </div>
      </div>
    </Link>
  );
}
