import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import type { MouseEvent, PropsWithChildren } from 'react'

type MagnetProps = PropsWithChildren<{
  className?: string
  padding?: number
  strength?: number
}>

export function Magnet({ children, className, padding = 150, strength = 3 }: MagnetProps) {
  const reduceMotion = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 170, damping: 22, mass: 0.7 })
  const y = useSpring(rawY, { stiffness: 170, damping: 22, mass: 0.7 })

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const centerX = bounds.left + bounds.width / 2
    const centerY = bounds.top + bounds.height / 2
    const deltaX = event.clientX - centerX
    const deltaY = event.clientY - centerY
    const isActive =
      Math.abs(deltaX) <= bounds.width / 2 + padding &&
      Math.abs(deltaY) <= bounds.height / 2 + padding

    if (isActive) {
      rawX.set(deltaX / strength)
      rawY.set(deltaY / strength)
    }
  }

  const reset = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <motion.div
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x, y, willChange: 'transform' }}
    >
      {children}
    </motion.div>
  )
}
