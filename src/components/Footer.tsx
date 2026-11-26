export function Footer() {
  return (
    <footer className="border-t border-[var(--ob-hairline)] bg-[var(--ob-surface)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-8">
        <div>
          <span className="text-sm font-medium text-[var(--ob-ink)]">OrderBridge</span>
          <p className="mt-1 text-xs text-[var(--ob-ink-muted)]">
            Voice-to-order intake and draft purchase order structuring for wholesale distributors
          </p>
        </div>

        <nav className="flex flex-wrap gap-6 text-xs text-[var(--ob-ink-secondary)]" aria-label="Footer">
          <a
            href="#workflow"
            className="transition-[color] duration-150 hover:text-[var(--ob-ink)]"
          >
            Workflow
          </a>
          <a
            href="#technical-focus"
            className="transition-[color] duration-150 hover:text-[var(--ob-ink)]"
          >
            Technical focus
          </a>
          <a
            href="#structurer"
            className="transition-[color] duration-150 hover:text-[var(--ob-ink)]"
          >
            Structurer
          </a>
          <a
            href="#pricing"
            className="transition-[color] duration-150 hover:text-[var(--ob-ink)]"
          >
            Pricing
          </a>
          <a
            href="#onboarding"
            className="transition-[color] duration-150 hover:text-[var(--ob-ink)]"
          >
            Onboarding
          </a>
        </nav>
      </div>
    </footer>
  )
}
