import Section, { Reveal } from './Section'
import { profile } from '../data'

const facts = [
  { label: 'Now', value: `${profile.role} at ${profile.company}` },
  { label: 'Based in', value: profile.location },
  { label: 'Languages', value: 'English, Tamil' },
]

const About = () => {
  return (
    <Section
      number="01"
      id="about"
      eyebrow="About"
      title="Full stack, from the interface to the database."
      description="Responsive web applications and e-commerce websites, built with the stack I use every day."
    >
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(16rem,0.7fr)] lg:gap-12">
        <Reveal className="space-y-5 text-base leading-relaxed text-ink sm:text-lg">
          <p>
            I&apos;m a full stack developer with 3+ years of experience building
            responsive web applications and e-commerce websites. I work with
            React.js, Next.js, Node.js, Express.js, PHP, and WordPress, taking
            work from the interface through REST APIs to MySQL and MongoDB.
          </p>
          <p>
            I pay attention to performance, SEO, and version control with Git.
            I&apos;ve delivered client projects for businesses in Europe and
            Australia, and I currently work as a Full Stack Developer at
            ZeroSoft Technologies.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-2xl border border-line bg-paper-card p-6 shadow-card sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-spruce">
              Focus
            </p>
            <p className="mt-4 font-display text-2xl font-medium leading-snug text-ink">
              Interfaces, commerce, APIs, and the databases behind them.
            </p>
            <dl className="mt-8 space-y-5 border-t border-line pt-6">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-base font-medium text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

export default About
