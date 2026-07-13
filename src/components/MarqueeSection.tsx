import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { marqueeImages } from '../data'

function MarqueeRow({ images, direction }: { images: string[]; direction: 'left' | 'right' }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const translate = useTransform(
    scrollYProgress,
    [0, 1],
    direction === 'right' ? [-420, 220] : [0, -640],
  )
  const repeatedImages = [...images, ...images, ...images]

  return (
    <div ref={sectionRef} className="w-full overflow-hidden">
      <motion.div
        className="flex w-max gap-3"
        style={{ x: reduceMotion ? 0 : translate, willChange: reduceMotion ? 'auto' : 'transform' }}
      >
        {repeatedImages.map((src, index) => (
          <img
            alt={`3D motion artwork ${(index % images.length) + 1}`}
            className="h-[180px] w-[280px] shrink-0 rounded-2xl object-cover sm:h-[220px] sm:w-[340px] md:h-[270px] md:w-[420px]"
            decoding="async"
            height="270"
            key={`${src}-${index}`}
            loading="lazy"
            src={src}
            width="420"
          />
        ))}
      </motion.div>
    </div>
  )
}

export function MarqueeSection() {
  return (
    <section id="marquee" aria-label="Selected motion work" className="bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40">
      <div className="flex flex-col gap-3">
        <MarqueeRow direction="right" images={marqueeImages.slice(0, 11)} />
        <MarqueeRow direction="left" images={marqueeImages.slice(11)} />
      </div>
    </section>
  )
}
