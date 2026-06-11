import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"
import { cn } from "@/shared/lib/utils"
import { CapsLockWarning } from "./caps-lock-warning"

const inputVariants = cva(
  [
    "flex w-full border bg-background transition-colors",
    "ring-offset-background focus-visible:outline-none",
    "placeholder:text-disabled-foreground",
    "disabled:cursor-not-allowed disabled:bg-disabled disabled:text-disabled-foreground",
  ],
  {
    variants: {
      size: {
        default: "h-56 rounded-lg text-body-1 px-24 py-14",
        sm: "h-40 rounded-sm text-body-4 px-16 py-10",
      },
      error: {
        false: "border-input focus-visible:border-primary-gradient focus-visible:ring-0",
        true: "border-destructive focus-visible:border-destructive focus-visible:ring-0",
      },
    },
    compoundVariants: [
      {
        size: "default",
        error: false,
        class: "focus-visible:px-23 focus-visible:py-13",
      },
      {
        size: "sm",
        error: false,
        class: "focus-visible:px-15 focus-visible:py-9",
      },
    ],
    defaultVariants: {
      size: "default",

      error: false,
    },
  }
)

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
      clearable?: boolean
      startIcon?: React.ReactNode
      endIcon?: React.ReactNode
      showCapsLockWarning?: boolean
    }

