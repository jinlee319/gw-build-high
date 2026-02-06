"use client"

import type { CategoryData } from "@/app/page"
import { ChevronRight } from "lucide-react"

interface SentimentChartProps {
  categories: CategoryData[]
  onSegmentClick: (category: string, sentiment: "positive" | "neutral" | "negative") => void
}

export function SentimentChart({ categories, onSegmentClick }: SentimentChartProps) {
  return (
    <div className="space-y-4">
      {categories.map((category) => {
        // Determine which segment has the highest percentage for highlighting
        const maxSegment =
          category.positive >= category.neutral && category.positive >= category.negative
            ? "positive"
            : category.neutral >= category.negative
              ? "neutral"
              : "negative"

        const total = category.positiveCount + category.neutralCount + category.negativeCount

        return (
          <div key={category.name} className="space-y-2">
            {/* Category Label */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-foreground">{category.name}</span>
              <span className="text-xs text-muted-foreground">
                총 {total}개 문장
              </span>
            </div>

            {/* Stacked Bar Chart */}
            <div className="flex h-10 w-full overflow-hidden rounded-xl ring-1 ring-border/50">
              {/* Positive Segment */}
              {category.positive > 0 && (
                <button
                  type="button"
                  onClick={() => onSegmentClick(category.name, "positive")}
                  className={`relative flex items-center justify-center transition-all duration-200 hover:brightness-110 active:scale-[0.99] ${
                    maxSegment === "positive" ? "z-10 shadow-lg" : "opacity-85"
                  }`}
                  style={{
                    width: `${category.positive}%`,
                    backgroundColor: "hsl(142 71% 45%)",
                    minWidth: category.positive > 5 ? "48px" : "0",
                  }}
                  title={`긍정: ${category.positive}% (${category.positiveCount}개)`}
                >
                  {category.positive >= 12 && (
                    <div className="flex items-center gap-0.5 text-white">
                      <span className="flex flex-col items-center text-[11px] font-bold leading-tight">
                        <span>{category.positive}%</span>
                        <span className="text-[9px] font-normal opacity-80">({category.positiveCount})</span>
                      </span>
                      <ChevronRight className="h-3 w-3 opacity-60" />
                    </div>
                  )}
                  {maxSegment === "positive" && (
                    <div className="absolute inset-0 rounded-l-xl ring-2 ring-inset ring-white/30" />
                  )}
                </button>
              )}

              {/* Neutral Segment */}
              {category.neutral > 0 && (
                <button
                  type="button"
                  onClick={() => onSegmentClick(category.name, "neutral")}
                  className={`relative flex items-center justify-center transition-all duration-200 hover:brightness-110 active:scale-[0.99] ${
                    maxSegment === "neutral" ? "z-10 shadow-lg" : "opacity-85"
                  }`}
                  style={{
                    width: `${category.neutral}%`,
                    backgroundColor: "hsl(220 10% 55%)",
                    minWidth: category.neutral > 5 ? "48px" : "0",
                  }}
                  title={`중립: ${category.neutral}% (${category.neutralCount}개)`}
                >
                  {category.neutral >= 12 && (
                    <div className="flex items-center gap-0.5 text-white">
                      <span className="flex flex-col items-center text-[11px] font-bold leading-tight">
                        <span>{category.neutral}%</span>
                        <span className="text-[9px] font-normal opacity-80">({category.neutralCount})</span>
                      </span>
                      <ChevronRight className="h-3 w-3 opacity-60" />
                    </div>
                  )}
                  {maxSegment === "neutral" && (
                    <div className="absolute inset-0 ring-2 ring-inset ring-white/30" />
                  )}
                </button>
              )}

              {/* Negative Segment */}
              {category.negative > 0 && (
                <button
                  type="button"
                  onClick={() => onSegmentClick(category.name, "negative")}
                  className={`relative flex items-center justify-center transition-all duration-200 hover:brightness-110 active:scale-[0.99] ${
                    maxSegment === "negative" ? "z-10 shadow-lg" : "opacity-85"
                  }`}
                  style={{
                    width: `${category.negative}%`,
                    backgroundColor: "hsl(0 72% 51%)",
                    minWidth: category.negative > 5 ? "48px" : "0",
                  }}
                  title={`부정: ${category.negative}% (${category.negativeCount}개)`}
                >
                  {category.negative >= 12 && (
                    <div className="flex items-center gap-0.5 text-white">
                      <span className="flex flex-col items-center text-[11px] font-bold leading-tight">
                        <span>{category.negative}%</span>
                        <span className="text-[9px] font-normal opacity-80">({category.negativeCount})</span>
                      </span>
                      <ChevronRight className="h-3 w-3 opacity-60" />
                    </div>
                  )}
                  {maxSegment === "negative" && (
                    <div className="absolute inset-0 rounded-r-xl ring-2 ring-inset ring-white/30" />
                  )}
                </button>
              )}
            </div>
          </div>
        )
      })}

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 pt-3">
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-3.5 rounded-md shadow-sm" style={{ backgroundColor: "hsl(142 71% 45%)" }} />
          <span className="text-xs font-medium text-muted-foreground">긍정</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-3.5 rounded-md shadow-sm" style={{ backgroundColor: "hsl(220 10% 55%)" }} />
          <span className="text-xs font-medium text-muted-foreground">중립</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-3.5 rounded-md shadow-sm" style={{ backgroundColor: "hsl(0 72% 51%)" }} />
          <span className="text-xs font-medium text-muted-foreground">부정</span>
        </div>
      </div>

      {/* Hint text */}
      <p className="text-center text-[10px] text-muted-foreground/70">
        각 영역을 터치하면 해당 리뷰 목록을 볼 수 있어요
      </p>
    </div>
  )
}
