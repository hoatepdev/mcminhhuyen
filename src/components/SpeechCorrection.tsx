import { speechCorrection } from '../content'
import { FadeImage } from './FadeImage'
import { Reveal } from './Reveal'

export function SpeechCorrection() {
  return (
    <section
      id="voice-training"
      className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32"
    >
      <Reveal className="max-w-2xl">
        <p className="text-xs tracking-[0.3em] text-burgundy uppercase">
          {speechCorrection.kicker}
        </p>
        <h2 className="mt-4 font-display text-4xl tracking-tight text-charcoal md:text-5xl">
          {speechCorrection.heading}
        </h2>
        <p className="mt-6 text-base leading-relaxed text-charcoal/70 md:text-lg">
          {speechCorrection.description}
        </p>
      </Reveal>

      {speechCorrection.photos.length > 0 && (
        <div className="mt-16 grid gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-5">
          {speechCorrection.photos.map((photo, i) => (
            <Reveal key={photo.caption} delay={i * 0.05}>
              <PhotoFrame photo={photo} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  )
}

function PhotoFrame({
  photo,
}: {
  photo: (typeof speechCorrection.photos)[number]
}) {
  return (
    <div className="group relative aspect-[4/5] overflow-hidden">
      <FadeImage
        src={photo.image}
        alt={photo.caption}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <p className="p-5 text-sm tracking-wide text-ivory">{photo.caption}</p>
      </div>
    </div>
  )
}
