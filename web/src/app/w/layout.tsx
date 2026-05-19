import React from "react";
import { WorkspaceSidebar } from "@/components/layout/workspace-sidebar";

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-bg">
      <WorkspaceSidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar placeholder - typically rendered by child pages based on context */}
        {children}
      </div>
    </div>
  );
}
