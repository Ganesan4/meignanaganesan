import { useEffect, useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../gsap'

const Section = ({ id, eyebrow, title, description, children }) => {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const blocks = sectionRef.current?.querySelectorAll('[data-animate]')
      if (!blocks?.length) return

      gsap.from(blocks, {
        y: 18,
        autoAlpha: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 86%',
          once: true,
        },
        onComplete: () => {
          gsap.set(blocks, { clearProps: 'transform,opacity,visibility' })
        },
      })
    },
    { scope: sectionRef },
  )

  useEffect(() => {
    const root = sectionRef.current
    if (!root || prefersReducedMotion()) return undefined

    const cleanups = []
    root.querySelectorAll('[data-hover]').forEach((el) => {
      const lift = el.getAttribute('data-hover') === 'lift'
      const enter = (event) => {
        if (event.pointerType && event.pointerType !== 'mouse') return
        if (lift) {
          gsap.to(el, { y: -4, duration: 0.28, ease: 'power2.out', overwrite: 'auto' })
        } else {
          gsap.to(el, {
            backgroundColor: 'rgba(15, 92, 64, 0.05)',
            duration: 0.25,
            overwrite: 'auto',
          })
        }
      }
      const leave = (event) => {
        if (event.pointerType && event.pointerType !== 'mouse') return
        if (lift) {
          gsap.to(el, { y: 0, duration: 0.35, ease: 'power2.out', overwrite: 'auto' })
        } else {
          gsap.to(el, {
            backgroundColor: 'rgba(15, 92, 64, 0)',
            duration: 0.3,
            overwrite: 'auto',
          })
        }
      }
      el.addEventListener('pointerenter', enter)
      el.addEventListener('pointerleave', leave)
      cleanups.push(() => {
        el.removeEventListener('pointerenter', enter)
        el.removeEventListener('pointerleave', leave)
      })
    })

    return () => cleanups.forEach((fn) => fn())
  }, [])

  return (
    <section id={id} ref={sectionRef} className="scroll-mt-24 py-16 sm:py-24">
      <div className="shell">
        {title ? (
          <div
            data-animate
            className={description || eyebrow ? 'mb-10 max-w-2xl sm:mb-12' : 'mb-8 max-w-2xl'}
          >
            {eyebrow ? (
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-spruce">
                {eyebrow}
              </p>
            ) : null}
            <h2
              className={`${eyebrow ? 'mt-3' : ''} font-display text-[clamp(1.8rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.02em] text-ink`}
            >
              {title}
            </h2>
            {description ? (
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{description}</p>
            ) : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  )
}

export default Section
