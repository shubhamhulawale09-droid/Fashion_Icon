import { useEffect, useRef, useState } from 'react'

export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return undefined
    }

    // Safety net: content should never stay hidden if observers are throttled.
    const fallback = window.setTimeout(() => setVisible(true), 1600)

    if (!('IntersectionObserver' in window)) {
      return () => window.clearTimeout(fallback)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
          window.clearTimeout(fallback)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' },
    )

    observer.observe(element)
    return () => {
      observer.disconnect()
      window.clearTimeout(fallback)
    }
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${delay ? `reveal-delay-${delay}` : ''} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
