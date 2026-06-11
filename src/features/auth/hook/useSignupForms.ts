import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  signupStep1Schema,
  signupStep2Schema,
  signupStep3Schema,
  signupStep4Schema,
  signupStepEmailSchema,
} from '@/shared/lib/validation'
import type {
  Step1Data,
  Step2Data,
  Step3Data,
  Step4Data,
  StepEmailData,
} from '../model/signup.types.ts'

export const useSignupForms = (inviteUserName?: string) => {
  const stepEmail = useForm<StepEmailData>({
    resolver: zodResolver(signupStepEmailSchema),
    defaultValues: { email: '' },
    mode: 'onChange',
  })

  const step1 = useForm<Step1Data>({
    resolver: zodResolver(signupStep1Schema),
    defaultValues: { userName: inviteUserName ?? '' },
    mode: 'onChange',
  })

  const step2 = useForm<Step2Data>({
    resolver: zodResolver(signupStep2Schema),
    defaultValues: { gender: undefined },
    mode: 'onChange',
  })

  const step3 = useForm<Step3Data>({
    resolver: zodResolver(signupStep3Schema),
    defaultValues: { phoneNumber: '' },
    mode: 'onChange',
  })

  const step4 = useForm<Step4Data>({
    resolver: zodResolver(signupStep4Schema),
    defaultValues: { authCode: '' },
    mode: 'onChange',
  })

  return { stepEmail, step1, step2, step3, step4 }
}