import { Briefcase } from 'lucide-react'
import Section, { Reveal } from './Section'
import { experience } from '../data'

const Experience = () => {
  return (
    <Section
      number="03"
      id="experience"
      eyebrow="Experience"
      title="Where I've worked."
      description="Full stack delivery now, and MERN product work before that."
    >
      <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-8">
        {experience.map((job, index) => (
          <Reveal as="li" key={`${job.company}-${job.period}`} delay={index * 0.06} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[1.95rem] top-7 h-3.5 w-3.5 rounded-full border-2 border-spruce sm:-left-[2.45rem] ${
                job.current ? 'bg-spruce' : 'bg-paper'
              }`}
            />
            <article className="rounded-2xl border border-line bg-paper-card p-5 shadow-card sm:p-7">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <p className="text-sm font-semibold text-spruce">{job.period}</p>
                {job.current ? (
                  <span className="rounded-full bg-spruce-soft px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-spruce">
                    Present
                  </span>
                ) : null}
              </div>
              <div className="mt-3 flex items-start gap-3">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-spruce-soft text-spruce">
                  <Briefcase size={18} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-medium leading-tight text-ink">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-base text-muted">{job.company}</p>
                </div>
              </div>
              <ul className="mt-5 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-ink marker:text-spruce sm:text-base">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

export default Experience
