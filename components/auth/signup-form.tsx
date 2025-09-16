// components/auth/signup-form.tsx
// 회원가입 폼 컴포넌트 - 이메일/비밀번호 입력 및 유효성 검사 처리
// Zod 스키마를 사용한 클라이언트 사이드 유효성 검사와 서버 액션 호출
// 관련 파일: lib/auth/actions.ts, app/signup/page.tsx, components/ui/button.tsx, components/ui/input.tsx

'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { signUp } from '@/lib/auth/actions'

// 폼 유효성 검사 스키마
const signUpSchema = z.object({
  email: z
    .string()
    .min(1, '이메일을 입력해 주세요.')
    .email('올바른 이메일 형식을 입력해 주세요.'),
  password: z
    .string()
    .min(6, '비밀번호는 최소 6자 이상이어야 합니다.')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      '비밀번호는 대문자, 소문자, 숫자를 모두 포함해야 합니다.'
    ),
  confirmPassword: z.string().min(1, '비밀번호 확인을 입력해 주세요.'),
}).refine((data) => data.password === data.confirmPassword, {
  message: '비밀번호가 일치하지 않습니다.',
  path: ['confirmPassword'],
})

type SignUpFormData = z.infer<typeof signUpSchema>

export function SignUpForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [envError, setEnvError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  })

  // 환경변수 및 개발 모드 체크
  useEffect(() => {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    
    console.log('환경변수 디버그:', { supabaseUrl, supabaseAnonKey })
    
    // 환경변수가 없거나 더미 값인 경우 개발 모드로 안내
    if (!supabaseUrl || !supabaseAnonKey || supabaseUrl.includes('your-') || supabaseAnonKey.includes('your-')) {
      setMessage({
        type: 'success',
        text: '🚀 개발 모드: Supabase 없이도 회원가입 테스트가 가능합니다. 실제 환경에서는 .env.local에 Supabase 설정을 추가해 주세요.'
      })
      setEnvError(null) // 개발 모드에서는 에러로 표시하지 않음
    } else {
      setEnvError(null)
      setMessage(null)
    }
  }, [])

  const onSubmit = async (data: SignUpFormData) => {
    setIsLoading(true)
    setMessage(null)

    try {
      const result = await signUp(data.email, data.password)

      if (result.success) {
        setMessage({
          type: 'success',
          text: result.message || '회원가입이 완료되었습니다.',
        })
        reset()
      } else {
        setMessage({
          type: 'error',
          text: result.error || '회원가입 중 오류가 발생했습니다.',
        })
      }
    } catch (error) {
      console.error('Sign up error:', error)
      setMessage({
        type: 'error',
        text: '회원가입 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl text-center">회원가입</CardTitle>
        <CardDescription className="text-center">
          AI 메모장 서비스에 가입하여 시작하세요
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">이메일</Label>
            <Input
              id="email"
              type="email"
              placeholder="이메일을 입력하세요"
              {...register('email')}
              disabled={isLoading}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">비밀번호</Label>
            <Input
              id="password"
              type="password"
              placeholder="비밀번호를 입력하세요"
              {...register('password')}
              disabled={isLoading}
            />
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">비밀번호 확인</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="비밀번호를 다시 입력하세요"
              {...register('confirmPassword')}
              disabled={isLoading}
            />
            {errors.confirmPassword && (
              <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
            )}
          </div>

          {message && (
            <div
              className={`p-3 rounded-md text-sm ${
                message.type === 'success'
                  ? 'bg-green-50 text-green-700 border border-green-200'
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}
            >
              {message.text}
            </div>
          )}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? '처리 중...' : '회원가입'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
