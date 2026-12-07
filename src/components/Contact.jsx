import { useState } from 'react'
import { Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import Section, { Reveal } from './Section'
import { profile } from '../data'

const Contact = () => {
  const [status, setStatus] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\n${email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus(
      `Thanks, ${name}. Your email app should open with this message. If it does not, write to ${profile.email}.`,
    )
    form.reset()
  }

  const details = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
    },
    {
      label: 'Phone',
      value: profile.phone,
      href: profile.phoneHref,
      icon: Phone,
    },
    {
      label: 'LinkedIn',
      value: profile.linkedinLabel,
      href: profile.linkedin,
      icon: Linkedin,
      external: true,
    },
  ]

  return (
    <Section
      number="06"
      id="contact"
      eyebrow="Contact"
      title="Ways to reach me."
      description="Email and phone go straight through. The form opens your email app with the message ready to send."
    >
      <div className="grid min-w-0 gap-6 lg:grid-cols-2">
        <Reveal className="min-w-0">
          <div className="h-full min-w-0 rounded-2xl border border-line bg-paper-card p-5 shadow-card sm:p-7">
            <h3 className="font-display text-2xl font-medium text-ink">Details</h3>
            <address className="mt-6 space-y-5 not-italic">
              {details.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-spruce-soft text-spruce">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                        {item.label}
                      </p>
                      <a
                        href={item.href}
                        className="mt-1 block max-w-full font-medium text-ink underline decoration-line underline-offset-4 [overflow-wrap:anywhere] hover:text-spruce hover:decoration-spruce"
                        {...(item.external
                          ? { target: '_blank', rel: 'me noopener noreferrer' }
                          : {})}
                      >
                        {item.value}
                        {item.external ? (
                          <span className="sr-only"> (opens in a new tab)</span>
                        ) : null}
                      </a>
                    </div>
                  </div>
                )
              })}
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-spruce-soft text-spruce">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    Location
                  </p>
                  <p className="mt-1 font-medium text-ink">{profile.location}</p>
                </div>
              </div>
            </address>
            <a
              href={profile.resume}
              download="Meignanaganesan_S_Resume.pdf"
              className="btn-primary mt-8"
            >
              Download Resume
              <span className="sr-only">PDF</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="min-w-0">
          <form
            onSubmit={handleSubmit}
            className="h-full min-w-0 rounded-2xl border border-line bg-paper-card p-5 shadow-card sm:p-7"
          >
            <h3 className="font-display text-2xl font-medium text-ink">Send a message</h3>
            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  className="w-full rounded-lg border border-line bg-paper px-3 py-3 text-base text-ink outline-none placeholder:text-muted/70"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@email.com"
                  className="w-full rounded-lg border border-line bg-paper px-3 py-3 text-base text-ink outline-none placeholder:text-muted/70"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me a little about what you need."
                  className="w-full resize-y rounded-lg border border-line bg-paper px-3 py-3 text-base text-ink outline-none placeholder:text-muted/70"
                />
              </div>
              <button type="submit" className="btn-primary w-full sm:w-auto">
                Send message
              </button>
              {status ? (
                <p role="status" className="text-sm leading-relaxed text-spruce">
                  {status}
                </p>
              ) : null}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}

export default Contact
