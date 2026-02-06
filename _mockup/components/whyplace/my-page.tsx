"use client"

import React from "react"
import { useState } from "react"
import { User, Mail, Lock, LogOut, ChevronRight, Heart, Clock, Settings, MapPin, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface MyPageProps {
  isLoggedIn: boolean
  onLogin: (email: string, password: string) => void
}

export function MyPage({ isLoggedIn, onLogin }: MyPageProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && password) {
      onLogin(email, password)
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="relative flex min-h-screen flex-col bg-gradient-to-b from-primary/5 via-background to-background">
        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Floating circles */}
          <div className="absolute -left-20 top-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -right-20 top-40 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-40 left-10 h-32 w-32 rounded-full bg-primary/5 blur-2xl" />
          
          {/* Subtle grid pattern */}
          <div 
            className="absolute inset-0 opacity-[0.015]"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
              backgroundSize: '24px 24px',
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-1 flex-col px-6 pt-16">
          {/* Logo/Title */}
          <div className="mb-10 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/25">
              <MapPin className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">WhyPlace</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              리뷰의 이유를 한눈에
            </p>
          </div>

          {/* Features highlight */}
          <div className="mb-8 flex justify-center gap-6">
            <div className="flex flex-col items-center gap-1">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/10">
                <Sparkles className="h-5 w-5 text-green-600" />
              </div>
              <span className="text-[10px] text-muted-foreground">AI 분석</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/10">
                <MapPin className="h-5 w-5 text-blue-600" />
              </div>
              <span className="text-[10px] text-muted-foreground">지도 검색</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/10">
                <Heart className="h-5 w-5 text-orange-500" />
              </div>
              <span className="text-[10px] text-muted-foreground">맛집 저장</span>
            </div>
          </div>

          {/* Login Form */}
          <Card className="mx-auto w-full max-w-sm border-0 bg-card/80 shadow-xl shadow-black/5 backdrop-blur-sm">
            <CardContent className="p-6">
              <h2 className="mb-6 text-center text-lg font-semibold text-foreground">로그인</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs font-medium text-muted-foreground">
                    이메일
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="이메일을 입력하세요"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12 rounded-xl border-border/50 bg-background pl-10 text-sm transition-colors focus:border-primary focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-xs font-medium text-muted-foreground">
                    비밀번호
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="비밀번호를 입력하세요"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-12 rounded-xl border-border/50 bg-background pl-10 text-sm transition-colors focus:border-primary focus:ring-primary"
                    />
                  </div>
                </div>

                <Button type="submit" className="h-12 w-full rounded-xl text-sm font-medium shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30">
                  로그인
                </Button>
              </form>

              <div className="mt-4 text-center">
                <button type="button" className="text-xs text-muted-foreground transition-colors hover:text-primary">
                  비밀번호를 잊으셨나요?
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Sign up link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              아직 계정이 없으신가요?{" "}
              <button type="button" className="font-semibold text-primary transition-colors hover:text-primary/80">
                회원가입
              </button>
            </p>
          </div>

          {/* Social login hint */}
          <div className="mt-8 flex flex-col items-center gap-3">
            <div className="flex items-center gap-3">
              <div className="h-px w-16 bg-border" />
              <span className="text-xs text-muted-foreground">또는</span>
              <div className="h-px w-16 bg-border" />
            </div>
            <div className="flex gap-3">
              <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FEE500] transition-transform hover:scale-105">
                <span className="text-lg font-bold text-[#3C1E1E]">K</span>
              </button>
              <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#03C75A] transition-transform hover:scale-105">
                <span className="text-lg font-bold text-white">N</span>
              </button>
              <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground transition-transform hover:scale-105">
                <span className="text-lg font-bold text-background">G</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Logged in state
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background pb-20 pt-6">
      {/* Profile Header */}
      <div className="px-4">
        <Card className="border-0 bg-card/80 shadow-lg backdrop-blur-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-lg shadow-primary/25">
                <User className="h-8 w-8 text-primary-foreground" />
              </div>
              <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-green-500 ring-2 ring-card">
                <span className="text-[10px] text-white">Lv.3</span>
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-foreground">사용자님</h2>
              <p className="text-sm text-muted-foreground">user@example.com</p>
              <div className="mt-1 flex items-center gap-1.5">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-[60%] rounded-full bg-gradient-to-r from-primary to-primary/70" />
                </div>
                <span className="text-[10px] text-muted-foreground">60%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-3 gap-3 px-4">
        <Card className="border-0 bg-card/80 shadow-sm">
          <CardContent className="flex flex-col items-center p-4">
            <span className="text-2xl font-bold text-primary">12</span>
            <span className="text-[10px] text-muted-foreground">저장한 장소</span>
          </CardContent>
        </Card>
        <Card className="border-0 bg-card/80 shadow-sm">
          <CardContent className="flex flex-col items-center p-4">
            <span className="text-2xl font-bold text-foreground">28</span>
            <span className="text-[10px] text-muted-foreground">본 장소</span>
          </CardContent>
        </Card>
        <Card className="border-0 bg-card/80 shadow-sm">
          <CardContent className="flex flex-col items-center p-4">
            <span className="text-2xl font-bold text-foreground">5</span>
            <span className="text-[10px] text-muted-foreground">리뷰</span>
          </CardContent>
        </Card>
      </div>

      {/* Menu Items */}
      <div className="mt-6 space-y-2 px-4">
        <h3 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          내 활동
        </h3>
        <Card className="overflow-hidden border-0 bg-card/80 shadow-sm">
          <CardContent className="divide-y divide-border/50 p-0">
            <button type="button" className="flex w-full items-center justify-between px-4 py-3.5 transition-colors hover:bg-muted/50">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-500/10">
                  <Heart className="h-4 w-4 text-red-500" />
                </div>
                <span className="text-sm font-medium text-foreground">저장한 장소</span>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </button>
            <button type="button" className="flex w-full items-center justify-between px-4 py-3.5 transition-colors hover:bg-muted/50">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10">
                  <Clock className="h-4 w-4 text-blue-500" />
                </div>
                <span className="text-sm font-medium text-foreground">최근 본 장소</span>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </button>
          </CardContent>
        </Card>

        <h3 className="mb-2 mt-6 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          설정
        </h3>
        <Card className="overflow-hidden border-0 bg-card/80 shadow-sm">
          <CardContent className="divide-y divide-border/50 p-0">
            <button type="button" className="flex w-full items-center justify-between px-4 py-3.5 transition-colors hover:bg-muted/50">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted">
                  <Settings className="h-4 w-4 text-muted-foreground" />
                </div>
                <span className="text-sm font-medium text-foreground">앱 설정</span>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </button>
            <button type="button" className="flex w-full items-center justify-between px-4 py-3.5 text-destructive transition-colors hover:bg-muted/50">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-destructive/10">
                  <LogOut className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium">로그아웃</span>
              </div>
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
