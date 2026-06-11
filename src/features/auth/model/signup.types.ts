import type { z } from 'zod'
import {
  signupStep1Schema,
  signupStep2Schema,
  signupStep3Schema,
  signupStep4Schema,
  signupStepEmailSchema,
} from '@/shared/lib/validation'

export type Step1Data = z.infer<typeof signupStep1Schema>
export type Step2Data = z.infer<typeof signupStep2Schema>
export type Step3Data = z.infer<typeof signupStep3Schema>
export type Step4Data = z.infer<typeof signupStep4Schema>
export type StepEmailData = z.infer<typeof signupStepEmailSchema>

export type SignupStep = 1 | 2 | 3 | 4