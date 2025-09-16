// lib/supabase/client.ts
// Supabase 클라이언트 인스턴스를 생성하고 내보내는 파일
// 클라이언트 사이드에서 Supabase 서비스에 접근할 때 사용
// 관련 파일: lib/supabase/server.ts, app/signup/page.tsx

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// 개발 모드: 환경변수가 없으면 더미 값 사용
const url = supabaseUrl || 'https://dummy.supabase.co'
const key = supabaseAnonKey || 'dummy-anon-key'

export const supabase = createClient(url, key)
