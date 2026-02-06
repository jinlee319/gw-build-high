"use client"

import { ArrowLeft, MessageSquare, Filter, SortDesc } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Review {
  id: string
  text: string
  date: string
  sentiment: "positive" | "neutral" | "negative"
}

interface ReviewListProps {
  placeName: string
  category: string
  sentiment: "positive" | "neutral" | "negative"
  reviews: Review[]
  onBack: () => void
}

const sentimentLabels = {
  positive: "긍정",
  neutral: "중립",
  negative: "부정",
}

const sentimentColors = {
  positive: { bg: "bg-green-500", text: "text-green-600", light: "bg-green-50" },
  neutral: { bg: "bg-slate-500", text: "text-slate-600", light: "bg-slate-50" },
  negative: { bg: "bg-red-500", text: "text-red-600", light: "bg-red-50" },
}

export function ReviewList({ placeName, category, sentiment, reviews, onBack }: ReviewListProps) {
  const colors = sentimentColors[sentiment]

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 via-background to-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-card/95 backdrop-blur-sm">
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            type="button"
            onClick={onBack}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted/50 transition-colors hover:bg-muted"
          >
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="truncate text-lg font-bold text-foreground">{placeName}</h1>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">{category}</span>
              <span className="text-muted-foreground/50">|</span>
              <span className={`font-semibold ${colors.text}`}>
                {sentimentLabels[sentiment]} 리뷰
              </span>
            </div>
          </div>
        </div>

        {/* Filter bar */}
        <div className="flex items-center justify-between px-4 pb-3">
          <div className="flex items-center gap-2">
            <div className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 ${colors.light}`}>
              <div className={`h-2 w-2 rounded-full ${colors.bg}`} />
              <span className={`text-xs font-medium ${colors.text}`}>
                {sentimentLabels[sentiment]}
              </span>
            </div>
            <span className="rounded-full bg-muted px-3 py-1.5 text-xs text-muted-foreground">
              {category}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" className="h-8 rounded-lg px-2">
              <Filter className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="h-8 rounded-lg px-2">
              <SortDesc className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="p-4">
        {/* Results count */}
        <div className="mb-4 flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{reviews.length}개</span>의 {sentimentLabels[sentiment]} 리뷰
          </p>
        </div>

        {/* Review list */}
        {reviews.length > 0 ? (
          <div className="space-y-3">
            {reviews.map((review, index) => (
              <Card
                key={review.id}
                className="overflow-hidden border-0 bg-card shadow-md shadow-black/5 transition-all hover:shadow-lg"
              >
                <CardContent className="p-0">
                  {/* Sentiment indicator bar */}
                  <div className={`h-1 w-full ${colors.bg}`} />
                  
                  <div className="p-4">
                    {/* Review number and sentiment tag */}
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">리뷰 #{index + 1}</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-white ${colors.bg}`}
                      >
                        {sentimentLabels[review.sentiment]}
                      </span>
                    </div>

                    {/* Review text */}
                    <p className="text-sm leading-relaxed text-foreground">{review.text}</p>

                    {/* Date */}
                    <div className="mt-3 flex items-center justify-between border-t border-border/50 pt-3">
                      <span className="text-xs text-muted-foreground">{review.date}</span>
                      <button
                        type="button"
                        className="text-xs text-primary transition-colors hover:text-primary/80"
                      >
                        원문 보기
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-0 bg-card shadow-md">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
                <MessageSquare className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium text-foreground">리뷰가 없습니다</p>
              <p className="mt-1 text-xs text-muted-foreground">
                해당 조건에 맞는 리뷰가 아직 없어요
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
