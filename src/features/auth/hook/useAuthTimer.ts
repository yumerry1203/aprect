import { useEffect, useState } from 'react'

export const useAuthTimer = (enabled: boolean, initialSec: number) => {
  const [sec, setSec] = useState(initialSec)

  useEffect(() => {
    if (!enabled || sec <= 0) return
    const t = setInterval(() => setSec((s) => s - 1), 1000)
    return () => clearInterval(t)
  }, [enabled, sec])

  const reset = () => setSec(initialSec)

  const format = () => {
    const m = Math.floor(sec / 60)
    const s = sec % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }

  return { sec, reset, format }
}