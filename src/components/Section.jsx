import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'

const motionTags = {
  div: motion.div,
  li: motion.li,
}

export function Reveal({ as = 'div', children, className, delay = 0 }) {
  const reduce = usePrefersReducedMotion()
  const Component = motionTags[as] || motion.div

  return (
    <Component
      className={className}
      initial={reduce ? false : { y: 10 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  )
}

const Section = ({ number, id, eyebrow, title, description, children }) => {
  return (
    <section id={id} className="scroll-mt-24 py-16 sm:py-24">
      <div className="shell">
        <div className="mb-10 max-w-2xl sm:mb-12">
          {eyebrow ? (
            <p className="flex items-center text-xs font-semibold uppercase tracking-[0.18em] text-spruce">
              {number ? (
                <span aria-hidden="true" className="mr-3 font-display text-sm">
                  {number}
                </span>
              ) : null}
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mt-3 font-display text-[clamp(1.8rem,3vw,2.6rem)] font-medium leading-tight tracking-[-0.02em] text-ink">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  )
}

export default Section
