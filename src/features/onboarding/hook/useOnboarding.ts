import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { ONBOARDING_SLIDES } from '../model/onboarding.constants'

interface UseOnboardingParams {
  onComplete?: () => void
}

export const useOnboarding = ({ onComplete }: UseOnboardingParams = {}) => {
  const navigate = useNavigate()
  const [currentIndex, setCurrentIndex] = useState(0)

  const isLastSlide = currentIndex === ONBOARDING_SLIDES.length - 1
  const currentSlide = ONBOARDING_SLIDES[currentIndex]

  const completeOnboarding = () => {
    onComplete?.()
    navigate({ to: '/' })
  }

  const handleNext = () => {
    if (isLastSlide) {
      completeOnboarding()
      return
    }

    setCurrentIndex((prev) => prev + 1)
  }

  const handleSkip = () => {
    completeOnboarding()
  }

  return {
    slides: ONBOARDING_SLIDES,
    currentIndex,
    currentSlide,
    isLastSlide,
    handleNext,
    handleSkip,
  }
}
