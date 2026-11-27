import { SearchCheck, Scale, ShieldAlert } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

export function TechnicalFocusSection() {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      id="technical-focus"
      ref={ref}
      className="border-b border-[var(--ob-hairline)] bg-[var(--ob-surface)] py-20 sm:py-28"
    >
      <div
        className={`mx-auto grid max-w-6xl gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:items-start ob-reveal ${
          visible ? 'ob-reveal-visible' : ''
        }`}
      >
        <div className="lg:col-span-5">
          <div
            className="h-0.5 w-12 rounded-full"
            style={{ background: 'var(--ob-gradient-primary)' }}
            aria-hidden="true"
          />
          <h2 className="font-display mt-4 text-3xl font-normal tracking-[-0.02em] text-[var(--ob-ink)] sm:text-4xl">
            Built for product-name matching and ambiguous quantities
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ob-ink-secondary)]">
            High-frequency wholesale ordering breaks generic text parsers. OrderBridge focuses on
            the two points where daily distributor intake actually stalls: matching informal item
            names to catalog SKUs and catching underspecified quantities before billing.
          </p>

          <div className="ob-surface-gradient mt-8 rounded-xl border border-[var(--ob-hairline-strong)] p-5 shadow-[0_6px_18px_rgba(31,27,22,0.04)]">
            <div className="flex items-start gap-3">
              <ShieldAlert
                size={18}
                strokeWidth={1.5}
                className="mt-0.5 shrink-0 text-[var(--ob-accent)]"
              />
              <div>
                <h3 className="text-sm font-medium text-[var(--ob-ink)]">
                  Explicit confirmation rule
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ob-ink-secondary)]">
                  Uncertain items never get guessed into a confirmed bill. They are held under the
                  Draft PO Status of Flagged for Confirmation so staff review only exceptions.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="divide-y divide-[var(--ob-hairline)] overflow-hidden rounded-2xl border border-[var(--ob-hairline-strong)] bg-[var(--ob-bg)] shadow-[0_8px_24px_rgba(31,27,22,0.04)]">
            <div className="p-6 transition-[background-color] duration-200 hover:bg-[var(--ob-surface)] sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)]">
                  <SearchCheck size={16} strokeWidth={1.5} className="text-[var(--ob-accent)]" />
                </div>
                <h3 className="text-lg font-medium text-[var(--ob-ink)]">
                  Product-name matching across voice, photo, and text
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ob-ink-secondary)]">
                Retailers rarely dictate full catalog names. Voice clips contain phonetic spelling
                variations, handwritten order slips use shorthand, and text messages swap word
                order. OrderBridge maps incoming item mentions against the distributor item master
                while preserving the original line reference.
              </p>
              <div className="mt-5 grid gap-3 border-t border-[var(--ob-hairline)] pt-4 sm:grid-cols-2">
                <div>
                  <div className="font-mono-ledger text-xs text-[var(--ob-ink-muted)]">
                    Input variation
                  </div>
                  <div className="mt-1 text-sm text-[var(--ob-ink)]">
                    Shorthand, phonetic speech, local aliases
                  </div>
                </div>
                <div>
                  <div className="font-mono-ledger text-xs text-[var(--ob-ink-muted)]">
                    Structured output
                  </div>
                  <div className="mt-1 text-sm text-[var(--ob-ink)]">
                    Normalized Product Name field
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 transition-[background-color] duration-200 hover:bg-[var(--ob-surface)] sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)]">
                  <Scale size={16} strokeWidth={1.5} className="text-[var(--ob-accent)]" />
                </div>
                <h3 className="text-lg font-medium text-[var(--ob-ink)]">
                  Ambiguous quantity and unit resolution
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ob-ink-secondary)]">
                Wholesale line items frequently omit pack sizes, mix case and piece counts, or use
                relative terms instead of exact figures. OrderBridge distinguishes verifiable
                quantity-unit pairs from underspecified expressions and routes incomplete lines to
                confirmation.
              </p>
              <div className="mt-5 grid gap-3 border-t border-[var(--ob-hairline)] pt-4 sm:grid-cols-2">
                <div>
                  <div className="font-mono-ledger text-xs text-[var(--ob-ink-muted)]">
                    Clear line rule
                  </div>
                  <div className="mt-1 text-sm text-[var(--ob-ink)]">
                    Numeric Quantity + explicit Unit → Confirmed
                  </div>
                </div>
                <div>
                  <div className="font-mono-ledger text-xs text-[var(--ob-ink-muted)]">
                    Incomplete line rule
                  </div>
                  <div className="mt-1 text-sm text-[var(--ob-ink)]">
                    Missing unit or vague count → Flagged for Confirmation
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
