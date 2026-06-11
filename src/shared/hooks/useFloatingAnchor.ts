import { useState, useRef, useEffect } from 'react'

export const useFloatingAnchor = () =>{
  const anchorRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)

  const scrollToAnchor = () => {
    anchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  useEffect(() => {
    const anchorEl = anchorRef.current
    if (!anchorEl) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting)
      },
      {
        root: null,          
        threshold: 0.1,
      }
    )

    observer.observe(anchorEl)
    return () => observer.disconnect()
  }, [])

  return {
    anchorRef,
    containerRef,
    visible,
    scrollToAnchor
  }
}