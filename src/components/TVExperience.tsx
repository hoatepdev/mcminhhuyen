import { tvPrograms } from "../content";
import { FadeImage } from "./FadeImage";
import { Reveal } from "./Reveal";

export function TVExperience() {
  return (
    <section id="tv" className="bg-charcoal py-24 text-ivory md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <p className="text-xs tracking-[0.3em] text-champagne uppercase">
            Truyền hình
          </p>
          <h2 className="mt-4 font-display text-4xl tracking-tight md:text-5xl">
            Dấu ấn trên sóng truyền hình
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-10 md:grid-cols-3 md:gap-8">
          {tvPrograms.map((program, i) => (
            <Reveal key={program.id} delay={i * 0.1}>
              <div className="aspect-[4/5] overflow-hidden">
                <FadeImage
                  src={program.images[0]}
                  alt={`${program.title} — Minh Huyền dẫn chương trình`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  style={{ objectPosition: program.imagePosition ?? "center" }}
                />
              </div>
              <h3 className="mt-6 font-display text-2xl tracking-tight md:text-3xl">
                {program.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ivory/70">
                {program.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
