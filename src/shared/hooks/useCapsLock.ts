import { useState, useEffect } from 'react'

/**
 * Caps Lock 상태 감지 Hook
 * 화면 전체에서 Caps Lock 키 상태를 전역적으로 감지합니다.
 * 
 * @returns Caps Lock이 켜져있는지 여부
 * 
 * @example
 * ```tsx
 * const isCapsLockOn = useCapsLock()
 * 
 * {isCapsLockOn && (
 *   <p>Caps Lock이 켜져있습니다.</p>
 * )}
 * ```
 */
export const useCapsLock = (): boolean => {
  const [isCapsLockOn, setIsCapsLockOn] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.getModifierState) {
        setIsCapsLockOn(e.getModifierState('CapsLock'))
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.getModifierState) {
        setIsCapsLockOn(e.getModifierState('CapsLock'))
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [])

  return isCapsLockOn
}
