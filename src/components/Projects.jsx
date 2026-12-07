import {
  ArrowUpRight,
  CalendarCheck,
  ClipboardList,
  Fish,
  HeartPulse,
  PawPrint,
  QrCode,
  ShoppingBag,
  Store,
} from 'lucide-react'
import Section, { Reveal } from './Section'
import { projects } from '../data'

const icons = {
  fish: Fish,
  store: Store,
  health: HeartPulse,
  bag: ShoppingBag,
  paw: PawPrint,
  calendar: CalendarCheck,
  qr: QrCode,
  tasks: ClipboardList,
}

const bands = [
  'bg-spruce',
  'bg-ink',
  'bg-[#1d3d34]',
  'bg-[#3d3428]',
]

const Projects = () => {
  return (
    <Section
      number="04"
      id="projects"
      eyebrow="Projects"
      title="Selected work."
      description="Client websites and business applications. Live sites open in a new tab."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => {
          const Icon = icons[project.icon]
          return (
            <Reveal key={project.title} delay={Math.min(index * 0.04, 0.2)} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper-card shadow-card">
                <div className={`relative h-24 ${bands[index % bands.length]} text-paper`}>
                  <div aria-hidden="true" className="band-lines absolute inset-0" />
                  <div className="relative flex h-full items-end justify-between px-5 pb-4">
                    <span aria-hidden="true" className="font-display text-4xl leading-none">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <Icon size={22} aria-hidden="true" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-spruce">
                    {project.kind}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium leading-tight text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-3 mb-5 text-sm leading-relaxed text-muted sm:text-base">
                    {project.description}
                  </p>
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg border border-line px-4 text-sm font-semibold text-ink transition hover:border-spruce hover:text-spruce"
                    >
                      Visit site
                      <span className="sr-only"> (opens in a new tab)</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

export default Projects
