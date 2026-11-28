import { events } from '../content'
import { FadeImage } from './FadeImage'
import { Reveal } from './Reveal'

export function EventMC() {
  const [lead, ...rest] = events.photos

  return (
    <section id="events" className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
      <Reveal className="max-w-2xl">
        <p className="text-xs tracking-[0.3em] text-burgundy uppercase">
          {events.kicker}
        </p>
        <h2 className="mt-4 font-display text-4xl tracking-tight text-charcoal md:text-5xl">
          {events.heading}
        </h2>
        <p className="mt-6 text-base leading-relaxed text-charcoal/70 md:text-lg">
          {events.description}
        </p>
      </Reveal>

      <div className="mt-16 grid gap-4 md:grid-cols-12 md:gap-5">
        <Reveal delay={0.1} className="md:col-span-7">
          <EventFrame photo={lead} className="aspect-[4/5] md:aspect-auto md:h-full" />
        </Reveal>

        <div className="grid grid-cols-2 gap-4 md:col-span-5 md:gap-5">
          {rest.map((photo, i) => (
            <Reveal key={photo.caption} delay={0.15 + i * 0.05}>
              <EventFrame photo={photo} className="aspect-[3/4]" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function EventFrame({
  photo,
  className = '',
}: {
  photo: (typeof events.photos)[number]
  className?: string
}) {
  return (
    <div className={`group relative overflow-hidden ${className}`}>
      <FadeImage
        src={photo.image}
        alt={`Minh Huyền dẫn chương trình — ${photo.caption}`}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <p className="p-5 text-sm tracking-wide text-ivory">{photo.caption}</p>
      </div>
    </div>
  )
}
