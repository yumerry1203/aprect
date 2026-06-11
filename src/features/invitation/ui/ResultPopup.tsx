"use client"
import { Popup } from "@/shared/ui/popup"
import { useNavigate } from '@tanstack/react-router'
import { RESULT_VARIANTS, type ResultVariant } from '../model/resultVariants'

export interface ResultPopupProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void | Promise<void>
  variant: ResultVariant
}

/**
 * 결과 팝업
 */

export const ResultPopup = ({
  open,
  onOpenChange,
  variant,
}: ResultPopupProps ) => {
  const navigate = useNavigate()
  const config = RESULT_VARIANTS[variant]

  return (
    <Popup
      open={open}
      onOpenChange={onOpenChange}
      confirmText={config.buttonText}
      onConfirm={() => navigate({ to: '/events' })}
      height="auto"
      variant="default"
      bgGradient={true}
      footerVariant="rounded-none"
    >
      <div className="flex items-center justify-center h-full px-24 text-center">
        <div className="flex flex-col items-center">
          <img src={config.image} />
          <div className="text-m-1 mt-16">{config.title}</div>
          {variant === 'signup' ? (
              <div className="text-m-8 mt-40">
                {config.description}
              </div>
            ) : (
              <div className="flex flex-col gap-24 w-full mt-60">
                <div className="flex gap-16 items-center bg-disabled rounded-[12px] w-full p-24">
                  <div className="flex items-center justify-center w-44 h-44 bg-white rounded-full text-m-7 ">{config.icon1}</div>
                  <div className="flex-1 text-m-4">{config.text1}</div>
                </div>
                <div className="flex gap-16 items-center bg-disabled rounded-[12px] w-full p-24">
                  <div className="flex items-center justify-center w-44 h-44 bg-white rounded-full text-m-7 ">{config.icon2}</div>
                  <div className="flex-1 text-m-4">{config.text2}</div>
                </div>
              </div>
            )
          }
        </div>
      </div>
    </Popup>
  ) 
}
ResultPopup.displayName = 'ResultPopup'
