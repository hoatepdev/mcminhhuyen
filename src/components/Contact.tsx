import { Mail, Phone } from 'lucide-react'
import { contact } from '../content'
import { Reveal } from './Reveal'

export function Contact() {
  return (
    <section
      id="contact"
      className="bg-burgundy px-6 py-28 text-ivory md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <h2 className="font-display text-5xl tracking-tight md:text-7xl">
            {contact.heading}
          </h2>
          <p className="mt-8 max-w-lg text-base leading-relaxed text-ivory/80 md:text-lg">
            {contact.description}
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-14 flex flex-col gap-6 sm:flex-row sm:gap-14">
          <a
            href={`tel:${contact.phone.replace(/\s/g, '')}`}
            className="group flex items-center gap-4 text-lg md:text-xl"
          >
            <Phone size={20} className="shrink-0" />
            <span className="border-b border-ivory/30 pb-1 transition-colors group-hover:border-ivory">
              {contact.phone}
            </span>
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="group flex items-center gap-4 text-lg md:text-xl"
          >
            <Mail size={20} className="shrink-0" />
            <span className="border-b border-ivory/30 pb-1 transition-colors group-hover:border-ivory">
              {contact.email}
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
