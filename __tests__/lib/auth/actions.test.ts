// __tests__/lib/auth/actions.test.ts
// 인증 관련 서버 액션의 단위 테스트
// Supabase Auth API 호출 및 에러 처리 로직 테스트
// 관련 파일: lib/auth/actions.ts, lib/supabase/server.ts

import { signUp } from '@/lib/auth/actions'
import { createServerClient } from '@/lib/supabase/server'

// Supabase 서버 클라이언트 목킹
jest.mock('@/lib/supabase/server', () => ({
  createServerClient: jest.fn(),
}))

// Supabase 클라이언트 목킹
jest.mock('@/lib/supabase/client', () => ({
  supabase: {
    auth: {
      signUp: jest.fn(),
      signIn: jest.fn(),
      signOut: jest.fn(),
      getUser: jest.fn(),
    },
  },
}))

const mockCreateServerClient = createServerClient as jest.MockedFunction<typeof createServerClient>

describe('signUp', () => {
  const mockSupabaseClient = {
    auth: {
      signUp: jest.fn(),
    },
  }

  beforeEach(() => {
    jest.clearAllMocks()
    mockCreateServerClient.mockReturnValue(mockSupabaseClient as any)
    // 기본적으로 실제 Supabase 환경으로 설정
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test.supabase.co'
    process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-service-key'
  })

  it('개발 모드에서 회원가입 시뮬레이션이 작동해야 한다', async () => {
    // 개발 모드 환경 설정
    delete process.env.NEXT_PUBLIC_SUPABASE_URL
    delete process.env.SUPABASE_SERVICE_ROLE_KEY

    const result = await signUp('dev@example.com', 'Password123')

    expect(result).toEqual({
      success: true,
      message: '🚀 개발 모드: 회원가입이 시뮬레이션되었습니다. 실제 환경에서는 이메일 인증 링크가 발송됩니다.',
    })

    // Supabase 클라이언트가 호출되지 않아야 함
    expect(mockCreateServerClient).not.toHaveBeenCalled()
  })

  it('개발 모드에서 중복 이메일 에러 시뮬레이션이 작동해야 한다', async () => {
    // 개발 모드 환경 설정
    delete process.env.NEXT_PUBLIC_SUPABASE_URL
    delete process.env.SUPABASE_SERVICE_ROLE_KEY

    const result = await signUp('test@test.com', 'Password123')

    expect(result).toEqual({
      success: false,
      error: '이미 등록된 이메일 주소입니다.',
    })
  })

  it('성공적인 회원가입 시 성공 결과를 반환해야 한다', async () => {
    mockSupabaseClient.auth.signUp.mockResolvedValue({
      data: {
        user: {
          id: 'test-user-id',
          email: 'test@example.com',
          email_confirmed_at: null,
        },
        session: null,
      },
      error: null,
    })

    const result = await signUp('test@example.com', 'Password123')

    expect(result).toEqual({
      success: true,
      message: '회원가입이 완료되었습니다. 이메일 인증 링크를 확인해 주세요.',
    })

    expect(mockSupabaseClient.auth.signUp).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'Password123',
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
      },
    })
  })

  it('중복 이메일 에러 시 사용자 친화적 메시지를 반환해야 한다', async () => {
    mockSupabaseClient.auth.signUp.mockResolvedValue({
      data: { user: null, session: null },
      error: { message: 'User already registered' },
    })

    const result = await signUp('existing@example.com', 'Password123')

    expect(result).toEqual({
      success: false,
      error: '이미 등록된 이메일 주소입니다.',
    })
  })

  it('잘못된 이메일 형식 에러 시 사용자 친화적 메시지를 반환해야 한다', async () => {
    mockSupabaseClient.auth.signUp.mockResolvedValue({
      data: { user: null, session: null },
      error: { message: 'Invalid email' },
    })

    const result = await signUp('invalid-email', 'Password123')

    expect(result).toEqual({
      success: false,
      error: '올바른 이메일 주소를 입력해 주세요.',
    })
  })

  it('약한 비밀번호 에러 시 사용자 친화적 메시지를 반환해야 한다', async () => {
    mockSupabaseClient.auth.signUp.mockResolvedValue({
      data: { user: null, session: null },
      error: { message: 'Password should be at least 6 characters' },
    })

    const result = await signUp('test@example.com', 'weak')

    expect(result).toEqual({
      success: false,
      error: '비밀번호는 최소 6자 이상이어야 합니다.',
    })
  })

  it('알 수 없는 에러 시 기본 에러 메시지를 반환해야 한다', async () => {
    mockSupabaseClient.auth.signUp.mockResolvedValue({
      data: { user: null, session: null },
      error: { message: 'Unknown error' },
    })

    const result = await signUp('test@example.com', 'Password123')

    expect(result).toEqual({
      success: false,
      error: '회원가입 중 오류가 발생했습니다. 입력 정보를 확인해 주세요.',
    })
  })

  it('예외 발생 시 기본 에러 메시지를 반환해야 한다', async () => {
    mockSupabaseClient.auth.signUp.mockRejectedValue(new Error('Network error'))

    const result = await signUp('test@example.com', 'Password123')

    expect(result).toEqual({
      success: false,
      error: '회원가입 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
    })
  })
})
