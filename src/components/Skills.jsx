import { Cloud, Database, Monitor, Server, ShoppingBag } from 'lucide-react'
import Section, { Reveal } from './Section'
import { skillGroups } from '../data'

const icons = {
  frontend: Monitor,
  backend: Server,
  cms: ShoppingBag,
  databases: Database,
  tools: Cloud,
}

const Skills = () => {
  return (
    <Section
      number="02"
      id="skills"
      eyebrow="Skills"
      title="Tools I use to ship."
      description="Grouped by the kind of work: interface, server, content and commerce, data, and delivery."
    >
      <Reveal>
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper-card shadow-card">
          {skillGroups.map((group) => {
            const Icon = icons[group.id]
            return (
              <li
                key={group.id}
                className="grid gap-4 p-5 sm:p-6 md:grid-cols-[15rem_minmax(0,1fr)] md:items-center md:gap-8"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-spruce-soft text-spruce">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-medium text-ink">
                    {group.title}
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-paper px-3 py-1.5 text-sm text-ink ring-1 ring-line"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      </Reveal>
    </Section>
  )
}

export default Skills
