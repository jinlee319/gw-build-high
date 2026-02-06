"use client"

import { Home, User } from "lucide-react"

interface BottomNavProps {
  activeTab: "home" | "mypage"
  onTabChange: (tab: "home" | "mypage") => void
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card">
      <div className="flex h-16 items-center justify-around">
        <button
          type="button"
          onClick={() => onTabChange("home")}
          className={`flex flex-1 flex-col items-center gap-1 py-2 transition-colors ${
            activeTab === "home" ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <Home className="h-6 w-6" />
          <span className="text-xs font-medium">홈</span>
        </button>
        <button
          type="button"
          onClick={() => onTabChange("mypage")}
          className={`flex flex-1 flex-col items-center gap-1 py-2 transition-colors ${
            activeTab === "mypage" ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <User className="h-6 w-6" />
          <span className="text-xs font-medium">마이페이지</span>
        </button>
      </div>
    </nav>
  )
}
