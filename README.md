# EF App

이벤트 참가자용 모바일 앱 (Capacitor 기반, RN 전환 고려)

## 기술 스택

- **Core**: React 18, TypeScript 5, Vite 6
- **상태 관리**: TanStack Query, Zustand
- **라우팅**: TanStack Router
- **스타일링**: Tailwind CSS (순수 Tailwind, Radix UI 미사용)
- **폼**: React Hook Form, Zod
- **배포**: Capacitor (예정)

## 시작하기

이 프로젝트는 공용 레포(ef-common)를 포함합니다. 클론 후 공용 레포도 함께 클론해야 합니다. (저장소 URL 변경 시 README를 확인하세요.)

**아래 순서대로 진행하세요.**

### 1. 메인 프로젝트 클론

```bash
git clone [appUser 저장소 URL]
cd appUser
```

### 2. 공용 레포 클론 (ef-common)

```bash
git clone -b [branch name] http://dev.fingate.kr:9418/platform/ef/frontend/ef-common.git ef-common
```

- `main` 대신 `develop`, `feature/*` 등 사용 중인 브랜치로 변경 가능합니다.
- 저장소 URL이 변경된 경우 위 URL을 확인 후 수정하세요.

### 3. 실행

```bash
npm install
npm run dev
```

개발 서버: `http://local.fingate.kr:8002`

### 4. ef-common 업데이트

ef-common이 업데이트된 경우:

```bash
cd ef-common
git pull
cd ..
```

## 프로젝트 구조 (Light FSD)

```
appUser/
├── ef-common/        # 공용 레포 (@ef/common)
├── src/
│   ├── core/         ⭐ 플랫폼 추상화 (v1↔v2 전환 핵심)
│   │   └── storage.ts    # localStorage ↔ AsyncStorage
│   ├── features/     # 비즈니스 기능 (도메인별 응집)
│   │   ├── auth/     # 인증 기능
│   │   │   ├── ui/   # UI 컴포넌트 (v2 재작성)
│   │   │   └── model/ # 로직, hooks, stores (v2 재사용) ⭐
│   │   └── events/   # 이벤트 기능
│   ├── shared/       # 공통 레이어
│   │   ├── ui/       # 공통 UI (Button, Input, Modal...)
│   │   ├── api/      # API 클라이언트, crypto
│   │   ├── lib/      # 유틸리티, 타입
│   │   ├── hooks/    # 공통 hooks
│   │   └── config/   # 환경 설정, API 설정
│   ├── app/          # 앱 초기화 (providers, router)
│   └── routes/       # TanStack Router (v2에서 제거 예정)
└── package.json
```

## 주요 특징

### 플랫폼 독립 설계 (core/ 레이어) ⭐

v1(Capacitor) → v2(RN) 전환을 고려한 설계입니다.

```typescript
// ✅ core/ 레이어 사용 - v2에서 재사용 가능
import { authStorage } from '@/core/storage'
await authStorage.setToken(token)

// ❌ 직접 사용 - v2에서 전부 수정 필요
localStorage.setItem('token', token)
```

**v2 전환 시:**
- `core/` 폴더만 교체 → 나머지 코드 수정 불필요
- 소요 시간: 4~6주 (PoC 포함)

### 순수 Tailwind 컴포넌트

Radix UI 없이 순수 Tailwind로 컴포넌트 구현 → RN 전환 시 재작성 용이

```tsx
// ✅ 순수 Tailwind 사용 (v1 전략)
import { Button, Input, Modal } from '@/components/ui'
```

### ef-common 연동 (공용 레포)

공유 패키지에서 API 유틸리티, 타입, Tailwind 프리셋 사용

```tsx
// API 유틸리티
import { API_ERROR_CODES, getErrorMessage, parseApiError } from '@ef/common/api'
import { setPublicKey, encryptWithPublicKey } from '@ef/common/api'

// API 설정 (이 프로젝트에서 래핑)
import { buildApiUrl } from '@/constants/api-config' // => '/app/v1/...'

// 타입
import type { ServerResponse, ApiError } from '@ef/common/types'

// 토큰 (필요시)
import { colors, typography } from '@ef/common/tokens'
```

**Tailwind 프리셋** (`tailwind.config.js`):

```javascript
import efPreset from './ef-common/src/tailwind/preset.js'

export default {
  presets: [efPreset],
  // 프로젝트별 확장
}
```

**ef-common 업데이트**: 프로젝트 루트에서 `cd ef-common && git pull && cd ..`

## 스크립트

| 명령어 | 설명 |
|--------|------|
| `npm run dev` | 개발 서버 |
| `npm run build` | 개발 빌드 |
| `npm run build:prod` | 프로덕션 빌드 |
| `npm run type-check` | 타입 체크 |
| `npm run lint` | 린트 실행 |

## 문서
- [아키텍처 가이드](./docs/ARCHITECTURE.md)
- [컴포넌트 가이드](./docs/COMPONENT-GUIDE.md)
- [셋업 가이드](./docs/SETUP-GUIDE.md)
- [프론트엔드 개발 가이드](./docs/FRONTEND-DEVELOPMENT-GUIDE.md)

## 모바일 전환 로드맵

### v1 (현재): Capacitor + WebView
- 빠른 출시 (React + Tailwind)

### v2 (2~3개월 내): React Native
- 백그라운드 위치 추적 (필수 요구사항)
- 네이티브 성능 최적화
- `core/` 폴더만 교체 → 80~90% 코드 재사용

**전환 시 재사용 가능:**
- ✅ `core/` - 구현만 교체 (인터페이스 동일)
- ✅ `hooks/` - 비즈니스 로직
- ✅ `stores/` - 상태 관리
- ✅ `types/` - 타입 정의
- ✅ `api/client.ts` - API 호출
- ✅ `@ef/common` - 공유 토큰, 타입

**재작성 필요:**
- ❌ `components/ui/` - RN 컴포넌트
- ❌ `routes/` - React Navigation
