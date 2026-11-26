import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Workflow', href: '#workflow' },
  { label: 'Technical focus', href: '#technical-focus' },
  { label: 'Structurer', href: '#structurer' },
  { label: 'Pricing', href: '#pricing' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--ob-hairline)] bg-[var(--ob-bg)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
        <a
          href="#"
          className="flex items-center gap-2.5 text-[17px] font-medium tracking-tight text-[var(--ob-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ob-accent)]"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="2.5"
              y="4.5"
              width="7"
              height="15"
              rx="1.5"
              stroke="var(--ob-ink)"
              strokeWidth="1.6"
            />
            <rect
              x="14.5"
              y="4.5"
              width="7"
              height="15"
              rx="1.5"
              stroke="var(--ob-ink)"
              strokeWidth="1.6"
            />
            <path
              d="M9.5 12H14.5"
              stroke="var(--ob-accent)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span>OrderBridge</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-normal text-[var(--ob-ink-secondary)] transition-[color] duration-150 ease-[var(--ob-ease)] hover:text-[var(--ob-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ob-accent)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href="#onboarding"
            className="inline-flex h-9 items-center rounded-lg bg-[var(--ob-ink)] px-4 text-sm font-medium text-[var(--ob-surface)] transition-[background-color,transform] duration-150 ease-[var(--ob-ease)] hover:bg-[#332d25] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ob-accent)]"
          >
            Request onboarding
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] text-[var(--ob-ink)] transition-[background-color] duration-150 ease-[var(--ob-ease)] hover:bg-[var(--ob-raised)] md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[var(--ob-hairline)] bg-[var(--ob-surface)] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex h-10 items-center rounded-lg px-3 text-sm font-normal text-[var(--ob-ink-secondary)] transition-[background-color,color] duration-150 hover:bg-[var(--ob-raised)] hover:text-[var(--ob-ink)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#onboarding"
              onClick={() => setMenuOpen(false)}
              className="mt-3 inline-flex h-10 items-center justify-center rounded-lg bg-[var(--ob-ink)] px-4 text-sm font-medium text-[var(--ob-surface)]"
            >
              Request onboarding
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
