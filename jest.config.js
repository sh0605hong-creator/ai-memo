// jest.config.js
// Jest 테스트 프레임워크 설정 파일
// React 컴포넌트 및 Next.js 애플리케이션 테스트를 위한 환경 구성
// 관련 파일: __tests__/ 디렉토리의 모든 테스트 파일들

const nextJest = require('next/jest')

const createJestConfig = nextJest({
  // Next.js 애플리케이션의 루트 디렉토리 경로
  dir: './',
})

// Jest의 커스텀 설정
const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jsdom',
  testPathIgnorePatterns: ['<rootDir>/.next/', '<rootDir>/node_modules/'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
  collectCoverageFrom: [
    'components/**/*.{js,jsx,ts,tsx}',
    'lib/**/*.{js,jsx,ts,tsx}',
    'app/**/*.{js,jsx,ts,tsx}',
    '!**/*.d.ts',
    '!**/node_modules/**',
  ],
}

module.exports = createJestConfig(customJestConfig)
