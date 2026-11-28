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

        <div className="mt-20 flex flex-col gap-24 md:gap-32">
          {tvPrograms.map((program, i) => {
            const reversed = i % 2 === 1;
            return (
              <div
                key={program.id}
                className="grid items-center gap-10 md:grid-cols-12 md:gap-6"
              >
                <Reveal
                  className={`md:col-span-6 ${reversed ? "md:order-2 md:col-start-7" : "md:col-start-1"}`}
                >
                  <div className="grid grid-cols-5 gap-4">
                    <div className="col-span-3 aspect-[3/4] overflow-hidden">
                      <FadeImage
                        src={program.images[0]}
                        alt={`${program.title} — Minh Huyền dẫn chương trình`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </div>
                    <div className="relative col-span-2 mt-10 aspect-[3/4] overflow-hidden">
                      <FadeImage
                        src={program.images[1]}
                        alt={`${program.title} — hậu trường trường quay`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </Reveal>

                <Reveal
                  delay={0.1}
                  className={`md:col-span-5 ${reversed ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}
                >
                  <h3 className="mt-3 font-display text-3xl tracking-tight md:text-4xl">
                    {program.title}
                  </h3>
                  <p className="mt-5 max-w-sm text-base leading-relaxed text-ivory/70">
                    {program.description}
                  </p>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
