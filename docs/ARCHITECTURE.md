# EF App 아키텍처 가이드

## 개요

EF App은 이벤트 참가자용 모바일 앱입니다. Capacitor 기반으로 배포되며, 추후 React Native 전환을 고려한 설계입니다.

## 기술 스택

### Core
| 기술 | 버전 | 용도 |
|------|------|------|
| React | 18.3.1 | UI 라이브러리 |
| TypeScript | 5.9.3 | 타입 안정성 |
| Vite | 6.4.1 | 빌드 도구 |
| Capacitor | - | 네이티브 앱 빌드 (예정) |

### 상태 관리 & 데이터
| 기술 | 용도 |
|------|------|
| TanStack Query | 서버 상태 관리 |
| Zustand | 클라이언트 상태 관리 |
| TanStack Router | 라우팅 |

### 스타일링
| 기술 | 용도 |
|------|------|
| Tailwind CSS | 유틸리티 기반 스타일링 |
| class-variance-authority | 컴포넌트 Variant 관리 |
| tailwind-merge | 클래스 병합 |

### 폼 & 유효성 검사
| 기술 | 용도 |
|------|------|
| React Hook Form | 폼 상태 관리 |
| Zod | 스키마 유효성 검사 |

## 프로젝트 구조

```
ef-app/
├── src/
│   ├── core/                    ⭐ 플랫폼 추상화 (v1↔v2 전환 핵심)
│   │   ├── storage.ts          # localStorage ↔ AsyncStorage 추상화
│   │   ├── navigation.ts       # window.location ↔ React Navigation 추상화
│   │   └── index.ts
│   │
│   ├── features/                ⭐ 비즈니스 기능 (도메인별 응집)
│   │   ├── auth/
│   │   │   ├── ui/             # 인증 UI (v2 재작성)
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── SignUpPage.tsx
│   │   │   │   └── ...
│   │   │   ├── model/          # 로직 (v2 재사용) ⭐
│   │   │   │   ├── useLogin.ts
│   │   │   │   ├── auth.store.ts
│   │   │   │   └── ...
│   │   │   └── index.ts
│   │   └── events/
│   │       ├── ui/
│   │       ├── model/
│   │       └── index.ts
│   │
│   ├── shared/                  # 공통 레이어
│   │   ├── ui/                 # 공통 UI (Button, Input, Modal, Layout...)
│   │   ├── api/                # API 클라이언트, crypto
│   │   ├── lib/                # 유틸리티, 타입
│   │   ├── hooks/              # 공통 hooks
│   │   ├── config/             # 환경 설정, API 설정
│   │   └── index.ts
│   │
│   ├── app/                     # 앱 초기화
│   │   ├── providers/
│   │   └── router/
│   │
│   └── routes/                  # TanStack Router (v2에서 제거 예정)
│
├── docs/                        # 문서
└── public/                      # 정적 파일
```

## 핵심 설계 원칙

### 1. 단계별 모바일 전환 전략 (v1 → v2)

```
📱 v1 (현재): Capacitor + WebView
   - 빠른 출시
   - React + Tailwind 기반

🚀 v2 (2~3개월 내): React Native
   - 백그라운드 위치 추적 (핵심 요구사항)
   - 네이티브 성능
   - 앱스토어 정책 대응
   - core/ 레이어만 교체 → 나머지 재사용
```

### 2. 플랫폼 독립성 (core/ 레이어) ⭐ 가장 중요

```
🔑 core/ - v1↔v2 전환의 핵심
├── storage.ts       # localStorage ↔ AsyncStorage/SecureStore
├── navigation.ts    # window.location ↔ React Navigation
└── (미래) location.ts  # navigator.geolocation ↔ RN Location

v1 (Capacitor) 구현:
  - localStorage 사용
  - window.location 사용

v2 (RN) 전환:
  - 이 폴더만 교체
  - 나머지 코드 수정 불필요
  - 인터페이스 동일 유지
```

**예시:**

```typescript
// ✅ 좋은 예 - core/storage 사용 (v2 재사용 가능)
import { authStorage } from '@/core/storage'
await authStorage.setToken(token)

// ❌ 나쁜 예 - 직접 사용 (v2에서 전부 수정 필요)
localStorage.setItem('token', token)
```

### 3. Light FSD 아키텍처 ⭐ admin과 구조 일관성

