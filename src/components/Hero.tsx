import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { hero } from '../content'

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '14%'])

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-screen flex-col pt-24 md:flex-row md:pt-0"
    >
      <div className="order-2 flex flex-1 flex-col justify-center px-6 py-14 md:order-1 md:w-[42%] md:px-10 lg:px-16">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-grotesk text-xs tracking-[0.3em] text-burgundy uppercase"
        >
          {hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-5 font-display text-[16vw] leading-[1.15] font-medium tracking-tight text-charcoal md:text-[5.5vw] md:leading-[1.05] lg:text-[4.5rem]"
        >
          {hero.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-6 font-grotesk text-sm tracking-[0.2em] text-charcoal/70 uppercase md:text-base"
        >
          {hero.role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-2 font-grotesk text-base text-charcoal/70"
        >
          {hero.line}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-8 flex flex-wrap gap-x-8 gap-y-4"
        >
          {hero.facts.map((fact) => (
            <div key={fact.label}>
              <p className="font-grotesk text-xs tracking-[0.2em] text-charcoal/50 uppercase">
                {fact.label}
              </p>
              <p className="mt-1 font-grotesk text-xl font-medium text-charcoal">
                {fact.value}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-10 inline-flex w-fit items-center border border-charcoal px-7 py-3.5 font-grotesk text-sm tracking-[0.15em] text-charcoal uppercase transition-all duration-300 hover:bg-charcoal hover:text-ivory active:scale-[0.97]"
        >
          {hero.cta}
        </motion.a>
      </div>

      <div className="order-1 h-[58vh] w-full overflow-hidden md:order-2 md:h-screen md:w-[58%]">
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ y }}
          className="h-[70vh] w-full md:h-[120%]"
        >
          <img
            src={hero.image}
            alt="Minh Huyền, MC và người dẫn chương trình truyền hình"
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
        </motion.div>
      </div>
    </section>
  )
}
