import { GraduationCap } from 'lucide-react'
import Section, { Reveal } from './Section'
import { education } from '../data'

const Education = () => {
  return (
    <Section
      number="05"
      id="education"
      eyebrow="Education"
      title="Where I studied."
      description="Computer science degree and secondary school results."
    >
      <ol className="overflow-hidden rounded-2xl border border-line bg-paper-card shadow-card">
        {education.map((item, index) => (
          <Reveal
            as="li"
            key={`${item.credential}-${item.period}`}
            delay={index * 0.05}
            className="grid gap-3 border-b border-line p-5 last:border-b-0 sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:items-center sm:gap-6 sm:p-6"
          >
            <p className="text-sm font-semibold text-spruce">{item.period}</p>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-spruce-soft text-spruce">
                <GraduationCap size={18} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-xl font-medium leading-tight text-ink">
                  {item.credential}
                </h3>
                <p className="mt-1 text-sm text-muted sm:text-base">{item.institution}</p>
              </div>
            </div>
            <p className="font-display text-3xl font-medium text-ink sm:text-right">
              <span className="sr-only">Score </span>
              {item.score}
            </p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

export default Education
