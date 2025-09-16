// app/signup/page.tsx
// 회원가입 페이지 - Next.js App Router 라우트
// 이미 로그인된 사용자 접근 제어 및 회원가입 폼 렌더링
// 관련 파일: components/auth/signup-form.tsx, lib/auth/actions.ts, app/onboarding/page.tsx

import { SignUpForm } from '@/components/auth/signup-form'

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <SignUpForm />
        
        {/* 개발 모드 안내 */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-sm font-medium text-blue-800 mb-2">💡 개발 모드 테스트 가이드</h3>
          <div className="text-sm text-blue-700 space-y-2">
            <p><strong>성공 테스트:</strong> 아무 이메일과 Password123 입력</p>
            <p><strong>중복 에러 테스트:</strong> test@test.com으로 가입 시도</p>
            <p><strong>유효성 검사:</strong> 잘못된 이메일이나 약한 비밀번호 입력</p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            이미 계정이 있으신가요?{' '}
            <a
              href="/login"
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              로그인
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
