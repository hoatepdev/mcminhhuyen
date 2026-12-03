import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery } from "../content";
import { FadeImage } from "./FadeImage";
import { Reveal } from "./Reveal";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const close = () => setActive(null);
  const prev = () =>
    setActive((i) => (i === null ? null : (i - 1 + gallery.photos.length) % gallery.photos.length));
  const next = () => setActive((i) => (i === null ? null : (i + 1) % gallery.photos.length));

  useEffect(() => {
    if (active === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section id="gallery" className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
      <Reveal className="max-w-2xl">
        <p className="text-xs tracking-[0.3em] text-burgundy uppercase">{gallery.kicker}</p>
        <h2 className="mt-4 font-display text-4xl tracking-tight text-charcoal md:text-5xl">
          {gallery.heading}
        </h2>
      </Reveal>

      <div className="mt-16 columns-2 gap-4 md:columns-3 md:gap-5 lg:columns-4">
        {gallery.photos.map((photo, i) => (
          <Reveal key={photo} delay={i * 0.05} className="mb-4 break-inside-avoid md:mb-5">
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Xem ảnh ${i + 1}`}
              className="group relative block w-full overflow-hidden"
            >
              <FadeImage
                src={photo}
                alt={`Minh Huyền — hình ảnh ${i + 1}`}
                loading="lazy"
                className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/20" />
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-sm"
            onClick={close}
          >
            <button
              type="button"
              aria-label="Đóng"
              onClick={close}
              className="absolute right-5 top-5 text-ivory/80 transition-colors hover:text-ivory"
            >
              <X size={28} />
            </button>

            <button
              type="button"
              aria-label="Ảnh trước"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-ivory/70 transition-colors hover:text-ivory md:left-8"
            >
              <ChevronLeft size={36} />
            </button>

            <AnimatePresence mode="wait">
              <motion.img
                key={active}
                src={gallery.photos[active]}
                alt={`Minh Huyền — hình ảnh ${active + 1}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[85vh] max-w-full object-contain"
              />
            </AnimatePresence>

            <button
              type="button"
              aria-label="Ảnh tiếp theo"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ivory/70 transition-colors hover:text-ivory md:right-8"
            >
              <ChevronRight size={36} />
            </button>

            <p className="absolute bottom-6 text-sm tracking-wide text-ivory/60">
              {active + 1} / {gallery.photos.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
