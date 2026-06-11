# EF App 셋업 가이드

## 사전 요구사항

- Node.js 22.x (Volta 권장)
- npm 10.x 이상

## 설치

ef-app(appUser)은 **단일 레포**로 관리됩니다. ef-common은 공용 레포로, 프로젝트 내부에 클론하여 사용하며 TypeScript paths와 Vite alias로 연결됩니다.

### 1. 메인 프로젝트 클론

```bash
git clone [appUser 저장소 URL]
cd appUser
```

### 2. 공용 레포 클론 (ef-common)

저장소 URL 변경 여부는 README 또는 본 가이드를 확인하세요.

```bash
git clone -b [branch name] http://dev.fingate.kr:9418/platform/ef/frontend/ef-common.git ef-common
```

- `main` 대신 `develop`, `feature/*` 등 사용 중인 브랜치명으로 변경 가능합니다.

### 3. 실행

```bash
npm install
npm run dev
```

### 4. ef-common 업데이트

ef-common이 업데이트된 경우:

```bash
cd ef-common
git pull
cd ..
```

## 개발 서버

```bash
npm run dev
```

개발 서버: `http://local.fingate.kr:8002`

## 환경 변수

### 파일 구조
```
ef-app/
├── .env           # 기본 환경변수
├── .env.dev       # 개발 환경
└── .env.prod      # 프로덕션 환경
```

### 주요 변수
```bash
# .env.dev
VITE_API_BASE_URL=http://localhost:9999
VITE_APP_ENV=development
```

## 빌드

### 개발 빌드
```bash
npm run build
```

### 프로덕션 빌드
```bash
npm run build:prod
```

빌드 결과물: `dist/web/`

## 스크립트

| 스크립트 | 설명 |
|----------|------|
| `dev` | 개발 서버 시작 |
| `build` | 개발 빌드 |
| `build:prod` | 프로덕션 빌드 |
| `type-check` | TypeScript 타입 검사 |
| `lint` | ESLint 실행 |
| `preview` | 빌드 결과 미리보기 |

## ef-common 연동 (공용 레포)

`@ef/common` 패키지는 프로젝트 내부의 `ef-common` 폴더를 사용합니다.

### 구조

```
ef-app/
├── ef-common/         ← 공용 레포 (@ef/common)
│   ├── src/
│   │   ├── api/       # API 유틸리티 (에러 코드, 암호화, URL 빌더)
│   │   ├── tokens/    # 디자인 토큰
│   │   ├── types/     # 공유 타입
│   │   ├── tailwind/  # Tailwind 프리셋
│   │   └── styles/    # CSS 변수, 폰트 정의
│   └── package.json
├── src/
├── tailwind.config.js # presets: [efPreset] 사용
└── package.json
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

### Tailwind 프리셋

`tailwind.config.js`에서 ef-common 프리셋을 사용합니다:

```javascript
import efPreset from './ef-common/src/tailwind/preset.js'

export default {
  presets: [efPreset],
  // 프로젝트별 확장 (safe-area 등)
}
```

## 트러블슈팅

### ef-common 폴더 없음 / 버전 맞지 않음

```bash
# ef-common이 없거나 다시 받고 싶을 때 (프로젝트 루트에서)
# 기존 폴더가 있으면 삭제 후
git clone -b [branch name] http://dev.fingate.kr:9418/platform/ef/frontend/ef-common.git ef-common
```

### 의존성 설치 오류

```bash
# node_modules 삭제 후 재설치
rm -rf node_modules package-lock.json
npm install
```

### 타입 오류

```bash
# 타입 체크
npm run type-check

# VSCode 재시작 또는 TS 서버 재시작
# Cmd/Ctrl + Shift + P → "TypeScript: Restart TS Server"
```

### Vite 캐시 문제

```bash
# Vite 캐시 삭제
rm -rf node_modules/.vite
npm run dev
```

## Capacitor 설정 (예정)

Capacitor 연동 시 추가될 내용:

```bash
# Capacitor 초기화
npx cap init

# 플랫폼 추가
npx cap add ios
npx cap add android

# 빌드 후 동기화
npm run build
npx cap sync

# 네이티브 IDE 열기
npx cap open ios
npx cap open android
```

## 참고

- [아키텍처 가이드](./ARCHITECTURE.md)
- [컴포넌트 가이드](./COMPONENT-GUIDE.md)
- [프론트엔드 개발 가이드](./FRONTEND-DEVELOPMENT-GUIDE.md)
