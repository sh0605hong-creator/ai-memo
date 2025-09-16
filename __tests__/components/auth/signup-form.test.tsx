// __tests__/components/auth/signup-form.test.tsx
// 회원가입 폼 컴포넌트의 단위 테스트
// 폼 유효성 검사, 사용자 상호작용, 에러 처리 등을 테스트
// 관련 파일: components/auth/signup-form.tsx, lib/auth/actions.ts

import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SignUpForm } from '@/components/auth/signup-form'
import * as authActions from '@/lib/auth/actions'

// 서버 액션 목킹
jest.mock('@/lib/auth/actions', () => ({
  signUp: jest.fn(),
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

const mockSignUp = authActions.signUp as jest.MockedFunction<typeof authActions.signUp>

describe('SignUpForm', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('폼이 올바르게 렌더링되어야 한다', () => {
    render(<SignUpForm />)
    
    expect(screen.getByRole('heading', { name: '회원가입' })).toBeInTheDocument()
    expect(screen.getByLabelText('이메일')).toBeInTheDocument()
    expect(screen.getByLabelText('비밀번호')).toBeInTheDocument()
    expect(screen.getByLabelText('비밀번호 확인')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '회원가입' })).toBeInTheDocument()
  })

  it('폼 필드들이 올바르게 작동해야 한다', async () => {
    const user = userEvent.setup()
    render(<SignUpForm />)
    
    const emailInput = screen.getByLabelText('이메일')
    const passwordInput = screen.getByLabelText('비밀번호')
    const confirmPasswordInput = screen.getByLabelText('비밀번호 확인')
    
    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'Password123')
    await user.type(confirmPasswordInput, 'Password123')
    
    expect(emailInput).toHaveValue('test@example.com')
    expect(passwordInput).toHaveValue('Password123')
    expect(confirmPasswordInput).toHaveValue('Password123')
  })

  it('성공적인 회원가입 시 성공 메시지가 표시되어야 한다', async () => {
    const user = userEvent.setup()
    mockSignUp.mockResolvedValue({
      success: true,
      message: '회원가입이 완료되었습니다.',
    })
    
    render(<SignUpForm />)
    
    const emailInput = screen.getByLabelText('이메일')
    const passwordInput = screen.getByLabelText('비밀번호')
    const confirmPasswordInput = screen.getByLabelText('비밀번호 확인')
    const submitButton = screen.getByRole('button', { name: '회원가입' })
    
    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'Password123')
    await user.type(confirmPasswordInput, 'Password123')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('회원가입이 완료되었습니다.')).toBeInTheDocument()
    })
  })

  it('회원가입 실패 시 에러 메시지가 표시되어야 한다', async () => {
    const user = userEvent.setup()
    mockSignUp.mockResolvedValue({
      success: false,
      error: '이미 등록된 이메일 주소입니다.',
    })
    
    render(<SignUpForm />)
    
    const emailInput = screen.getByLabelText('이메일')
    const passwordInput = screen.getByLabelText('비밀번호')
    const confirmPasswordInput = screen.getByLabelText('비밀번호 확인')
    const submitButton = screen.getByRole('button', { name: '회원가입' })
    
    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'Password123')
    await user.type(confirmPasswordInput, 'Password123')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('이미 등록된 이메일 주소입니다.')).toBeInTheDocument()
    })
  })

  it('로딩 중에는 버튼이 비활성화되어야 한다', async () => {
    const user = userEvent.setup()
    // 로딩 상태를 시뮬레이션하기 위해 pending promise 반환
    mockSignUp.mockImplementation(() => new Promise(() => {}))
    
    render(<SignUpForm />)
    
    const emailInput = screen.getByLabelText('이메일')
    const passwordInput = screen.getByLabelText('비밀번호')
    const confirmPasswordInput = screen.getByLabelText('비밀번호 확인')
    const submitButton = screen.getByRole('button', { name: '회원가입' })
    
    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'Password123')
    await user.type(confirmPasswordInput, 'Password123')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByRole('button', { name: '처리 중...' })).toBeDisabled()
    })
  })
})