```
🎯 Light FSD = FSD 철학 + RN 전환 최적화

features/        # 도메인별 응집
  ├─ ui/        # 플랫폼 종속 (v2 재작성)
  └─ model/     # 플랫폼 독립 (v2 재사용)

shared/          # 공통 레이어
  ├─ ui/        # 공통 컴포넌트 (v2 재작성)
  ├─ api/       # API 클라이언트 (v2 재사용)
  ├─ lib/       # 유틸리티 (v2 재사용)
  ├─ hooks/     # 공통 hooks (v2 재사용)
  └─ config/    # 설정 (v2 재사용)

core/            # 플랫폼 추상화 (구현만 교체)
```

**admin과의 차이:**
- admin: Full FSD (features/entities/shared/widgets)
- app: Light FSD (features/shared/core)
- 이유: 규모 차이 + RN 전환 고려

### 4. 재사용 가능 코드 vs 재작성 코드

```
✅ v2에서 그대로 재사용 가능 (80~90%)
├── features/*/model/   # 비즈니스 로직 (hooks, stores)
├── shared/api/         # API 클라이언트
├── shared/lib/         # 유틸리티, 타입
├── shared/hooks/       # 공통 hooks
└── shared/config/      # 설정

⚠️ v2에서 구현 교체 (인터페이스 유지)
├── core/storage.ts     # localStorage → AsyncStorage
├── core/navigation.ts  # window.location → React Navigation
└── shared/api/crypto.ts # jsencrypt → react-native-rsa-native

❌ v2에서 전면 재작성 (10~20%)
├── features/*/ui/      # UI 컴포넌트 (Web → RN)
├── shared/ui/          # 공통 UI (Web → RN)
└── routes/             # TanStack Router → React Navigation
```

### 4. 순수 Tailwind 컴포넌트 (v1 전략)

Radix UI 등 DOM 종속 라이브러리를 사용하지 않습니다.

**이유:**
- v1: 쉽게 작업 가능
- v2: 어차피 UI는 재작성 → 복잡한 추상화 불필요

```typescript
// ✅ 좋은 예 - 순수 Tailwind (v1 전략)
const Button = ({ children, variant }) => (
  <button className={cn(buttonVariants({ variant }))}>
    {children}
  </button>
)

// ❌ 나쁜 예 - Radix 의존 (불필요한 복잡도)
import * as DialogPrimitive from "@radix-ui/react-dialog"
```

### 5. 상태 분리

```typescript
// 서버 상태 → TanStack Query
const { data } = useQuery({ queryKey: ['events'], queryFn: fetchEvents })

// 클라이언트 상태 → Zustand (core/storage 사용)
const { isOpen, setOpen } = useModalStore()
```

## 폴더별 역할 (Light FSD)

### core/ ⭐ 플랫폼 추상화 레이어 (v1↔v2 전환 핵심)

**v2 전환 시 이 폴더만 교체하면 됩니다.**

```typescript
// core/storage.ts - localStorage ↔ AsyncStorage 추상화
export interface IStorage {
  getItem(key: string): Promise<string | null>
  setItem(key: string, value: string): Promise<void>
  removeItem(key: string): Promise<void>
}

export const storage: IStorage = new WebStorage() // v1
// export const storage: IStorage = new RNStorage() // v2

export const authStorage = {
  getToken: () => storage.getItem('auth-token'),
  setToken: (token: string) => storage.setItem('auth-token', token),
  // ...
}
```

**규칙:**
- ❌ React 컴포넌트/hooks 포함 금지
- ❌ UI 로직 포함 금지
- ✅ 플랫폼 독립 인터페이스만
- ✅ v2 전환 시 구현만 교체

---

### features/ ⭐ 비즈니스 기능 (도메인별 응집)

**각 기능을 도메인별로 모아둔 폴더입니다.**

```
features/
├─ auth/                # 인증 기능
│  ├─ ui/              # UI 컴포넌트 (v2 재작성)
│  │  ├─ LoginForm.tsx
│  │  ├─ SignUpPage.tsx
│  │  └─ ...
│  ├─ model/           # 로직 (v2 재사용) ⭐
│  │  ├─ useLogin.ts
│  │  ├─ auth.store.ts
│  │  └─ ...
│  └─ index.ts
│
└─ events/              # 이벤트 기능
   ├─ ui/
   ├─ model/
   └─ index.ts
```

**규칙:**
- ✅ `ui/` - 화면 컴포넌트만 (v2 재작성)
- ✅ `model/` - hooks, stores, 비즈니스 로직 (v2 재사용)
- ✅ 도메인 응집도 최대화
- ✅ v2 전환 시 `model/` 폴더 복사 → RN 프로젝트

