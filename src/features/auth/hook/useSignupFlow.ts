import { useEffect, useRef } from 'react'
import { signupStep3Schema } from '@/shared/lib/validation'

interface UseSignupFlowProps {
  step: number
  phoneNumber: string
  setTermsOpen: (open: boolean) => void
}

export const useSignupFlow = ({
  step,
  phoneNumber,
  setTermsOpen,
}: UseSignupFlowProps) => {
  const phoneValidPrevRef = useRef(false)

  useEffect(() => {
    if (step !== 3) return

    const result = signupStep3Schema.safeParse({ phoneNumber })
    const valid = result.success && !!phoneNumber

    if (valid && !phoneValidPrevRef.current) {
      phoneValidPrevRef.current = true
      setTermsOpen(true)
    }

    if (!valid) {
      phoneValidPrevRef.current = false
    }
  }, [step, phoneNumber, setTermsOpen])
}