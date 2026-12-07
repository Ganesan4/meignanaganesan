import { profile } from '../data'

const Footer = () => {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="shell flex flex-col gap-6 py-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-lg font-medium text-ink">{profile.name}</p>
          <p className="mt-1 max-w-md text-sm leading-relaxed text-muted">
            Full Stack Developer at {profile.company}. {profile.location}.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a className="underline decoration-line underline-offset-4 hover:text-spruce" href="#projects">
            Projects
          </a>
          <a className="underline decoration-line underline-offset-4 hover:text-spruce" href="#contact">
            Contact
          </a>
          <a
            className="underline decoration-line underline-offset-4 hover:text-spruce"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            className="underline decoration-line underline-offset-4 hover:text-spruce"
            href={profile.resume}
            download="Meignanaganesan_S_Resume.pdf"
          >
            Resume
          </a>
        </div>
      </div>
      <div className="shell border-t border-line py-4 text-xs text-muted">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