**v2 전환 시:**
```bash
# ui 폴더 삭제
rm -rf features/auth/ui

# model 폴더만 복사
cp -r features/auth/model → RN 프로젝트

# 새로운 RN ui 작성
features/auth/ui/ (RN 컴포넌트)
```

---

### shared/ 공통 레이어

**프로젝트 전체에서 사용하는 공통 코드입니다.**

```
shared/
├─ ui/              # 공통 UI 컴포넌트 (Button, Input, Modal...)
├─ api/             # API 클라이언트, crypto
├─ lib/             # 유틸리티, 타입, 포맷, 검증
├─ hooks/           # 공통 hooks (useAlert, useLoading...)
└─ config/          # 환경 설정, API 설정, 메뉴
```

**ui/ (v2 재작성)**
- Button, Input, Checkbox, Modal 등
- 순수 Tailwind (Radix 미사용)
- Layout 컴포넌트 (AppLayout, Header, BottomNav)
- Providers (Alert, Toast)

**api/ (v2 재사용)**
- `client.ts` - Axios 인스턴스 (core/storage 사용)
- `crypto.ts` - RSA 암호화 (v2에서 react-native-rsa-native로 교체)

**lib/ (v2 재사용)**
- 유틸리티 함수 (format, validation, errorUtils)
- 타입 정의 (api, common, notification, routes)
- 플랫폼 독립 코드만 포함

**hooks/ (v2 대부분 재사용)**
- useAlert, useLoading, useToast
- useCapsLock (Web 전용, v2에서 제거)

**config/ (v2 재사용)**
- env.ts - 환경 변수
- api-config.ts - API 설정 (clientType: 'app')
- menu.ts - 앱 메뉴 구조

## ef-common 연동 (공용 레포)

`@ef/common` 패키지를 **공용 레포**로 사용하여 API 유틸리티, 타입, Tailwind 프리셋을 공유합니다. 프로젝트 내부에 ef-common을 클론하여 사용합니다.

### 구조

```
ef-app/                ← Git 레포
├── ef-common/         ← 공용 레포 (@ef/common)
│   ├── src/
│   │   ├── api/       # API 유틸리티 (에러 코드, 암호화, URL 빌더)
│   │   ├── tokens/    # 디자인 토큰
│   │   ├── types/     # 공유 타입
│   │   ├── tailwind/  # Tailwind 프리셋
│   │   └── styles/    # CSS 변수, 폰트 정의
│   └── package.json
├── src/
├── tailwind.config.js  # presets: [efPreset] 사용
└── package.json
```

### 클론 및 업데이트

```bash
# 클론 (README/SETUP-GUIDE 참고)
git clone -b [branch name] http://dev.fingate.kr:9418/platform/ef/frontend/ef-common.git ef-common

# 업데이트
cd ef-common
git pull
cd ..
```

### 사용 방법

```typescript
// API 유틸리티
import { API_ERROR_CODES, getErrorMessage, parseApiError } from '@ef/common/api'
import { setPublicKey, encryptWithPublicKey } from '@ef/common/api'

// API 설정 (ef-app에서 래핑)
import { buildApiUrl } from '@/constants/api-config' // => '/app/v1/...'

// 타입
import type { ServerResponse, ApiError, PaginatedResponse } from '@ef/common/types'

// 토큰
import { colors, typography } from '@ef/common/tokens'
```

### Tailwind 프리셋 사용

`tailwind.config.js`:
```javascript
import efPreset from './ef-common/src/tailwind/preset.js'

export default {
  presets: [efPreset],
  // 프로젝트별 확장 (safe-area 등)
}
```

## 네이밍 컨벤션

| 대상 | 컨벤션 | 예시 |
|------|--------|------|
| 컴포넌트 | PascalCase | `LoginForm.tsx` |
| 훅 | camelCase (use 접두사) | `useLogin.ts` |
| 스토어 | camelCase (.store 접미사) | `auth.store.ts` |
| 타입 | PascalCase | `User`, `Event` |
| 상수 | SCREAMING_SNAKE_CASE | `API_BASE_URL` |

## 참고
- [컴포넌트 가이드](./COMPONENT-GUIDE.md)
- [셋업 가이드](./SETUP-GUIDE.md)
- [프론트엔드 개발 가이드](./FRONTEND-DEVELOPMENT-GUIDE.md)
