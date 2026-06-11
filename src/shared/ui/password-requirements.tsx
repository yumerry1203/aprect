import { Check } from "lucide-react"
import { cn } from "@/shared/lib/utils"

interface PasswordRequirementsProps {
  password: string
  className?: string
  currentPassword?: string
}

interface Requirement {
  id: string
  label: string
  check: (password: string, currentPassword?: string) => boolean
}

const requirements: Requirement[] = [
  {
    id: "lowercase",
    label: "영문",
    check: (pw) => /[a-zA-Z]/.test(pw),
  },
  {
    id: "number",
    label: "숫자",
    check: (pw) => /[0-9]/.test(pw),
  },
  {
    id: "special",
    label: "특수문자",
    check: (pw) => /[!@#$%^&*(),.?":{}|<>]/.test(pw),
  },
  {
    id: "length",
    label: "8자~20자 이내",
    check: (pw) => pw.length >= 8 && pw.length <= 20,
  },
]

export const PasswordRequirements = ({ password, className, currentPassword }: PasswordRequirementsProps) => {
  const allRequirements = currentPassword !== undefined
    ? [
        ...requirements,
        {
          id: "different",
          label: "기존 비밀번호와 다름",
          check: (pw: string, currentPw?: string) => pw !== currentPw && pw.length > 0,
        },
      ]
    : requirements

  return (
    <div className={cn("flex flex-wrap gap-12", className)}>
      {allRequirements.map((requirement) => {
        const isValid = requirement.check(password, currentPassword)
        return (
          <div
            key={requirement.id}
            className={cn(
              "flex items-center gap-4 text-body-4 transition-colors",
              isValid ? "text-primary" : "text-disabled-foreground"
            )}
          >
            <Check
              className={cn(
                "w-16 h-16 transition-colors",
                isValid ? "text-primary" : "text-disabled-foreground"
              )}
            />
            <span>{requirement.label}</span>
          </div>
        )
      })}
    </div>
  )
}
PasswordRequirements.displayName = "PasswordRequirements"

