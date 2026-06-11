# EF App 프론트엔드 개발 가이드

## 개요

이 문서는 EF App 프론트엔드 개발 시 따라야 할 패턴과 컨벤션을 설명합니다.

## 코드 스타일

### TypeScript

```typescript
// 타입은 명시적으로
interface UserProps {
  id: string
  name: string
  email?: string  // 선택적 속성
}

// 함수 반환 타입 명시
function getUser(id: string): User | null {
  // ...
}

// 제네릭 활용
function useApiData<T>(key: string): T | undefined {
  // ...
}
```

### 컴포넌트

```typescript
// 함수형 컴포넌트 + forwardRef 패턴
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, variant, ...props }, ref) => {
    return (
      <button ref={ref} className={buttonVariants({ variant })} {...props}>
        {children}
      </button>
    )
  }
)
Button.displayName = "Button"
```

### Import 순서

```typescript
// 1. React
import * as React from "react"

// 2. 외부 라이브러리
import { useQuery } from "@tanstack/react-query"
import { useForm } from "react-hook-form"

// 3. 내부 모듈 (절대 경로)
import { Button } from "@/components/ui"
import { useAuth } from "@/hooks/auth"
import { cn } from "@/lib/utils"

// 4. 타입
import type { User } from "@/types"

// 5. 상대 경로 (같은 폴더)
import { helper } from "./utils"
```

## 상태 관리

### 서버 상태 (TanStack Query)

```typescript
// hooks/auth/useUser.ts
export function useUser(userId: string) {
  return useQuery({
    queryKey: ['user', userId],
    queryFn: () => fetchUser(userId),
    staleTime: 5 * 60 * 1000, // 5분
  })
}

// 사용
const { data: user, isLoading, error } = useUser(userId)
```

### 클라이언트 상태 (Zustand)

```typescript
// stores/auth.store.ts
import { create } from 'zustand'

interface AuthState {
  user: User | null
  token: string | null
  setUser: (user: User | null) => void
  setToken: (token: string | null) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
  logout: () => set({ user: null, token: null }),
}))
```

### 상태 분리 원칙

```typescript
// ✅ 서버에서 오는 데이터 → TanStack Query
const { data: events } = useQuery({ queryKey: ['events'] })

// ✅ UI 상태 → Zustand 또는 useState
const [isOpen, setIsOpen] = useState(false)

// ❌ 서버 데이터를 Zustand에 저장하지 않음
// useAuthStore.setState({ events: data }) // 나쁜 예
```

## 폼 처리

### React Hook Form + Zod

```typescript
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

// 스키마 정의
const loginSchema = z.object({
  email: z.string().email('유효한 이메일을 입력하세요'),
  password: z.string().min(8, '8자 이상 입력하세요'),
})

type LoginForm = z.infer<typeof loginSchema>

// 컴포넌트에서 사용
function LoginForm() {
  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = async (data: LoginForm) => {
    // API 호출
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <Input
        {...form.register('email')}
        error={!!form.formState.errors.email}
      />
      {form.formState.errors.email && (
        <FieldError>{form.formState.errors.email.message}</FieldError>
      )}
      {/* ... */}
    </form>
  )
}
```

## API 호출

### API 클라이언트

```typescript
// api/client.ts
import axios from 'axios'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
})

// 인터셉터 설정
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

### API 함수

```typescript
// hooks/auth/useLogin.ts
import { useMutation } from '@tanstack/react-query'
import { apiClient } from '@/api/client'
import type { ServerResponse } from '@ef/common/types'

interface LoginRequest {
  email: string
  password: string
}

interface LoginResponse {
  token: string
  user: User
}

export function useLogin() {
  return useMutation({
    mutationFn: async (data: LoginRequest) => {
      const response = await apiClient.post<ServerResponse<LoginResponse>>(
        '/auth/login',
        data
      )
      return response.data.data
    },
    onSuccess: (data) => {
      // 토큰 저장, 사용자 정보 업데이트
    },
  })
}
```

## 라우팅

### TanStack Router

```typescript
// routes/auth/SignUp.tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/auth/SignUp')({
  component: SignUpPage,
})

