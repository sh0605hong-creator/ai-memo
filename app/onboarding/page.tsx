// app/onboarding/page.tsx
// 회원가입 성공 후 사용자가 리다이렉트되는 온보딩 페이지
// 서비스 소개 및 초기 설정 안내를 제공
// 관련 파일: lib/auth/actions.ts, app/signup/page.tsx

export default function OnboardingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            환영합니다! 🎉
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            AI 메모장 서비스에 가입해 주셔서 감사합니다.
          </p>
        </div>
        
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900">다음 단계</h3>
              <ul className="mt-3 space-y-3">
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-5 w-5 text-green-400">✓</span>
                  <span className="ml-3 text-sm text-gray-700">
                    이메일 인증 완료 (받은 링크를 클릭하세요)
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-5 w-5 text-gray-300">○</span>
                  <span className="ml-3 text-sm text-gray-700">
                    첫 번째 메모 작성하기
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-5 w-5 text-gray-300">○</span>
                  <span className="ml-3 text-sm text-gray-700">
                    AI 요약 기능 체험하기
                  </span>
                </li>
              </ul>
            </div>
            
            <div className="pt-4">
              <button
                type="button"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                시작하기
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
