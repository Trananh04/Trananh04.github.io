import { aboutObjects, portraitUrl, projects, services } from './data'
import { AnimatedText } from './components/AnimatedText'
import { ContactButton } from './components/Buttons'
import { FadeIn } from './components/FadeIn'
import { Magnet } from './components/Magnet'
import { MarqueeSection } from './components/MarqueeSection'
import { ProjectCard } from './components/ProjectCard'

function HeroSection() {
  return (
    <section id="hero" className="relative flex min-h-[100dvh] flex-col overflow-x-clip bg-[#0C0C0C]">
      <FadeIn delay={0} y={-20} className="relative z-20">
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between px-6 pt-6 text-sm font-medium uppercase tracking-wider text-[#D7E2EA] sm:text-base md:px-10 md:pt-8 md:text-lg lg:text-[1.4rem]"
        >
          <a className="transition-opacity duration-200 hover:opacity-70" href="#about">About</a>
          <a className="transition-opacity duration-200 hover:opacity-70" href="#services">Price</a>
          <a className="transition-opacity duration-200 hover:opacity-70" href="#projects">Projects</a>
          <a className="transition-opacity duration-200 hover:opacity-70" href="mailto:anhtank47@gmail.com">Contact</a>
        </nav>
      </FadeIn>

      <div className="relative z-0 mt-6 overflow-hidden sm:mt-4 md:-mt-5">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading w-full whitespace-nowrap text-center text-[14vw] font-black uppercase leading-none tracking-tight sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]">
            Hi, i&apos;m jack
          </h1>
        </FadeIn>
      </div>

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]">
        <FadeIn delay={0.6} y={30}>
          <Magnet className="pointer-events-auto" padding={150} strength={3}>
            <img
              alt="Jack, 3D creator"
              className="h-auto w-full object-contain"
              height="760"
              src={portraitUrl}
              width="520"
            />
          </Magnet>
        </FadeIn>
      </div>

      <div className="relative z-20 mt-auto flex items-end justify-between gap-5 px-6 pb-7 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p className="max-w-[160px] text-[clamp(0.75rem,1.4vw,1.5rem)] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]">
            A 3D creator driven by crafting striking and unforgettable projects
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  )
}

function AboutSection() {
  const aboutText =
    "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!"

  return (
    <section id="about" className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10">
      {aboutObjects.map((object, index) => (
        <FadeIn
          className={`pointer-events-none absolute ${object.className}`}
          delay={0.1 + index * 0.05}
          duration={0.9}
          key={object.src}
          x={object.x}
          y={0}
        >
          <img alt={object.alt} className="h-auto w-full" loading="lazy" src={object.src} />
        </FadeIn>
      ))}

      <div className="relative z-10 flex max-w-4xl flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading text-center text-[clamp(3rem,12vw,10rem)] font-black uppercase leading-none tracking-tight">
            About me
          </h2>
        </FadeIn>
        <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
          <AnimatedText text={aboutText} />
          <ContactButton />
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
  return (
    <section id="services" className="rounded-t-[40px] bg-white px-5 py-20 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32">
      <FadeIn>
        <h2 className="mb-16 text-center text-[clamp(3rem,12vw,10rem)] font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28">
          Services
        </h2>
      </FadeIn>
      <div className="mx-auto max-w-5xl border-t border-black/15">
        {services.map((service, index) => (
          <FadeIn delay={index * 0.1} key={service.number}>
            <article className="grid grid-cols-[minmax(78px,0.42fr)_1.58fr] gap-5 border-b border-black/15 py-8 sm:grid-cols-[0.55fr_1.45fr] sm:gap-8 sm:py-10 md:py-12">
              <p className="text-[clamp(3rem,10vw,8.75rem)] font-black leading-none">{service.number}</p>
              <div className="flex flex-col justify-center gap-3 sm:gap-4">
                <h3 className="text-[clamp(1rem,2.2vw,2.1rem)] font-medium uppercase">{service.name}</h3>
                <p className="max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] font-light leading-relaxed opacity-60">
                  {service.description}
                </p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

function ProjectsSection() {
  return (
    <section id="projects" className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-4 pb-20 pt-24 sm:-mt-12 sm:rounded-t-[50px] sm:px-6 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pb-32 md:pt-32">
      <FadeIn>
        <h2 className="hero-heading mb-16 text-center text-[clamp(3rem,12vw,10rem)] font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28">
          Project
        </h2>
      </FadeIn>
      <div className="mx-auto max-w-[1400px]">
        {projects.map((project, index) => (
          <ProjectCard index={index} key={project.name} project={project} total={projects.length} />
        ))}
      </div>
    </section>
  )
}

export default function App() {
  return (
    <main className="overflow-x-clip bg-[#0C0C0C]">
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
    </main>
  )
}