function SignUpPage() {
  return <SignUpForm />
}
```

### 라우트 가드

```typescript
// app/router/guards.ts
export function requireAuth() {
  const token = localStorage.getItem('token')
  if (!token) {
    throw redirect({ to: '/auth' })
  }
}

// routes/_authenticated.tsx
export const Route = createFileRoute('/_authenticated')({
  beforeLoad: () => requireAuth(),
})
```

## 스타일링

### Tailwind 클래스 병합

```typescript
import { cn } from '@/lib/utils'

// cn() 함수로 조건부 클래스 적용
<div className={cn(
  "base-class",
  isActive && "active-class",
  className
)} />
```

### 디자인 토큰 사용 (ef-common 프리셋)

Tailwind 설정은 ef-common의 프리셋을 사용합니다. Typography, spacing, colors는 프리셋에 정의되어 있습니다.

```typescript
// CSS 변수 (ef-common variables.css 또는 프로젝트 index.css)
<div className="text-primary bg-background border-border" />

// spacing (ef-common preset: 0~100 → 0~10rem)
<div className="p-16 m-24 gap-8" />  // 1.6rem, 2.4rem, 0.8rem

// typography (text-title-1 ~ text-body-8)
<h1 className="text-title-1">제목</h1>
<p className="text-body-3">본문</p>
```

## 에러 처리

### API 에러 파싱 (ef-common)

```typescript
// ef-common에서 제공 (lib/errorUtils.ts에서 re-export)
import { parseApiError, getApiErrorMessage } from '@ef/common/api'
// 또는: import { parseApiError, getApiErrorMessage } from '@/lib/errorUtils'

try {
  await someApiCall()
} catch (error: unknown) {
  const { code, message } = parseApiError(error, '오류가 발생했습니다.')
  toast.error(message)
}

// 메시지만 필요할 때
const message = getApiErrorMessage(error, '기본 메시지')
```

### API 에러 타입

```typescript
import type { ApiError } from '@ef/common/types'
```

### Toast 알림

```typescript
import { useToast } from '@/hooks/common'
import { getApiErrorMessage } from '@ef/common/api'

function Component() {
  const { toast } = useToast()

  const handleSubmit = async () => {
    try {
      await submitData()
      toast.success('저장되었습니다.')
    } catch (error) {
      toast.error(getApiErrorMessage(error, '저장에 실패했습니다.'))
    }
  }
}
```

## 테스트 (향후)

```typescript
// 컴포넌트 테스트 패턴 (예정)
describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button')).toHaveTextContent('Click me')
  })

  it('handles click', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Click me</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
```

## 성능 최적화

### React.memo

```typescript
// 리렌더링 최적화가 필요한 컴포넌트
const ExpensiveComponent = React.memo(({ data }: Props) => {
  // 복잡한 렌더링 로직
})
```

### useMemo / useCallback

```typescript
// 계산 비용이 큰 값
const sortedItems = useMemo(
  () => items.sort((a, b) => a.name.localeCompare(b.name)),
  [items]
)

// 자식 컴포넌트에 전달하는 콜백
const handleClick = useCallback((id: string) => {
  // ...
}, [dependency])
```

## ef-common 연동

EF App은 `@ef/common`(공용 레포)에서 다음을 사용합니다:

| 용도 | import 경로 | 비고 |
|------|-------------|------|
| API 에러 코드/메시지 | `@ef/common/api` 또는 `@/constants/api` | re-export |
| RSA 암호화 | `@ef/common/api` 또는 `@/api/crypto` | re-export |
| 에러 파싱 | `@ef/common/api` 또는 `@/lib/errorUtils` | re-export |
| API URL 빌더 | `@/constants/api-config`의 `buildApiUrl` | clientType: 'app' 래핑 |
| API 타입 | `@ef/common/types` 또는 `@/types/api` | re-export |
| Tailwind | `tailwind.config.js`의 `presets: [efPreset]` | ef-common preset 사용 |

자세한 내용은 [아키텍처 가이드](./ARCHITECTURE.md)의 "ef-common 연동" 섹션을 참고하세요.

## 참고

- [아키텍처 가이드](./ARCHITECTURE.md)
- [컴포넌트 가이드](./COMPONENT-GUIDE.md)
- [셋업 가이드](./SETUP-GUIDE.md)
- [ef-common README](../../ef-common/README.md)
