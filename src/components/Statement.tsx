import { motion } from 'motion/react'
import { statement } from '../content'

function Words({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          variants={{
            hidden: { opacity: 0, y: 14 },
            shown: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`inline-block ${className ?? ''}`}
        >
          {word}
          {i < text.split(' ').length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </>
  )
}

export function Statement() {
  return (
    <section className="bg-champagne/15 px-6 py-24 md:px-10 md:py-36">
      <motion.p
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ staggerChildren: 0.045 }}
        className="mx-auto max-w-4xl text-center font-display text-3xl leading-[1.3] tracking-tight text-charcoal md:text-5xl md:leading-[1.25]"
      >
        <Words text={statement.lead} />{' '}
        <Words
          text={statement.highlight}
          className="font-script text-4xl text-burgundy md:text-6xl"
        />{' '}
        <Words text={statement.tail} />
      </motion.p>
    </section>
  )
}
