"use client"

import { useState } from "react"
import { SearchBar } from "@/components/whyplace/search-bar"
import { BottomNav } from "@/components/whyplace/bottom-nav"
import { MapView } from "@/components/whyplace/map-view"
import { PlaceDetail } from "@/components/whyplace/place-detail"
import { ReviewList } from "@/components/whyplace/review-list"
import { MyPage } from "@/components/whyplace/my-page"

export type Screen = "home" | "place-detail" | "review-list" | "mypage"
export type Place = {
  id: string
  name: string
  category: string
  address: string
  totalClauses: number
  recentReviewCount: number
  categories: CategoryData[]
  topComplaints: string[]
  recentSummary: string
}

export type CategoryData = {
  name: string
  positive: number
  neutral: number
  negative: number
  positiveCount: number
  neutralCount: number
  negativeCount: number
}

export type ReviewFilter = {
  category: string
  sentiment: "positive" | "neutral" | "negative"
}

// Sample data
const samplePlaces: Place[] = [
  {
    id: "1",
    name: "서울숲 브런치 카페",
    category: "카페",
    address: "서울시 성동구 서울숲길 17",
    totalClauses: 127,
    recentReviewCount: 24,
    categories: [
      { name: "맛", positive: 52, neutral: 28, negative: 20, positiveCount: 66, neutralCount: 36, negativeCount: 25 },
      { name: "가격", positive: 35, neutral: 40, negative: 25, positiveCount: 44, neutralCount: 51, negativeCount: 32 },
      { name: "분위기", positive: 78, neutral: 15, negative: 7, positiveCount: 99, neutralCount: 19, negativeCount: 9 },
      { name: "소음", positive: 45, neutral: 35, negative: 20, positiveCount: 57, neutralCount: 44, negativeCount: 26 },
      { name: "서비스", positive: 60, neutral: 25, negative: 15, positiveCount: 76, neutralCount: 32, negativeCount: 19 },
      { name: "혼잡도", positive: 30, neutral: 45, negative: 25, positiveCount: 38, neutralCount: 57, negativeCount: 32 },
    ],
    topComplaints: [
      "주말에는 대기 시간이 30분 이상 걸려요",
      "디저트 가격이 다소 비싼 편이에요",
      "테이블 간격이 좁아서 프라이버시가 부족해요",
    ],
    recentSummary: "최근 30일간 분위기와 서비스에 대한 긍정적인 리뷰가 증가했으며, 특히 새로 출시된 시즌 메뉴에 대한 호평이 많습니다.",
  },
  {
    id: "2",
    name: "강남역 맛집 스시",
    category: "일식",
    address: "서울시 강남구 강남대로 123",
    totalClauses: 89,
    recentReviewCount: 18,
    categories: [
      { name: "맛", positive: 72, neutral: 18, negative: 10, positiveCount: 64, neutralCount: 16, negativeCount: 9 },
      { name: "가격", positive: 25, neutral: 35, negative: 40, positiveCount: 22, neutralCount: 31, negativeCount: 36 },
      { name: "분위기", positive: 55, neutral: 30, negative: 15, positiveCount: 49, neutralCount: 27, negativeCount: 13 },
      { name: "소음", positive: 50, neutral: 35, negative: 15, positiveCount: 45, neutralCount: 31, negativeCount: 13 },
      { name: "서비스", positive: 68, neutral: 22, negative: 10, positiveCount: 60, neutralCount: 20, negativeCount: 9 },
      { name: "혼잡도", positive: 20, neutral: 40, negative: 40, positiveCount: 18, neutralCount: 36, negativeCount: 35 },
    ],
    topComplaints: [
      "가격이 다른 스시집에 비해 비싼 편이에요",
      "점심시간에 항상 줄을 서야 해요",
      "예약 없이 가면 자리 잡기 어려워요",
    ],
    recentSummary: "신선한 재료와 셰프의 실력에 대한 호평이 많으며, 최근 런치 세트 메뉴가 가성비 좋다는 의견이 늘고 있습니다.",
  },
  {
    id: "3",
    name: "홍대 분위기 술집",
    category: "술집",
    address: "서울시 마포구 홍익로 45",
    totalClauses: 35,
    recentReviewCount: 5,
    categories: [
      { name: "맛", positive: 45, neutral: 35, negative: 20, positiveCount: 16, neutralCount: 12, negativeCount: 7 },
      { name: "가격", positive: 55, neutral: 30, negative: 15, positiveCount: 19, neutralCount: 11, negativeCount: 5 },
      { name: "분위기", positive: 70, neutral: 20, negative: 10, positiveCount: 25, neutralCount: 7, negativeCount: 3 },
      { name: "소음", positive: 30, neutral: 40, negative: 30, positiveCount: 11, neutralCount: 14, negativeCount: 10 },
      { name: "서비스", positive: 50, neutral: 35, negative: 15, positiveCount: 18, neutralCount: 12, negativeCount: 5 },
      { name: "혼잡도", positive: 40, neutral: 35, negative: 25, positiveCount: 14, neutralCount: 12, negativeCount: 9 },
    ],
    topComplaints: [],
    recentSummary: "",
  },
]

