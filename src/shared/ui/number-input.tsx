import * as React from "react"
import { Input, type InputProps } from "./input"

export type NumberInputType =
  | "default"  // 기본 숫자 (type 생략 시, 포맷 없음, 옵션으로 제어)
  | "money"    // 금액 (소수 + 포맷 강제)
  | "tel"      // 전화번호 (하이픈 + 11자리 제한)

export interface NumberInputProps
  extends Omit<InputProps, "type" | "onChange" | "value"> {
  value: string
  onChange: (value: string) => void
  type?: NumberInputType  // 타입 기반 제어 (기본: "default")
  // default 타입 전용 옵션 (type="money" | "tel"일 때는 무시됨)
  allowDecimal?: boolean   // 소수점 허용 (default 타입 전용)
  allowNegative?: boolean  // 음수 허용 (default 타입 전용, 기본값: true)
  // 하위 호환성을 위한 옵션 (일반적으로 사용하지 않음)
  allowHyphen?: boolean
  formatCurrency?: boolean
  groupSize?: number  // 콤마 간격 (기본: 3, 한국/미국 표준)
  min?: number
  max?: number
}

/**
 * 숫자만 입력 가능한 Input 컴포넌트
 * type prop으로 모든 숫자 입력 케이스를 제어
 * 
 * @example
 * // 기본 숫자 (type 생략 시, 포맷 없음, 음수 허용)
 * <NumberInput 
 *   value={value} 
 *   onChange={setValue}
 * />
 * 
 * // 소수점 허용
 * <NumberInput 
 *   value={value} 
 *   onChange={setValue}
 *   allowDecimal
 * />
 * 
 * // 가격 입력 (소수 + 포맷 강제)
 * <NumberInput 
 *   type="money"
 *   value={value} 
 *   onChange={setValue}
 * />
 * 
 * // 전화번호 (하이픈 + 11자리 제한)
 * <NumberInput 
 *   type="tel"
 *   value={value} 
 *   onChange={setValue}
 * />
 */
/**
 * type별 기본 UX 설정 타입
 * (도메인 의미 없음, UI 제약만 정의)
 */
type NumberInputConfig = {
  allowDecimal: boolean
  allowNegative: boolean
  allowHyphen: boolean
  formatCurrency: boolean
  groupSize: number
}

/**
 * 전화번호 최대 자리수 (하이픈 제외 숫자 기준)
 */
const MAX_TEL_DIGITS = 11

/**
 * tel 타입 입력 차단 여부 판단
 * 
 * @param prevValue 이전 값
 * @param nextValue 정규화된 새 값
 * @returns 입력을 차단해야 하면 true
 * 
 * 차단 조건:
 * - 숫자 11자리 초과
 * - 숫자 11자리 도달 후, 숫자가 추가되지 않는 입력(하이픈 포함)
 * 
 * 허용 조건:
 * - 백스페이스 (숫자 개수 감소)
 * - 중간 수정 (숫자 개수 변화)
 */
const shouldBlockTelInput = (
  prevValue: string,
  nextValue: string
): boolean => {
  const prevDigits = prevValue.replace(/-/g, "")
  const nextDigits = nextValue.replace(/-/g, "")

  // 숫자 11자리 초과 시 차단
  if (nextDigits.length > MAX_TEL_DIGITS) {
    return true
  }

  // 숫자 11자리 도달 후, 숫자가 추가되지 않는 입력(하이픈 포함) 차단
  if (nextDigits.length >= MAX_TEL_DIGITS && nextDigits === prevDigits) {
    return true
  }

  return false
}

/**
 * type별 기본 UX 설정
 * 
 * - default: 기본 숫자 (type 생략 시, 포맷 없음, 음수 허용, 옵션으로 제어)
 * - money: 가격 입력 (소수 + 포맷 강제 + 음수 허용)
 * - tel: 전화번호 (하이픈 허용, 숫자 기준 11자리 제한)
 */
