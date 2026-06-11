# EF App 컴포넌트 가이드

## 개요

EF App의 UI 컴포넌트는 **순수 Tailwind CSS** 기반으로 작성됩니다.
Radix UI 등 DOM 종속 라이브러리를 사용하지 않으며, 이는 향후 React Native 전환을 용이하게 합니다.

## 설계 원칙

### 1. Radix UI 미사용

```typescript
// ❌ 사용하지 않음
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"

// ✅ 순수 React + Tailwind
const Checkbox = ({ checked, onChange }) => (
  <input type="checkbox" className="..." checked={checked} onChange={onChange} />
)
```

### 2. class-variance-authority 활용

variant와 size를 체계적으로 관리합니다.

```typescript
import { cva, type VariantProps } from "class-variance-authority"

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md font-medium",
  {
    variants: {
      variant: {
        default: "bg-primary text-white",
        outline: "border border-primary text-primary",
      },
      size: {
        sm: "h-28 px-12 text-body-8",
        default: "h-40 px-16 text-body-3",
        lg: "h-56 px-16 text-title-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
```

### 3. 네이티브 HTML 우선

```typescript
// ✅ 네이티브 HTML 요소 활용
<input type="checkbox" />
<input type="radio" />
<button type="button" />

// 커스텀 스타일링은 CSS로
```

## 사용 가능한 컴포넌트

### 입력 컴포넌트

#### Button
```tsx
import { Button } from '@/components/ui'

<Button variant="default" size="lg">확인</Button>
<Button variant="outline">취소</Button>
<Button loading>처리 중...</Button>
```

**Props:**
- `variant`: `default` | `secondary` | `outline` | `common` | `muted` | `ghost`
- `size`: `sm` | `default` | `lg` | `icon`
- `loading`: 로딩 상태

#### Input
```tsx
import { Input } from '@/components/ui'

<Input type="text" placeholder="이름" />
<Input type="password" />
<Input error />
<Input size="sm" />
```

**Props:**
- `size`: `default` | `sm`
- `error`: 에러 상태
- `clearable`: 클리어 버튼 표시

#### Checkbox
```tsx
import { Checkbox } from '@/components/ui'

<Checkbox checked={checked} onChange={handleChange} />
<Checkbox label="동의합니다" />
```

**Props:**
- `checked`: 체크 상태
- `label`: 라벨 텍스트
- `error`: 에러 상태

#### Switch
```tsx
import { Switch } from '@/components/ui'

<Switch checked={enabled} onChange={setEnabled} />
<Switch label="알림 받기" />
```

#### RadioCardGroup
```tsx
import { RadioCardGroup } from '@/components/ui'

const items = [
  { value: 'male', label: '남성', icon: <MaleIcon /> },
  { value: 'female', label: '여성', icon: <FemaleIcon /> },
]

<RadioCardGroup
  items={items}
  value={gender}
  onChange={setGender}
  columns={2}
/>
```

### 레이아웃 컴포넌트

#### Card
```tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui'

<Card>
  <CardHeader>
    <CardTitle>제목</CardTitle>
  </CardHeader>
  <CardContent>
    내용
  </CardContent>
</Card>
```

#### Tabs
```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui'

<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">탭 1</TabsTrigger>
    <TabsTrigger value="tab2">탭 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">내용 1</TabsContent>
  <TabsContent value="tab2">내용 2</TabsContent>
</Tabs>
```

### 모달 컴포넌트

#### Modal (기본)
```tsx
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from '@/components/ui'

<Modal open={isOpen} onOpenChange={setIsOpen}>
  <ModalContent size="md">
    <ModalHeader>제목</ModalHeader>
    <ModalBody>내용</ModalBody>
    <ModalFooter>
      <Button onClick={() => setIsOpen(false)}>닫기</Button>
    </ModalFooter>
  </ModalContent>
</Modal>
```

