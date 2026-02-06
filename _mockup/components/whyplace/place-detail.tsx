"use client"

import { useState, useEffect } from "react"
import type { Place } from "@/app/page"
import { ArrowLeft, MapPin, AlertTriangle, TrendingUp, Sparkles, MessageSquareText, Clock, Share2, Bookmark, ChevronDown, Bot, BarChart3 } from "lucide-react"
import { SentimentChart } from "./sentiment-chart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface PlaceDetailProps {
  place: Place
  onBack: () => void
  onSegmentClick: (category: string, sentiment: "positive" | "neutral" | "negative") => void
}

type AnalysisState = "loading" | "analyzing" | "complete"

export function PlaceDetail({ place, onBack, onSegmentClick }: PlaceDetailProps) {
  const [analysisState, setAnalysisState] = useState<AnalysisState>("loading")
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [summaryLoading, setSummaryLoading] = useState(true)
  const [isSaved, setIsSaved] = useState(false)

  const hasEnoughClauses = place.totalClauses >= 50
  const hasRecentReviews = place.recentReviewCount >= 10

  // Simulate the analysis flow from sequence diagram
  useEffect(() => {
    // Step 1: Loading reviews
    const loadTimer = setTimeout(() => {
      setAnalysisState("analyzing")
    }, 500)

    // Step 2: Analyzing clauses with progress
    const progressInterval = setInterval(() => {
      setAnalysisProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 20
      })
    }, 200)

    // Step 3: Analysis complete
    const completeTimer = setTimeout(() => {
      setAnalysisState("complete")
    }, 1500)

    // Step 4: Summary loading (if recent reviews exist)
    const summaryTimer = setTimeout(() => {
      setSummaryLoading(false)
    }, 2000)

    return () => {
      clearTimeout(loadTimer)
      clearInterval(progressInterval)
      clearTimeout(completeTimer)
      clearTimeout(summaryTimer)
    }
  }, [])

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
            <h1 className="truncate text-lg font-bold text-foreground">{place.name}</h1>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{place.address}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 rounded-xl"
              onClick={() => setIsSaved(!isSaved)}
            >
              <Bookmark className={`h-5 w-5 ${isSaved ? "fill-primary text-primary" : "text-muted-foreground"}`} />
            </Button>
            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl">
              <Share2 className="h-5 w-5 text-muted-foreground" />
            </Button>
          </div>
        </div>

        {/* Category Tag */}
        <div className="flex gap-2 px-4 pb-3">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            {place.category}
          </span>
          <span className="flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
            <MessageSquareText className="h-3 w-3" />
            리뷰 {place.totalClauses}개 문장 분석
          </span>
        </div>
      </header>

      {/* Content */}
      <div className="space-y-4 p-4">
        {/* AI Analysis Status Card */}
        {analysisState !== "complete" && (
          <Card className="overflow-hidden border-primary/20 bg-gradient-to-r from-primary/5 to-primary/10">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20">
                    <Bot className="h-6 w-6 text-primary" />
                  </div>
                  {analysisState === "analyzing" && (
                    <div className="absolute -right-1 -top-1 h-4 w-4 animate-pulse rounded-full bg-green-500" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">
                    {analysisState === "loading" ? "리뷰 데이터 불러오는 중..." : "AI가 리뷰를 분석하고 있어요"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {analysisState === "loading"
                      ? "잠시만 기다려 주세요"
                      : `의미절 분해 및 감정 분석 중 (${analysisProgress}%)`}
                  </p>
                  {analysisState === "analyzing" && (
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-primary/20">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-300"
                        style={{ width: `${analysisProgress}%` }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Category Satisfaction Visualization */}
        <Card className="border-0 bg-card shadow-lg shadow-black/5">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base font-bold">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <BarChart3 className="h-4 w-4 text-primary" />
                </div>
                카테고리별 만족도
              </CardTitle>
              {analysisState === "complete" && hasEnoughClauses && (
                <span className="flex items-center gap-1 text-xs text-green-600">
                  <Sparkles className="h-3 w-3" />
                  분석 완료
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {hasEnoughClauses
                ? `총 ${place.totalClauses}개 문장 분석 결과 | 영역을 터치하면 해당 리뷰를 볼 수 있어요`
                : "리뷰 분석 결과"}
            </p>
          </CardHeader>
          <CardContent>
            {analysisState !== "complete" ? (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
                <p className="text-sm text-muted-foreground">분석 중...</p>
              </div>
            ) : hasEnoughClauses ? (
              <SentimentChart categories={place.categories} onSegmentClick={onSegmentClick} />
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
                  <AlertTriangle className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium text-foreground">분석 불가</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  리뷰 문장이 50개 미만이에요
                </p>
                <p className="text-xs text-muted-foreground">
                  현재 {place.totalClauses}개 / 최소 50개 필요
                </p>
                <div className="mt-4 h-2 w-32 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary/50"
                    style={{ width: `${Math.min((place.totalClauses / 50) * 100, 100)}%` }}
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Top 3 Complaints */}
        {analysisState === "complete" && hasEnoughClauses && place.topComplaints.length > 0 && (
          <Card className="border-0 bg-card shadow-lg shadow-black/5">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base font-bold">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10">
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                </div>
                주요 불만 사항 TOP 3
              </CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">
                부정 리뷰에서 자주 언급되는 내용이에요
              </p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {place.topComplaints.map((complaint, index) => (
                  <li
                    key={`complaint-${place.id}-${index}`}
                    className="flex gap-3 rounded-xl bg-destructive/5 p-3"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-sm font-bold text-destructive">
                      {index + 1}
                    </span>
                    <p className="flex-1 text-sm leading-relaxed text-foreground">{complaint}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* Recent Review Summary */}
        <Card className="border-0 bg-card shadow-lg shadow-black/5">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-bold">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10">
                <Clock className="h-4 w-4 text-blue-500" />
              </div>
              최근 리뷰 한 줄 요약
            </CardTitle>
            <p className="mt-1 text-xs text-muted-foreground">
              최근 30일간 리뷰 {place.recentReviewCount}개 분석
            </p>
          </CardHeader>
          <CardContent>
            {summaryLoading ? (
              <div className="flex items-center gap-3 py-4">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
                <span className="text-sm text-muted-foreground">AI가 요약을 생성하고 있어요...</span>
              </div>
            ) : hasRecentReviews ? (
              <div className="rounded-xl bg-gradient-to-r from-blue-500/5 to-primary/5 p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span className="text-xs font-medium text-primary">AI 요약</span>
                </div>
                <p className="text-sm leading-relaxed text-foreground">{place.recentSummary}</p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted">
                  <Clock className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium text-foreground">요약 불가</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  최근 30일간 리뷰가 10개 미만이에요
                </p>
                <p className="text-xs text-muted-foreground">
                  현재 {place.recentReviewCount}개 / 최소 10개 필요
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Analysis Info */}
        {analysisState === "complete" && (
          <Card className="border-0 bg-muted/50">
            <CardContent className="p-4">
              <button
                type="button"
                className="flex w-full items-center justify-between text-left"
              >
                <div className="flex items-center gap-2">
                  <Bot className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">
                    WhyPlace AI 분석 알고리즘에 대해 알아보기
                  </span>
                </div>
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
