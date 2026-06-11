"use client"

import { useState } from 'react'
import { Popup } from '@/shared/ui/popup'
import { Checkbox } from '@/shared/ui/checkbox'

export interface SignUpTermsPopupProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** 동의 후 진행하기 클릭 시 (SMS 발송 후 호출) */
  onConfirm: () => void | Promise<void>
  /** 진행 중 여부 (버튼 비활성) */
  isSubmitting?: boolean
}

const TERMS_ITEMS: Array<{ id: string; key: 'age' | 'service' | 'privacy'; label: string; required: true; viewLabel?: string }> = [
  { id: 'age', key: 'age', label: '[필수] 만 14세 이상입니다.', required: true },
  { id: 'service', key: 'service', label: '[필수] 서비스 이용 약관', required: true, viewLabel: '보기' },
  { id: 'privacy', key: 'privacy', label: '[필수] 개인 정보 수집 및 이용 안내', required: true, viewLabel: '보기' },
]

/**
 * 회원가입 약관동의 팝업 
 * - 전체 동의 / 필수 항목 체크
 * - 동의 후 진행하기 클릭 시 onConfirm (SMS 발송 후 4단계로)
 */
export const SignUpTermsPopup = ({
  open,
  onOpenChange,
  onConfirm,
  isSubmitting = false,
}: SignUpTermsPopupProps) => {
  const [agreeAll, setAgreeAll] = useState(false)
  const [age, setAge] = useState(false)
  const [service, setService] = useState(false)
  const [privacy, setPrivacy] = useState(false)

  const allRequiredChecked = age && service && privacy

  const handleAgreeAllChange = (checked: boolean) => {
    setAgreeAll(checked)
    setAge(checked)
    setService(checked)
    setPrivacy(checked)
  }

  // 필수 3개 모두 체크 시 전체 동의 상태 반영
  const syncAgreeAll = () => {
    setAgreeAll(age && service && privacy)
  }
  const handleAgeChange = (checked: boolean) => {
    setAge(checked)
    setTimeout(syncAgreeAll, 0)
  }
  const handleServiceChange = (checked: boolean) => {
    setService(checked)
    setTimeout(syncAgreeAll, 0)
  }
  const handlePrivacyChange = (checked: boolean) => {
    setPrivacy(checked)
    setTimeout(syncAgreeAll, 0)
  }

  const handleConfirm = async () => {
    if (!allRequiredChecked || isSubmitting) return
    await onConfirm()
    onOpenChange(false)
  }

  return (
    <Popup
      open={open}
      onOpenChange={onOpenChange}
      title="약관동의"
      confirmText="동의 후 진행하기"
      hideCancel
      confirmDisabled={!allRequiredChecked || isSubmitting}
      onConfirm={handleConfirm}
      height="auto"
      variant="half"
    >
      <div className="flex flex-col px-24">
        {/* 전체 동의 */}
        <label className="flex items-center gap-12 bg-disabled px-24 py-18 mb-16">
          <Checkbox
            checked={agreeAll}
            onChange={(e) => handleAgreeAllChange(e.target.checked)}
            aria-label="전체 동의"
          />
          <span className="text-body-5 text-gray-2">전체 동의합니다.</span>
        </label>
        <div className="flex flex-col gap-24 px-24">
          {TERMS_ITEMS.map((item) => (
            <label key={item.id} className="flex items-center gap-12 cursor-pointer">
              <Checkbox
                checked={item.key === 'age' ? age : item.key === 'service' ? service : privacy}
                onChange={(e) => {
                  const checked = e.target.checked
                  if (item.key === 'age') handleAgeChange(checked)
                  if (item.key === 'service') handleServiceChange(checked)
                  if (item.key === 'privacy') handlePrivacyChange(checked)
                }}
                aria-label={item.label}
              />
              <span className="text-body-5 text-gray-2">{item.label}</span>
              {item.viewLabel && (
                <button
                  type="button"
                  className="ml-auto text-body-4 text-gray-3 underline underlin-offset-2"
                  onClick={(e) => e.preventDefault()}
                >
                  {item.viewLabel}
                </button>
              )}
            </label>
          ))}
        </div>
      </div>
    </Popup>
  )
}
SignUpTermsPopup.displayName = 'SignUpTermsPopup'
