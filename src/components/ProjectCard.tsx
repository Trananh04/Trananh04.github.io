import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import type { CSSProperties } from 'react'
import type { Project } from '../data'
import { LiveProjectButton } from './Buttons'

export function ProjectCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start'],
  })
  const targetScale = 1 - (total - 1 - index) * 0.03
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale])

  return (
    <div ref={cardRef} className="relative min-h-[85vh]">
      <motion.article
        className="sticky [top:calc(6rem+var(--card-offset))] overflow-hidden rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:[top:calc(8rem+var(--card-offset))] md:rounded-[60px] md:p-8"
        style={{
          scale: reduceMotion ? 1 : scale,
          '--card-offset': `${index * 28}px`,
        } as CSSProperties}
      >
        <div className="mb-5 grid grid-cols-[auto_1fr] items-end gap-4 md:mb-8 md:grid-cols-[auto_0.7fr_1.3fr_auto] md:gap-8">
          <p className="project-number text-[clamp(3rem,10vw,8.75rem)] font-black leading-none" aria-label={`Project ${project.number}`}>
            {project.number}
          </p>
          <p className="pb-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/60 sm:text-sm">
            {project.category}
          </p>
          <h3 className="col-span-2 text-[clamp(1.4rem,3vw,2.75rem)] font-medium uppercase leading-none text-[#D7E2EA] md:col-span-1 md:pb-2">
            {project.name}
          </h3>
          <div className="col-span-2 justify-self-start md:col-span-1 md:justify-self-end md:pb-1">
            <LiveProjectButton href={project.images[2]} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-[2fr_3fr]">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
            <img
              alt={`${project.name} scene detail`}
              className="h-[clamp(130px,16vw,230px)] w-full rounded-[28px] object-cover sm:rounded-[40px] md:rounded-[50px]"
              loading="lazy"
              src={project.images[0]}
            />
            <img
              alt={`${project.name} material study`}
              className="h-[clamp(160px,22vw,340px)] w-full rounded-[28px] object-cover sm:rounded-[40px] md:rounded-[50px]"
              loading="lazy"
              src={project.images[1]}
            />
          </div>
          <img
            alt={`${project.name} final composition`}
            className="h-[clamp(320px,42vw,582px)] w-full rounded-[28px] object-cover sm:rounded-[40px] md:rounded-[50px]"
            loading="lazy"
            src={project.images[2]}
          />
        </div>
      </motion.article>
    </div>
  )
}
