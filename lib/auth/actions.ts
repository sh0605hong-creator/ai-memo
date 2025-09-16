// lib/auth/actions.ts
// 인증 관련 서버 액션들을 정의하는 파일
// 회원가입, 로그인, 로그아웃 등의 인증 로직을 서버에서 처리
// 관련 파일: lib/supabase/server.ts, app/signup/page.tsx, components/auth/signup-form.tsx

'use server'

import { createServerClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export interface AuthActionResult {
  success: boolean
  error?: string
  message?: string
}

export async function signUp(email: string, password: string): Promise<AuthActionResult> {
  // 환경변수 체크 - 개발 모드 지원
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  
  // 개발 모드: 환경변수가 없거나 더미 값인 경우 시뮬레이션
  if (!supabaseUrl || !supabaseServiceKey || supabaseUrl.includes('your-') || supabaseServiceKey.includes('your-')) {
    console.log('개발 모드: Supabase 없이 회원가입 시뮬레이션')
    
    // 간단한 유효성 검사 시뮬레이션
    await new Promise(resolve => setTimeout(resolve, 1000)) // 1초 지연
    
    // 이미 사용 중인 이메일 시뮬레이션 (test@test.com)
    if (email === 'test@test.com') {
      return {
        success: false,
        error: '이미 등록된 이메일 주소입니다.',
      }
    }
    
    // 성공 시뮬레이션
    return {
      success: true,
      message: '🚀 개발 모드: 회원가입이 시뮬레이션되었습니다. 실제 환경에서는 이메일 인증 링크가 발송됩니다.',
    }
  }

  // 실제 Supabase 연동
  try {
    const supabase = createServerClient()
    
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
      },
    })

    if (error) {
      // Supabase 에러를 사용자 친화적 메시지로 변환
      const friendlyMessage = mapSupabaseErrorToFriendlyMessage(error.message)
      return {
        success: false,
        error: friendlyMessage,
      }
    }

    if (data.user && !data.user.email_confirmed_at) {
      return {
        success: true,
        message: '회원가입이 완료되었습니다. 이메일 인증 링크를 확인해 주세요.',
      }
    }

    return {
      success: true,
      message: '회원가입이 완료되었습니다.',
    }
  } catch (error) {
    console.error('Sign up error:', error)
    return {
      success: false,
      error: '회원가입 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
    }
  }
}

function mapSupabaseErrorToFriendlyMessage(errorMessage: string): string {
  const errorMap: Record<string, string> = {
    'User already registered': '이미 등록된 이메일 주소입니다.',
    'Invalid email': '올바른 이메일 주소를 입력해 주세요.',
    'Password should be at least 6 characters': '비밀번호는 최소 6자 이상이어야 합니다.',
    'Signup is disabled': '현재 회원가입이 비활성화되어 있습니다.',
    'Email not confirmed': '이메일 인증이 필요합니다.',
  }

  // 정확한 매치 찾기
  for (const [key, value] of Object.entries(errorMap)) {
    if (errorMessage.includes(key)) {
      return value
    }
  }

  // 기본 에러 메시지
  return '회원가입 중 오류가 발생했습니다. 입력 정보를 확인해 주세요.'
}
