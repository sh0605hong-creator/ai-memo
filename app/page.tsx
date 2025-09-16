// app/page.tsx
// AI 메모장 프로젝트의 메인 랜딩 페이지
// 사용자에게 서비스 소개 및 회원가입/로그인 안내를 제공
// 관련 파일: app/signup/page.tsx, app/layout.tsx

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">📝 AI 메모장</h1>
          <div className="space-x-4">
            <Link href="/signup">
              <Button variant="outline">회원가입</Button>
            </Link>
            <Link href="/login">
              <Button>로그인</Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            AI가 도와주는<br />
            <span className="text-blue-600">스마트 메모장</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            음성으로 메모하고, AI가 자동으로 요약하고 태그를 생성해줍니다.
            더 이상 복잡한 메모 정리에 시간을 낭비하지 마세요.
          </p>
          <div className="space-x-4">
            <Link href="/signup">
              <Button size="lg" className="px-8 py-4 text-lg">
                무료로 시작하기 🚀
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="outline" size="lg" className="px-8 py-4 text-lg">
                기능 살펴보기
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <section id="features" className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🎤 음성 메모
              </CardTitle>
              <CardDescription>
                말하기만 하면 자동으로 텍스트로 변환
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                복잡한 타이핑 없이 음성으로 빠르게 메모를 작성하세요. 
                정확한 음성 인식으로 생각을 바로 기록할 수 있습니다.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🤖 AI 요약 & 태그
              </CardTitle>
              <CardDescription>
                AI가 자동으로 핵심 내용을 요약하고 태그 생성
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                긴 메모도 걱정없어요. AI가 핵심 내용을 추출하고 
                관련 태그를 자동으로 생성해 쉽게 찾을 수 있습니다.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🔍 스마트 검색
              </CardTitle>
              <CardDescription>
                강력한 검색과 필터링으로 원하는 메모 찾기
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                태그, 날짜, 내용으로 빠르게 검색하고 
                다양한 필터로 정확히 원하는 메모를 찾아보세요.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="text-center bg-white rounded-2xl shadow-lg p-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            지금 바로 시작해보세요!
          </h3>
          <p className="text-lg text-gray-600 mb-8">
            무료 계정으로 모든 기능을 체험할 수 있습니다.
          </p>
          <Link href="/signup">
            <Button size="lg" className="px-12 py-4 text-lg">
              회원가입하고 시작하기
            </Button>
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 mt-16 border-t">
        <div className="text-center text-gray-600">
          <p>&copy; 2025 AI 메모장. Story 1.1 구현 완료 🎉</p>
        </div>
      </footer>
    </div>
  )
}
