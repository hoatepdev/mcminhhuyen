import { about } from '../content'
import { FadeImage } from './FadeImage'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section id="about" className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-5 md:col-start-1">
          <div className="aspect-[4/5] overflow-hidden bg-champagne/20">
            <FadeImage
              src={about.image}
              alt="Minh Huyền ngồi bên hồ, trang phục vest kem"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </Reveal>

        <Reveal
          delay={0.15}
          className="flex flex-col justify-center md:col-span-6 md:col-start-7"
        >
          <p className="text-xs tracking-[0.3em] text-burgundy uppercase">
            {about.kicker}
          </p>
          <h2 className="mt-4 font-display text-4xl tracking-tight text-charcoal md:text-5xl">
            {about.heading}
          </h2>

          <div className="mt-8 space-y-5">
            {about.paragraphs.map((p) => (
              <p key={p} className="max-w-prose text-base leading-relaxed text-charcoal/75 md:text-lg">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-charcoal/15 pt-8">
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <p className="text-xs tracking-[0.2em] text-charcoal/50 uppercase">
                  {fact.label}
                </p>
                <p className="mt-1 font-display text-2xl text-charcoal">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
