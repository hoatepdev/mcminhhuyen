import { resume } from '../content'
import { Reveal } from './Reveal'

export function Resume() {
  return (
    <section
      id="resume"
      className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32"
    >
      <Reveal className="max-w-2xl">
        <p className="text-xs tracking-[0.3em] text-burgundy uppercase">
          {resume.kicker}
        </p>
        <h2 className="mt-4 font-display text-4xl tracking-tight text-charcoal md:text-5xl">
          {resume.heading}
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
        <Reveal delay={0.1}>
          <h3 className="text-xs tracking-[0.2em] text-charcoal/50 uppercase">
            Học vấn
          </h3>
          <ul className="mt-5 space-y-6">
            {resume.education.map((e) => (
              <li key={e.school}>
                <p className="font-display text-lg text-charcoal">{e.school}</p>
                <p className="mt-1 text-sm text-charcoal/70">{e.detail}</p>
                <p className="mt-1 text-xs tracking-wide text-charcoal/50">{e.year}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          <h3 className="text-xs tracking-[0.2em] text-charcoal/50 uppercase">
            Kỹ năng
          </h3>
          <ul className="mt-5 space-y-3">
            {resume.skills.map((s) => (
              <li key={s} className="text-sm leading-relaxed text-charcoal/75">
                {s}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2}>
          <h3 className="text-xs tracking-[0.2em] text-charcoal/50 uppercase">
            Chứng chỉ
          </h3>
          <ul className="mt-5 space-y-5">
            {resume.certificates.map((c) => (
              <li key={c.title}>
                <p className="text-xs tracking-wide text-burgundy">{c.year}</p>
                <p className="mt-1 text-sm leading-relaxed text-charcoal/75">
                  {c.title}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal
        delay={0.25}
        className="mt-16 border-t border-charcoal/15 pt-8"
      >
        <h3 className="text-xs tracking-[0.2em] text-charcoal/50 uppercase">
          Đơn vị đã hợp tác
        </h3>
        <div className="mt-5 flex flex-wrap gap-3">
          {resume.partners.map((partner) => (
            <span
              key={partner}
              className="rounded-full border border-charcoal/20 px-4 py-2 text-sm text-charcoal/75 transition-colors duration-300 hover:border-burgundy hover:text-burgundy"
            >
              {partner}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
