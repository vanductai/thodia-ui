"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { WORKSPACES } from "./mock-data";

type WorkspaceType = "personal" | "merchant" | "platform";

interface Workspace {
  id: string;
  type: string;
  name: string;
  icon: string;
  color: string;
  ownerId: string;
  members: number;
  role: string;
  description: string;
  merchantId?: string;
}

interface WorkspaceContextType {
  activeWsId: string;
  setActiveWsId: (id: string) => void;
  workspace: Workspace;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [activeWsId, setActiveWsId] = useState<string>("ws-nhatot");
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  // Read initial value from localStorage if available on client
  useEffect(() => {
    const saved = localStorage.getItem("thodia_active_ws_id");
    if (saved && WORKSPACES.some(w => w.id === saved)) {
      setActiveWsId(saved);
    }
  }, []);

  const handleSetActiveWsId = (id: string) => {
    setActiveWsId(id);
    localStorage.setItem("thodia_active_ws_id", id);
  };

  const workspace = WORKSPACES.find(w => w.id === activeWsId) || WORKSPACES[1];

  return (
    <WorkspaceContext.Provider
      value={{
        activeWsId,
        setActiveWsId: handleSetActiveWsId,
        workspace,
        sidebarOpen,
        setSidebarOpen,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (context === undefined) {
    throw new Error("useWorkspace must be used within a WorkspaceProvider");
  }
  return context;
}
