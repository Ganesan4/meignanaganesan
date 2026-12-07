import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../data'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: [0, 0.15, 0.4] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="shell flex items-center justify-between gap-4 py-3">
        <a href="#home" className="flex min-w-0 items-center gap-3" onClick={close}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ink font-display text-sm text-paper">
            MS
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-sm leading-tight tracking-tight sm:text-base">
              {profile.name}
            </span>
            <span className="mt-0.5 hidden text-xs text-muted sm:block">
              Full Stack Developer
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? 'location' : undefined}
              className={`text-sm font-medium transition hover:text-ink ${
                active === link.href ? 'text-spruce' : 'text-muted'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="btn-primary px-4">
            Contact
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <div id="site-menu" hidden={!open} className="border-t border-line bg-paper lg:hidden">
        <nav className="shell flex flex-col gap-1 py-3" aria-label="Mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? 'location' : undefined}
              className="rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-paper-deep"
              onClick={close}
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.resume}
            download="Meignanaganesan_S_Resume.pdf"
            className="rounded-lg px-3 py-3 text-base font-medium text-spruce"
            onClick={close}
          >
            Download Resume
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