// Sample reviews for the review list
const sampleReviews = [
  { id: "1", text: "분위기가 정말 좋아요! 데이트하기 딱 좋은 곳입니다.", date: "2024.01.15", sentiment: "positive" as const },
  { id: "2", text: "창가 자리에서 보는 서울숲 뷰가 환상적이에요.", date: "2024.01.14", sentiment: "positive" as const },
  { id: "3", text: "조용하고 아늑한 분위기라 대화하기 좋아요.", date: "2024.01.12", sentiment: "positive" as const },
  { id: "4", text: "인테리어가 예쁘고 사진 찍기 좋습니다.", date: "2024.01.10", sentiment: "positive" as const },
  { id: "5", text: "분위기는 괜찮은데 테이블이 조금 작아요.", date: "2024.01.08", sentiment: "neutral" as const },
  { id: "6", text: "주말에는 시끄러워서 대화가 힘들어요.", date: "2024.01.05", sentiment: "negative" as const },
]

// WhyPlace - 리뷰의 이유를 한눈에
export default function WhyPlaceApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")
  const [activeTab, setActiveTab] = useState<"home" | "mypage">("home")
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null)
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handlePlaceSelect = (placeId: string) => {
    const place = samplePlaces.find((p) => p.id === placeId)
    if (place) {
      setSelectedPlace(place)
      setCurrentScreen("place-detail")
    }
  }

  const handleSegmentClick = (category: string, sentiment: "positive" | "neutral" | "negative") => {
    setReviewFilter({ category, sentiment })
    setCurrentScreen("review-list")
  }

  const handleBack = () => {
    if (currentScreen === "review-list") {
      setCurrentScreen("place-detail")
      setReviewFilter(null)
    } else if (currentScreen === "place-detail") {
      setCurrentScreen("home")
      setSelectedPlace(null)
    }
  }

  const handleTabChange = (tab: "home" | "mypage") => {
    setActiveTab(tab)
    if (tab === "home") {
      setCurrentScreen("home")
      setSelectedPlace(null)
      setReviewFilter(null)
    } else {
      setCurrentScreen("mypage")
    }
  }

  const handleLogin = (email: string, password: string) => {
    // Mock login
    if (email && password) {
      setIsLoggedIn(true)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        {currentScreen === "home" && (
          <>
            <SearchBar />
            <MapView places={samplePlaces} onPlaceSelect={handlePlaceSelect} />
          </>
        )}

        {currentScreen === "place-detail" && selectedPlace && (
          <PlaceDetail place={selectedPlace} onBack={handleBack} onSegmentClick={handleSegmentClick} />
        )}

        {currentScreen === "review-list" && selectedPlace && reviewFilter && (
          <ReviewList
            placeName={selectedPlace.name}
            category={reviewFilter.category}
            sentiment={reviewFilter.sentiment}
            reviews={sampleReviews.filter((r) => r.sentiment === reviewFilter.sentiment)}
            onBack={handleBack}
          />
        )}

        {currentScreen === "mypage" && <MyPage isLoggedIn={isLoggedIn} onLogin={handleLogin} />}
      </main>

      {/* Bottom Navigation - Only show on home and mypage */}
      {(currentScreen === "home" || currentScreen === "mypage") && (
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      )}
    </div>
  )
}
