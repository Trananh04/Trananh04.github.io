import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import type { MotionValue } from 'framer-motion'

function Character({
  character,
  index,
  total,
  progress,
}: {
  character: string
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const start = index / total
  const end = Math.min(start + 0.12, 1)
  const opacity = useTransform(progress, [start, end], [0.2, 1])

  return (
    <span className="relative inline-block">
      <span className="opacity-0">{character}</span>
      <motion.span className="absolute inset-0" style={{ opacity }} aria-hidden="true">
        {character}
      </motion.span>
    </span>
  )
}

export function AnimatedText({ text }: { text: string }) {
  const paragraphRef = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.8', 'end 0.2'],
  })
  const characters = Array.from(text)

  return (
    <p
      ref={paragraphRef}
      className="max-w-[560px] text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-[#D7E2EA]"
      aria-label={text}
    >
      {characters.map((character, index) => (
        <Character
          character={character === ' ' ? '\u00a0' : character}
          index={index}
          key={`${character}-${index}`}
          progress={scrollYProgress}
          total={characters.length}
        />
      ))}
    </p>
  )
}