const Input = React.memo(
  React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, error, readOnly, value, onChange, disabled, size, autoComplete, clearable, startIcon, endIcon, showCapsLockWarning = true, onFocus, onBlur, ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false)
    const [isFocused, setIsFocused] = React.useState(false)
    const internalRef = React.useRef<HTMLInputElement>(null)
    const [file, setFile] = React.useState<File | null>(null)

    React.useImperativeHandle(ref, () => internalRef.current as HTMLInputElement)

    
    const isPassword = type === "password"
    const isFile = type === "file"
    const inputType = isPassword && showPassword ? "text" : type
    const hasError = error ?? (props["aria-invalid"] === true || props["aria-invalid"] === "true")
    const hasValue = String(value || "").length > 0
    // clearable이 명시되지 않았으면, password가 아닌 일반 input에서는 자동으로 활성화
    const shouldShowClearable = clearable !== undefined ? clearable : !isPassword && !readOnly
    const showClearButton = hasValue && !disabled && shouldShowClearable
    const showPasswordToggle = isPassword && !readOnly && !disabled
    const hasMultipleButtons = showClearButton && showPasswordToggle
    const hasStartIcon = !!startIcon
    const hasEndIcon = !!endIcon
    const hasRightButtons = showClearButton || showPasswordToggle || hasEndIcon

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      // readOnly일 때는 focus가 들어가면 즉시 blur
      if (readOnly) {
        e.target.blur()
        return
      }
      setIsFocused(true)
      onFocus?.(e)
    }

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false)
      onBlur?.(e)
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const selected = e.target.files?.[0] ?? null
      setFile(selected)
      onChange?.(e)
    }

    const handleClearFile = () => {
      const input = internalRef.current
      if (input) {
        input.value = ""
        setFile(null)
        input.dispatchEvent(new Event("change", { bubbles: true }))
      }
    }

    const handleClear = () => {
      const input = internalRef.current
      if (input && onChange) {
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
          window.HTMLInputElement.prototype,
          'value'
        )?.set
        
        if (nativeInputValueSetter) {
          nativeInputValueSetter.call(input, '')
          input.dispatchEvent(new Event('input', { bubbles: true }))
        }
        
        onChange({ target: input, currentTarget: input } as React.ChangeEvent<HTMLInputElement>)
        input.focus()
      }
    }

    const finalAutoComplete = autoComplete || (isPassword ? "current-password" : undefined)

    if (isFile) {
      return (
        <div className="relative">
          {/* 실제 file input (숨김) */}
          <input
            ref={internalRef}
            type="file"
            className="hidden"
            onChange={handleFileChange}
            disabled={disabled}
            {...props}
          />
    
          {/* 파일 없을 때 UI */}
          {!file && (
            <div
              onClick={() => internalRef.current?.click()}
              className="flex flex-col items-center justify-center gap-16 p-58 bg-disabled rounded-lg"
            >
              <img src="/images/common/icon_upload.svg" alt="파일 업로드" className="w-48 h-48" />
              <p className="text-body-5 text-gray-3">파일을 드래그하거나 클릭하여 업로드해 주세요.</p>
            </div>
          )}
    
          {/* 파일 있을 때 UI (Input 형태) */}
          {file && (
            <div className="relative">
              <input
                type="text"
                readOnly
                value={file.name}
                className={cn(
                  inputVariants({ error: hasError, size }),
                  "pr-56 pl-52"
                )}
              />
              <img 
                src="/images/icons/icon_file.svg" 
                alt="파일 아이콘" 
                className="absolute top-16 left-20" 
              />

              <div
                className={cn(
                  "absolute top-1/2 -translate-y-1/2 flex items-center text-muted-foreground",
                  size === "sm" ? "left-16" : "left-[2.4rem]"
                )}
              >
              </div>
              {/* X 버튼 */}
              <div className="absolute top-1/2 right-[2.4rem] -translate-y-1/2">
                <button
                  type="button"
                  onClick={handleClearFile}
                  className="flex items-center justify-center w-24 h-24 rounded-full bg-point-gray hover:bg-point-gray/80 transition-colors"
                >
                  <X className="w-16 h-16 text-white" />
                </button>
              </div>
            </div>
          )}
        </div>
      )
    }

    return (
      <div className="grow">
        <div className="relative">
          <input
            type={inputType}  
            className={cn(
              inputVariants({ error: hasError, size }),
              readOnly && [
                "bg-muted cursor-default focus-visible:ring-0",
                size === "sm" ? "focus-visible:px-16 focus-visible:py-10" : "focus-visible:px-24 focus-visible:py-14"
              ],
              hasMultipleButtons && (size === "sm" ? "pr-64" : "pr-80"),
              !hasMultipleButtons && (showClearButton || showPasswordToggle) && (size === "sm" ? "pr-40" : "pr-56"),
              hasStartIcon && (size === "sm" ? "pl-40" : "pl-52"),
              hasRightButtons && (size === "sm" ? "pr-70" : "pr-92"),
              !hasRightButtons && (showClearButton || showPasswordToggle) && (size === "sm" ? "pr-40" : "pr-56"),
              isPassword && "pr-56",
              className
            )}
            ref={internalRef}
            readOnly={readOnly}
            disabled={disabled}
            tabIndex={readOnly ? -1 : undefined}
            value={value}
            onChange={onChange}
            autoComplete={finalAutoComplete}
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...props}
          />
          {(showPasswordToggle || showClearButton || hasEndIcon) && (
            <div className={cn(
              "absolute top-1/2 -translate-y-1/2 flex items-center gap-8",
              size === "sm" ? "right-16" : "right-[2.4rem]"
            )}>
              
              {showPasswordToggle && (
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPassword ? "비밀번호 숨기기" : "비밀번호 보기"}
                  tabIndex={-1}
                >
                  <img 
                    src={!showPassword ? "/images/common/icon_input_eye_off.svg" : "/images/common/icon_input_eye.svg"} 
                    alt={!showPassword ? "비밀번호 숨기기" : "비밀번호 보기"}
                    className="w-24 h-24"
                  />
                </button>
              )}
              {showClearButton && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="flex items-center justify-center w-24 h-24 rounded-full bg-point-gray hover:bg-point-gray/80 transition-colors"
                  aria-label="Clear input"
                  tabIndex={-1}
                >
                  <X className="w-16 h-16 text-white" />
                </button>
              )}
              {hasEndIcon && (
                <div className="flex items-center justify-center">
                  {endIcon}
                </div>
              )}
            </div>
          )}
          {hasStartIcon && (
            <div className={cn(
              "absolute top-1/2 -translate-y-1/2 flex items-center",
              size === "sm" ? "left-16" : "left-[2.4rem]"
            )}>
              {startIcon}
            </div>
          )}
        </div>
        {isPassword && showCapsLockWarning && (
          <CapsLockWarning isFocused={isFocused} />
        )}
      </div>
    )
  }
  )
)
Input.displayName = "Input"

export { Input, inputVariants }