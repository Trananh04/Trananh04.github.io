import { ArrowUpRight } from 'lucide-react'

export function ContactButton() {
  return (
    <a
      className="contact-button inline-flex whitespace-nowrap rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white transition-[transform,filter] duration-200 sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base"
      href="mailto:anhtank47@gmail.com"
    >
      Contact Me
    </a>
  )
}

export function LiveProjectButton({ href }: { href: string }) {
  return (
    <a
      className="live-project-button inline-flex items-center gap-2 whitespace-nowrap rounded-full border-2 border-[#D7E2EA] px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10 sm:px-8 sm:py-3 sm:text-sm"
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      Live Project
      <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.7} />
    </a>
  )
}