const getTypeConfig = (type: NumberInputType): NumberInputConfig => {
  switch (type) {
    case "default":
      // 기본 숫자: 포맷 없음, 음수 허용, 소수 허용
      return { 
        allowDecimal: true,   // 기본 소수 허용
        allowNegative: true, 
        allowHyphen: false, 
        formatCurrency: false,
        groupSize: 3  // 사용되지 않지만 일관성을 위해
      }
    case "money":
      // 가격 입력: 소수점 + 3자리 그룹 포맷 + 음수 허용 (강제)
      return { 
        allowDecimal: true, 
        allowNegative: true, 
        allowHyphen: false, 
        formatCurrency: true,
        groupSize: 3
      }
    case "tel":
      // 전화번호: 하이픈 허용, 숫자 기준 11자리 제한 (강제)
      return { 
        allowDecimal: false, 
        allowNegative: false, 
        allowHyphen: false, 
        formatCurrency: false,
        groupSize: 3
      }
    default:
      // 기본값: default와 동일
      return { 
        allowDecimal: true,   // 기본 소수 허용
        allowNegative: true, 
        allowHyphen: false, 
        formatCurrency: false,
        groupSize: 3
      }
  }
}

/**
 * 숫자 입력값 정규화 함수
 * 입력 중 포맷/문자만 제어 (min/max는 onBlur에서 처리)
 */
export const normalizeNumberInput = (
  inputValue: string,
  allowDecimal: boolean,
  allowNegative: boolean,
  allowHyphen: boolean
): string => {
  // 빈 문자열 허용
  if (inputValue === "") {
    return ""
  }

  // 허용된 문자만 필터링
  // allowNegative를 고려하여 -도 허용 문자에 포함
  const allowedChars = allowHyphen
    ? "[^0-9\\-]"  // tel: 숫자 + 하이픈만
    : allowDecimal
      ? allowNegative
        ? "[^0-9.\\-]"  // decimal + 음수: 숫자 + 소수점 + 마이너스
        : "[^0-9.]"     // decimal: 숫자 + 소수점
      : allowNegative
        ? "[^0-9\\-]"   // 음수 허용: 숫자 + 마이너스
        : "[^0-9]"      // 기본: 숫자만
  let filtered = inputValue.replace(new RegExp(allowedChars, "g"), "")

  // 음수 허용하지 않으면 마이너스(음수 기호)만 제거 (하이픈은 유지)
  if (!allowNegative) {
    if (allowHyphen) {
      // 하이픈 허용 시: 맨 앞의 마이너스(음수 기호)만 제거, 중간 하이픈은 유지
      // 예: "-010-1234" -> "010-1234" (맨 앞 마이너스만 제거)
      filtered = filtered.replace(/^-/, "")
    } else {
      // 하이픈 미허용 시: 모든 마이너스/하이픈 제거
    filtered = filtered.replace(/-/g, "")
    }
  } else {
    // 음수 허용 시: 마이너스는 맨 앞에만 허용 (중간/뒤의 마이너스 제거)
    // 하이픈은 그대로 유지
    // 예: "010-1234-5678" -> "010-1234-5678" (하이픈 유지)
    // 예: "-010-1234" -> "-010-1234" (맨 앞 마이너스 유지)
    // 예: "010--1234" -> "010-1234" (중간 마이너스 제거)
    filtered = filtered.replace(/(?!^)-/g, "")
  }

  // 소수점 허용하지 않으면 소수점 제거
  if (!allowDecimal) {
    filtered = filtered.replace(/\./g, "")
  } else {
    // 소수점 허용 시: 소수점은 하나만 허용
    const [integerPart, ...decimalParts] = filtered.split(".")
    if (decimalParts.length > 0) {
      // 첫 번째 소수점 이후의 모든 소수점 제거
      filtered = `${integerPart}.${decimalParts.join("").replace(/\./g, "")}`
    }
  }

  // 하이픈 허용 시: 하이픈은 구분자이므로 연속 하이픈 제거
  // 입력 중에는 맨 앞/뒤 하이픈도 허용 (onBlur에서 정리)
  // 하이픈 미허용 시: 하이픈 제거 (이미 위에서 필터링됨)
  if (allowHyphen) {
    // 연속 하이픈을 하나로 압축 (구분자이므로 연속 허용 안 함)
    // 예: "010--1234" -> "010-1234", "010---1234" -> "010-1234"
    filtered = filtered.replace(/-+/g, "-")
  }
  // 주의: 맨 앞/뒤 하이픈 제거는 onBlur에서 처리

  // "-." 또는 "." 만 있는 경우 방지 (단독 "-"는 허용, 음수 입력 중 상태)
  if (filtered === "-." || filtered === ".") {
    return ""
  }

  return filtered
}

/**
 * 천 단위 구분자로 숫자 포맷팅
 * @example "1234567.89" -> "1,234,567.89"
 */