#### Popup (간편 모달)
```tsx
import { Popup } from '@/components/ui'

<Popup
  open={isOpen}
  onOpenChange={setIsOpen}
  title="팝업 제목"
  confirmText="확인"
  cancelText="취소"
  onConfirm={handleConfirm}
>
  팝업 내용
</Popup>
```

#### AlertDialog (확인 대화상자)
```tsx
import { 
  AlertDialog, 
  AlertDialogContent, 
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel 
} from '@/components/ui'

<AlertDialog open={isOpen} onOpenChange={setIsOpen}>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>삭제 확인</AlertDialogTitle>
      <AlertDialogDescription>
        정말 삭제하시겠습니까?
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>취소</AlertDialogCancel>
      <AlertDialogAction onClick={handleDelete}>삭제</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

### 피드백 컴포넌트

#### Progress
```tsx
import { Progress } from '@/components/ui'

<Progress value={75} max={100} />
```

#### Badge
```tsx
import { Badge } from '@/components/ui'

<Badge>기본</Badge>
<Badge variant="secondary">보조</Badge>
<Badge variant="destructive">위험</Badge>
```

#### LoadingSpinner
```tsx
import { LoadingSpinner } from '@/components/ui'

<LoadingSpinner />
<LoadingSpinner size="lg" />
```

## 폼 컴포넌트

#### Field (폼 필드 래퍼)
```tsx
import { Field, FieldLabel, FieldError } from '@/components/ui'
import { Input } from '@/components/ui'

<Field>
  <FieldLabel>이메일</FieldLabel>
  <Input type="email" {...register('email')} />
  {errors.email && <FieldError>{errors.email.message}</FieldError>}
</Field>
```

## 새 컴포넌트 작성 가이드

### 1. 파일 생성
```
src/components/ui/new-component.tsx
```

### 2. 기본 구조
```typescript
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const componentVariants = cva(
  // 기본 스타일
  "base-styles",
  {
    variants: {
      variant: { ... },
      size: { ... },
    },
    defaultVariants: { ... },
  }
)

export interface ComponentProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof componentVariants> {
  // 추가 props
}

const Component = React.forwardRef<HTMLDivElement, ComponentProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(componentVariants({ variant, size, className }))}
        {...props}
      />
    )
  }
)
Component.displayName = "Component"

export { Component, componentVariants }
```

### 3. index.ts에 export 추가
```typescript
// src/components/ui/index.ts
export { Component, type ComponentProps } from './new-component'
```

## ef-common 연동

EF App은 `@ef/common` 패키지(공용 레포)를 사용합니다.

- **Tailwind 프리셋**: `tailwind.config.js`에서 `presets: [efPreset]` 사용
- **Typography/Spacing/Colors**: ef-common의 `tailwind/preset.js`에 정의
- **API 유틸리티**: `@ef/common/api` (에러 코드, 암호화, URL 빌더)
- **타입**: `@ef/common/types` (ServerResponse, ApiError 등)

자세한 내용은 [아키텍처 가이드](./ARCHITECTURE.md)의 "ef-common 연동" 섹션을 참고하세요.

## RN 전환 시 고려사항

현재 컴포넌트들은 다음 방식으로 RN 전환이 가능합니다:

| Web | RN 전환 |
|-----|---------|
| `<button>` | `<Pressable>` |
| `<input>` | `<TextInput>` |
| `<div>` | `<View>` |
| Tailwind CSS | NativeWind |
| `cn()` 함수 | 그대로 사용 가능 |
| cva() | 그대로 사용 가능 |

Tailwind 클래스 대부분이 NativeWind에서 지원되므로, 전환 비용이 최소화됩니다.

## 참고 문서

- [아키텍처 가이드](./ARCHITECTURE.md)
- [셋업 가이드](./SETUP-GUIDE.md)
- [프론트엔드 개발 가이드](./FRONTEND-DEVELOPMENT-GUIDE.md)
- [ef-common README](../../ef-common/README.md) - 공유 API, Tailwind 프리셋
