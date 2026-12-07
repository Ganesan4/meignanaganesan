import { useRef } from 'react'
import { ArrowRight, Download } from 'lucide-react'
import { profile, stats } from '../data'
import { gsap, useGSAP, prefersReducedMotion } from '../gsap'

const Hero = () => {
  const heroRef = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const items = heroRef.current?.querySelectorAll('.hero-item')
      if (!items?.length) return

      gsap.from(items, {
        y: 16,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.07,
        ease: 'power3.out',
        onComplete: () => {
          gsap.set(items, { clearProps: 'transform,opacity,visibility' })
        },
      })
    },
    { scope: heroRef },
  )

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative scroll-mt-24 overflow-hidden bg-hero text-paper"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-paper/10" />
        <div className="absolute -right-8 top-16 h-48 w-48 rounded-full bg-spruce/25 blur-3xl" />
      </div>

      <div className="shell relative py-16 sm:py-20 lg:py-24">
        <p className="hero-item text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
          {profile.location}
        </p>
        <h1 className="mt-4 font-display font-medium">
          <span className="hero-item hero-name block">{profile.name}</span>
          <span className="hero-item mt-5 block max-w-4xl font-sans text-base font-medium leading-relaxed text-paper/90 sm:text-lg lg:text-xl">
            {profile.headline}
          </span>
        </h1>

        <div className="mt-10 grid items-start gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.75fr)] lg:gap-16">
          <div>
            <p className="hero-item max-w-xl text-base leading-relaxed text-paper/75 sm:text-lg">
              {profile.tagline}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a className="hero-item btn-light" href="#projects">
                View Projects
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="hero-item btn-light-ghost" href="#contact">
                Contact
              </a>
              <a
                className="hero-item btn-light-ghost"
                href={profile.resume}
                download="Meignanaganesan_S_Resume.pdf"
              >
                Download Resume
                <Download size={18} aria-hidden="true" />
                <span className="sr-only">PDF</span>
              </a>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-2 gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="hero-item rounded-xl border border-paper/15 bg-paper/[0.04] px-4 py-4"
                >
                  <p className="font-display text-4xl leading-none">{stat.value}</p>
                  <p className="mt-2 text-xs leading-snug text-paper/75 sm:text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="hero-item rounded-2xl border border-paper/15 bg-paper/[0.04] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
              Currently
            </p>
            <p className="mt-4 font-display text-3xl font-medium leading-tight">{profile.role}</p>
            <p className="mt-2 text-lg text-paper/90">{profile.company}</p>
            <p className="mt-1 text-sm text-paper/80">{profile.period}</p>
            <p className="mt-6 border-t border-paper/15 pt-6 text-sm leading-relaxed text-paper/75">
              Full stack client work across React, Next.js, PHP, WordPress, and Node.js.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default Hero
