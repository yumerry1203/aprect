import { Button } from '@/shared/ui/button'
import { useOnboarding } from '../hook/useOnboarding'

interface OnboardingPageProps {
  onComplete?: () => void
}

export const OnboardingPage = ({ onComplete }: OnboardingPageProps) => {
  const {
    slides,
    currentIndex,
    currentSlide,
    isLastSlide,
    handleNext,
    handleSkip,
  } = useOnboarding({ onComplete })

  return (
    <div className="w-screen min-h-screen bg-background flex justify-center relative overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[312px]"
        style={{
          background:
            'linear-gradient(180deg, rgba(25, 210, 151, 0.04) 0%, rgba(13, 194, 244, 0.04) 48.31%, rgba(255, 255, 255, 0.04) 96.61%)',
        }}
      />
      <div className="w-full max-w-[600px] min-h-screen px-24 pt-80 pb-24 flex flex-col">
        <div className="flex-1 flex flex-col items-center text-center">
          <div className="text-m-1">
            {currentSlide.title} <span className="text-primary-100">{currentSlide.highlightText}</span>
          </div>
          <p className="text-m-5 text-gray-3 mt-20 whitespace-pre-line">
            {currentSlide.description}
          </p>
          <div className="min-h-[370px] mt-32">
            <img src={currentSlide.imageSrc} />
          </div>
        </div>

        <div className="flex items-center justify-center gap-8 mb-40">
          {slides.map((slide, idx) => (
            <span
              key={slide.id}
              className={idx === currentIndex ? 'w-16 h-8 rounded-full bg-primary-100' : 'w-8 h-8 rounded-full bg-input'}
              aria-hidden
            />
          ))}
        </div>

        <Button size="lg" className="w-full" onClick={handleNext}>
          {isLastSlide ? '시작하기' : '다음'}
        </Button>

        <button
          type="button"
          className="text-m-10 text-gray-3 underline underline-offset-2 mt-24 mx-auto"
          onClick={handleSkip}
          disabled={isLastSlide}
          aria-hidden={isLastSlide}
          style={isLastSlide ? { visibility: 'hidden' } : undefined}
        >
          건너뛰기
        </button>
      </div>
    </div>
  )
}

OnboardingPage.displayName = 'OnboardingPage'
