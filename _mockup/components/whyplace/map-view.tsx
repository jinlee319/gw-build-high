"use client"

import type { Place } from "@/app/page"
import { MapPin, Navigation, Plus, Minus, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"

interface MapViewProps {
  places: Place[]
  onPlaceSelect: (placeId: string) => void
}

export function MapView({ places, onPlaceSelect }: MapViewProps) {
  return (
    <div className="relative h-screen w-full overflow-hidden pt-16">
      {/* Realistic Map Background */}
      <div className="absolute inset-0">
        {/* Base layer - light beige/cream color like real maps */}
        <div className="absolute inset-0 bg-[#f5f3ef]" />
        
        {/* Water features */}
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          {/* Han River */}
          <path
            d="M -50 280 Q 100 260 200 290 Q 350 320 500 280"
            fill="none"
            stroke="#a8d4e6"
            strokeWidth="35"
            opacity="0.8"
          />
          <path
            d="M -50 280 Q 100 260 200 290 Q 350 320 500 280"
            fill="none"
            stroke="#8ec5db"
            strokeWidth="20"
            opacity="0.6"
          />
          
          {/* Small streams */}
          <path
            d="M 80 100 Q 90 150 70 200 Q 60 250 80 280"
            fill="none"
            stroke="#c4e1ed"
            strokeWidth="8"
            opacity="0.7"
          />
          <path
            d="M 350 50 Q 360 100 340 150 Q 330 200 350 250"
            fill="none"
            stroke="#c4e1ed"
            strokeWidth="6"
            opacity="0.6"
          />
        </svg>
        
        {/* Parks and green areas */}
        <div className="absolute left-[5%] top-[15%] h-20 w-28 rounded-[40%] bg-[#c5e1b5] opacity-60" />
        <div className="absolute left-[70%] top-[20%] h-16 w-24 rounded-[50%] bg-[#c5e1b5] opacity-50" />
        <div className="absolute left-[40%] top-[70%] h-24 w-32 rounded-[35%] bg-[#c5e1b5] opacity-55" />
        <div className="absolute left-[15%] top-[60%] h-14 w-20 rounded-[45%] bg-[#d4e8c8] opacity-50" />
        
        {/* Main Roads */}
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          {/* Major highways - thicker */}
          <line x1="0" y1="180" x2="500" y2="200" stroke="#ffffff" strokeWidth="12" />
          <line x1="0" y1="180" x2="500" y2="200" stroke="#ffd699" strokeWidth="8" />
          
          <line x1="200" y1="0" x2="180" y2="600" stroke="#ffffff" strokeWidth="10" />
          <line x1="200" y1="0" x2="180" y2="600" stroke="#ffd699" strokeWidth="6" />
          
          {/* Secondary roads */}
          <line x1="50" y1="0" x2="80" y2="400" stroke="#ffffff" strokeWidth="6" />
          <line x1="320" y1="0" x2="340" y2="500" stroke="#ffffff" strokeWidth="6" />
          <line x1="0" y1="350" x2="400" y2="380" stroke="#ffffff" strokeWidth="6" />
          <line x1="0" y1="100" x2="400" y2="90" stroke="#ffffff" strokeWidth="5" />
          
          {/* Small streets - grid pattern */}
          <line x1="100" y1="50" x2="100" y2="250" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
          <line x1="150" y1="80" x2="150" y2="260" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
          <line x1="250" y1="60" x2="250" y2="250" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
          <line x1="300" y1="50" x2="300" y2="260" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
          <line x1="380" y1="80" x2="380" y2="260" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
          
          <line x1="60" y1="130" x2="380" y2="140" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
          <line x1="80" y1="220" x2="350" y2="230" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
          
          {/* Roads below river */}
          <line x1="100" y1="350" x2="100" y2="550" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
          <line x1="200" y1="330" x2="200" y2="550" stroke="#ffffff" strokeWidth="4" opacity="0.8" />
          <line x1="300" y1="340" x2="300" y2="550" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
          <line x1="50" y1="450" x2="380" y2="460" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
          <line x1="60" y1="520" x2="400" y2="510" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
        </svg>
        
        {/* Building blocks - subtle gray areas */}
        <div className="absolute left-[12%] top-[12%] h-8 w-12 rounded-sm bg-[#e8e6e1] opacity-70" />
        <div className="absolute left-[28%] top-[10%] h-10 w-14 rounded-sm bg-[#e8e6e1] opacity-70" />
        <div className="absolute left-[55%] top-[14%] h-8 w-10 rounded-sm bg-[#e8e6e1] opacity-70" />
        <div className="absolute left-[75%] top-[8%] h-12 w-16 rounded-sm bg-[#e8e6e1] opacity-60" />
        <div className="absolute left-[22%] top-[25%] h-6 w-8 rounded-sm bg-[#e8e6e1] opacity-70" />
        <div className="absolute left-[42%] top-[22%] h-8 w-12 rounded-sm bg-[#e8e6e1] opacity-60" />
        <div className="absolute left-[62%] top-[28%] h-10 w-10 rounded-sm bg-[#e8e6e1] opacity-70" />
        
        {/* Below river buildings */}
        <div className="absolute left-[18%] top-[52%] h-8 w-10 rounded-sm bg-[#e8e6e1] opacity-70" />
        <div className="absolute left-[55%] top-[55%] h-10 w-14 rounded-sm bg-[#e8e6e1] opacity-70" />
        <div className="absolute left-[75%] top-[60%] h-8 w-12 rounded-sm bg-[#e8e6e1] opacity-60" />
        <div className="absolute left-[30%] top-[75%] h-6 w-8 rounded-sm bg-[#e8e6e1] opacity-70" />
        <div className="absolute left-[65%] top-[78%] h-8 w-10 rounded-sm bg-[#e8e6e1] opacity-70" />

        {/* Map labels - area names */}
        <div className="absolute left-[8%] top-[18%] text-[10px] font-medium tracking-wide text-[#5c7a6f]">서울숲</div>
        <div className="absolute left-[72%] top-[22%] text-[10px] font-medium tracking-wide text-[#5c7a6f]">뚝섬</div>
        <div className="absolute left-[42%] top-[72%] text-[10px] font-medium tracking-wide text-[#5c7a6f]">올림픽공원</div>
        
        {/* Neighborhood labels */}
        <div className="absolute left-[25%] top-[8%] text-[9px] text-[#8a8a8a]">성수동</div>
        <div className="absolute left-[60%] top-[10%] text-[9px] text-[#8a8a8a]">건대입구</div>
        <div className="absolute left-[15%] top-[40%] text-[9px] text-[#8a8a8a]">압구정</div>
        <div className="absolute left-[70%] top-[42%] text-[9px] text-[#8a8a8a]">삼성동</div>
        <div className="absolute left-[20%] top-[58%] text-[9px] text-[#8a8a8a]">강남역</div>
        <div className="absolute left-[55%] top-[62%] text-[9px] text-[#8a8a8a]">선릉</div>
        <div className="absolute left-[80%] top-[75%] text-[9px] text-[#8a8a8a]">잠실</div>
        
        {/* Station markers */}
        <div className="absolute left-[28%] top-[11%] flex items-center gap-0.5">
          <div className="h-2 w-2 rounded-full border border-[#0052a4] bg-white" />
        </div>
        <div className="absolute left-[62%] top-[13%] flex items-center gap-0.5">
          <div className="h-2 w-2 rounded-full border border-[#0052a4] bg-white" />
        </div>
        <div className="absolute left-[22%] top-[60%] flex items-center gap-0.5">
          <div className="h-2 w-2 rounded-full border border-[#0052a4] bg-white" />
        </div>

        {/* Place Markers */}
        {places.map((place, index) => {
          const positions = [
            { top: "26%", left: "32%" },
            { top: "38%", left: "68%" },
            { top: "65%", left: "28%" },
          ]
          const pos = positions[index % positions.length]

          return (
            <button
              type="button"
              key={place.id}
              onClick={() => onPlaceSelect(place.id)}
              className="absolute flex flex-col items-center transition-all duration-200 hover:scale-110 hover:z-10"
              style={{ top: pos.top, left: pos.left }}
            >
              <div className="relative">
                <div className="absolute -inset-1 animate-ping rounded-full bg-primary/30" />
                <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-primary shadow-lg ring-2 ring-white">
                  <MapPin className="h-5 w-5 text-primary-foreground" />
                </div>
              </div>
              <div className="mt-1.5 rounded-lg bg-card px-2.5 py-1 text-xs font-medium shadow-md ring-1 ring-border/50">
                {place.name}
              </div>
            </button>
          )
        })}
      </div>

      {/* Map Controls */}
      <div className="absolute right-4 top-24 flex flex-col gap-2">
        <Button
          variant="secondary"
          size="icon"
          className="h-10 w-10 rounded-lg bg-card shadow-md ring-1 ring-border/50"
        >
          <Layers className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="absolute bottom-36 right-4 flex flex-col gap-1">
        <Button
          variant="secondary"
          size="icon"
          className="h-10 w-10 rounded-t-lg rounded-b-none bg-card shadow-md ring-1 ring-border/50"
        >
          <Plus className="h-4 w-4" />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          className="h-10 w-10 rounded-b-lg rounded-t-none bg-card shadow-md ring-1 ring-border/50"
        >
          <Minus className="h-4 w-4" />
        </Button>
      </div>

      {/* Current Location Button */}
      <div className="absolute bottom-36 left-4">
        <Button
          variant="secondary"
          size="icon"
          className="h-10 w-10 rounded-lg bg-card shadow-md ring-1 ring-border/50"
        >
          <Navigation className="h-4 w-4" />
        </Button>
      </div>

      {/* Location indicator */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2">
        <div className="flex items-center gap-2 rounded-full bg-card px-4 py-2.5 shadow-lg ring-1 ring-border/30">
          <div className="relative">
            <div className="h-2.5 w-2.5 rounded-full bg-primary" />
            <div className="absolute inset-0 animate-ping rounded-full bg-primary/50" />
          </div>
          <span className="text-sm font-medium text-foreground">현재 위치: 성수동</span>
        </div>
      </div>
    </div>
  )
}
