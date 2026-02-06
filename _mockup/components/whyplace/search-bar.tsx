"use client"

import { Search, Menu } from "lucide-react"

export function SearchBar() {
  return (
    <div className="fixed left-0 right-0 top-0 z-50 bg-gradient-to-b from-card via-card to-card/95 px-4 py-3 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="flex flex-1 items-center gap-3 rounded-2xl bg-muted/80 px-4 py-3 shadow-sm ring-1 ring-border/30 transition-all focus-within:ring-2 focus-within:ring-primary/50">
          <Search className="h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="장소, 음식, 지역 검색"
            className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            readOnly
          />
        </div>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-muted/80 shadow-sm ring-1 ring-border/30 transition-colors hover:bg-muted"
        >
          <Menu className="h-5 w-5 text-foreground" />
        </button>
      </div>
    </div>
  )
}