const formatCurrency = (
  value: string,
  groupSize: number
): string => {
  if (value === "" || value === "-" || value === ".") {
    return value
  }

  // 음수 처리
  const isNegative = value.startsWith("-")
  const absValue = isNegative ? value.slice(1) : value

  // 소수점 분리
  const [integerPart, decimalPart] = absValue.split(".")

  // 정수 부분에 콤마 추가
  const formattedInteger = integerPart.replace(
    new RegExp(`\\B(?=(\\d{${groupSize}})+(?!\\d))`, "g"),
    ","
  )

  // 소수점이 있으면 추가
  const formatted = decimalPart !== undefined
    ? `${formattedInteger}.${decimalPart}`
    : formattedInteger

  // 음수면 마이너스 추가
  return isNegative ? `-${formatted}` : formatted
}

/**
 * 포맷된 문자열에서 숫자만 추출
 * @example "1,234,567.89" -> "1234567.89"
 */
const parseCurrency = (formatted: string): string => {
  return formatted.replace(/,/g, "")
}

export const NumberInput = React.memo(
  React.forwardRef<HTMLInputElement, NumberInputProps>(
    (
      {
        value,
        onChange,
        type = "default",
        // 하위 호환성을 위한 개별 옵션 (type이 우선)
        allowDecimal: allowDecimalProp,
        allowNegative: allowNegativeProp,
        allowHyphen: allowHyphenProp,
        formatCurrency: formatCurrencyProp,
        groupSize: groupSizeProp,
        min,
        max,
        onBlur,
        ...props
      },
      ref
    ) => {
      const inputRef = React.useRef<HTMLInputElement>(null)

      React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement)

      // type 기반 설정 (개별 prop이 있으면 우선 적용)
      const typeConfig = React.useMemo(() => getTypeConfig(type), [type])
      
      // money/tel 타입은 강제 정책 적용, default 타입은 옵션으로 제어
      const allowDecimal = type === "money" 
        ? true  // money는 소수 강제
        : type === "tel"
          ? false  // tel은 소수 강제 제외
          : (allowDecimalProp ?? typeConfig.allowDecimal)  // default는 옵션
      
      const allowNegative = type === "money"
        ? true  // money는 음수 강제
        : type === "tel"
          ? false  // tel은 음수 강제 제외
          : (allowNegativeProp ?? typeConfig.allowNegative)  // default는 옵션 (기본값: true)
      
      // allowHyphen: prop 우선, 없으면 typeConfig, 없으면 기본값 false
      const allowHyphen = allowHyphenProp ?? typeConfig.allowHyphen ?? false
      
      const enableCurrencyFormat = type === "money"
        ? true  // money는 포맷 강제
        : (formatCurrencyProp ?? typeConfig.formatCurrency)  // 나머지는 옵션
      
      const groupSize = groupSizeProp ?? typeConfig.groupSize

      // 실제값을 포맷된 값으로 변환 (표시용)
      const formattedValue = React.useMemo(() => {
        if (!enableCurrencyFormat) {
          return value
        }
        if (value === "" || value === "-" || value === ".") {
          return value
        }
        return formatCurrency(value, groupSize)
      }, [value, enableCurrencyFormat, groupSize])

      // 입력 중: 포맷/문자만 제어 (min/max는 onBlur에서 처리)
      const handleChange = React.useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
          const inputValue = e.target.value

          // 포맷 제거 (콤마 제거)
          const unformatted = enableCurrencyFormat ? parseCurrency(inputValue) : inputValue

          // 숫자 정규화
          let normalized = normalizeNumberInput(
            unformatted,
            allowDecimal,
            allowNegative,
            allowHyphen
          )

          // money 타입: 앞자리 0 제거 (010 -> 10, -010 -> -10, 단 0.xxx는 허용)
          if (type === "money") {
            const isNegative = normalized.startsWith("-")
            const raw = isNegative ? normalized.slice(1) : normalized

            if (raw.length > 1 && raw.startsWith("0") && raw[1] !== ".") {
              // "0"으로 시작하지만 "0."이 아닌 경우 (예: "010", "0123", "-010")
              // 앞자리 0 제거
              const cleaned = raw.replace(/^0+/, "") || "0"
              normalized = isNegative ? `-${cleaned}` : cleaned
            }
          }

          // tel 타입: 숫자 기준 11자리 제한 (하이픈 제외)
          if (type === "tel" && shouldBlockTelInput(value, normalized)) {
            // 입력 자체를 차단 (slice 대신 return으로 UX 안정적)
            return
          }

          // 실제값 업데이트 (콤마 없음)
          onChange(normalized)
        },
        [type, onChange, allowDecimal, allowNegative, allowHyphen, enableCurrencyFormat, value]
      )

      // 입력 종료 시: 하이픈 정리 + min/max 보정
      const handleBlur = React.useCallback(
        (e: React.FocusEvent<HTMLInputElement>) => {
          // 원본 onBlur 호출
          onBlur?.(e)

          let correctedValue = value

          // tel 타입: parseFloat 사용하지 않음 (전화번호는 숫자 값이 아님)
          if (type === "tel") {
            // 하이픈 허용 시: 끝 하이픈 제거 (입력 중 상태 정리)
            if (allowHyphen && correctedValue.endsWith("-")) {
              correctedValue = correctedValue.replace(/-+$/, "")
            }
            // 값이 변경된 경우에만 onChange 호출
            if (correctedValue !== value) {
              onChange(correctedValue)
            }
            return
          }

          // 하이픈 허용 시: 끝 하이픈 제거 (입력 중 상태 정리)
          if (allowHyphen && correctedValue.endsWith("-")) {
            correctedValue = correctedValue.replace(/-+$/, "")
          }

          // 빈 값이거나 불완전한 값은 보정하지 않음
          if (correctedValue === "" || correctedValue === "-") {
            if (correctedValue !== value) {
              onChange(correctedValue)
            }
            return
          }

          // 소수점 정규화: -.2 → -0.2, .2 → 0.2, -. → -0., . → 0.
          if (allowDecimal) {
            // -. 로 시작하는 경우 (예: -.2, -.)
            if (correctedValue.startsWith("-.")) {
              correctedValue = correctedValue.replace("-.", "-0.")
            }
            // . 로 시작하는 경우 (예: .2, .)
            else if (correctedValue.startsWith(".")) {
              correctedValue = "0" + correctedValue
            }
          }

          const numValue = parseFloat(correctedValue)
          if (isNaN(numValue)) {
            if (correctedValue !== value) {
              onChange(correctedValue)
            }
            return
          }

          // min/max 보정
          if (min !== undefined && numValue < min) {
            correctedValue = String(min)
          } else if (max !== undefined && numValue > max) {
            correctedValue = String(max)
          }

          // 값이 변경된 경우에만 onChange 호출
          if (correctedValue !== value) {
            onChange(correctedValue)
          }
        },
        [type, value, onChange, min, max, onBlur, allowHyphen]
      )

      // pattern: 실제 필터링 로직과 HTML 힌트 일치
      const pattern = React.useMemo(() => {
        if (enableCurrencyFormat) {
          return allowDecimal
            ? allowNegative
              ? "[0-9.,-]*"
              : "[0-9.,]*"
            : allowNegative
              ? "[0-9,-]*"
              : "[0-9,]*"
        }
        if (allowHyphen) {
          // tel 타입: 하이픈만 허용 (소수점 제외)
          return allowNegative
            ? "[0-9\\-]*"
            : "[0-9\\-]*"
        }
        return allowDecimal
        ? allowNegative
          ? "[0-9.-]*"
          : "[0-9.]*"
        : allowNegative
          ? "[0-9-]*"
          : "[0-9]*"
      }, [enableCurrencyFormat, allowDecimal, allowNegative, allowHyphen])

      // inputMode: 소수 허용 시 decimal이 iOS에서 더 정확한 키보드 제공
      // 전화번호(하이픈 허용) 시 tel 모드 사용
      const inputMode = React.useMemo(() => {
        if (type === "tel") return "tel"
        if (allowDecimal) return "decimal"
        return "numeric"
      }, [type, allowDecimal])

      // 표시할 값 (천 단위 포맷팅이 활성화된 경우 포맷된 값 사용)
      const displayValue = enableCurrencyFormat ? formattedValue : value

      return (
        <Input
          {...props}
          ref={inputRef}
          type="text"
          inputMode={inputMode}
          pattern={pattern}
          value={displayValue}
          onChange={handleChange}
          onBlur={handleBlur}
        />
      )
    }
  )
)

NumberInput.displayName = "NumberInput"