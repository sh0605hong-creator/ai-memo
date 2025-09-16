// jest.setup.js
// Jest 테스트 환경 설정 파일
// 모든 테스트 실행 전에 로드되는 전역 설정
// 관련 파일: jest.config.js, __tests__/ 디렉토리의 모든 테스트 파일들

import '@testing-library/jest-dom'

// Next.js 환경 변수 목킹
process.env.NEXT_PUBLIC_SUPABASE_URL = 'http://localhost:54321'
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'test-anon-key'
process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-service-key'
process.env.NEXT_PUBLIC_SITE_URL = 'http://localhost:3000'
