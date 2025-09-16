// lib/supabase/server.ts
// 서버 사이드에서 사용할 Supabase 클라이언트 인스턴스
// 서버 액션과 API 라우트에서 사용되며, 보안이 강화된 서비스 롤 키 사용
// 관련 파일: lib/supabase/client.ts, lib/auth/actions.ts

import { createClient } from '@supabase/supabase-js'
import { cookies } from 'next/headers'

export const createServerClient = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  // 개발 모드: 환경변수가 없으면 더미 값 사용
  const url = supabaseUrl || 'https://dummy.supabase.co'
  const key = supabaseServiceKey || 'dummy-service-key'

  return createClient(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}

export const createServerComponentClient = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  // 개발 모드: 환경변수가 없으면 더미 값 사용
  const url = supabaseUrl || 'https://dummy.supabase.co'
  const key = supabaseAnonKey || 'dummy-anon-key'

  return createClient(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
    global: {
      headers: {
        'Cache-Control': 'no-cache',
      },
    },
  })
}
