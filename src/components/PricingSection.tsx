import { Check } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const tiers = [
  {
    name: 'Standard',
    price: '₹1,499',
    scope: 'Low-to-moderate daily retailer order volume',
    integration: 'Standalone CSV & structured PO export',
    features: [
      'Voice, photo, and text order intake',
      'Product-name matching to distributor item list',
      'Flagged for Confirmation queue for unclear lines',
      'Consolidated daily purchase order export',
    ],
  },
  {
    name: 'Operations',
    price: '₹2,999',
    scope: 'Higher daily multi-retailer order volume',
    integration: 'Catalog alias tuning + batch export',
    features: [
      'Everything in Standard',
      'Expanded catalog alias & shorthand matching',
      'Multi-retailer batch consolidation view',
      'Guided distributor catalog onboarding',
    ],
  },
  {
    name: 'Integrated',
    price: '₹4,999',
    scope: 'High daily volume with billing or ERP workflow',
    integration: 'Direct billing / ERP integration',
    features: [
      'Everything in Operations',
      'Direct integration with distributor billing or ERP system',
      'Custom unit and pack-size normalization rules',
      'Dedicated integration configuration support',
    ],
  },
]

export function PricingSection() {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      id="pricing"
      ref={ref}
      className="border-b border-[var(--ob-hairline)] bg-[var(--ob-surface)] py-20 sm:py-28"
    >
      <div
        className={`mx-auto grid max-w-6xl gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:items-start ob-reveal ${
          visible ? 'ob-reveal-visible' : ''
        }`}
      >
        <div className="lg:col-span-4">
          <div
            className="h-0.5 w-12 rounded-full"
            style={{ background: 'var(--ob-gradient-primary)' }}
            aria-hidden="true"
          />
          <h2 className="font-display mt-4 text-3xl font-normal tracking-[-0.02em] text-[var(--ob-ink)] sm:text-4xl">
            Distributor pricing
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ob-ink-secondary)]">
            ₹1,499–₹4,999/month per distributor, structured by daily order volume and billing
            integration needs.
          </p>

          <dl className="mt-8 space-y-4 border-t border-[var(--ob-hairline)] pt-6 text-sm">
            <div>
              <dt className="font-medium text-[var(--ob-ink)]">Billing unit</dt>
              <dd className="mt-0.5 text-[var(--ob-ink-secondary)]">
                Per wholesale distributor account
              </dd>
            </div>
            <div>
              <dt className="font-medium text-[var(--ob-ink)]">Monthly range</dt>
              <dd className="font-mono-ledger mt-0.5 text-[var(--ob-ink-secondary)]">
                ₹1,499 to ₹4,999 / month
              </dd>
            </div>
          </dl>
        </div>

        <div className="divide-y divide-[var(--ob-hairline)] overflow-hidden rounded-2xl border border-[var(--ob-hairline-strong)] bg-[var(--ob-bg)] shadow-[0_8px_24px_rgba(31,27,22,0.05)] lg:col-span-8">
          {tiers.map((tier, index) => (
            <div
              key={tier.name}
              style={
                index === 2 ? { background: 'var(--ob-gradient-surface)' } : undefined
              }
              className="grid gap-6 p-6 transition-[background-color] duration-200 hover:bg-[var(--ob-surface)] sm:grid-cols-12 sm:items-start sm:p-7"
            >
              <div className="sm:col-span-5">
                <div className="flex items-baseline justify-between sm:block">
                  <h3 className="text-lg font-medium text-[var(--ob-ink)]">{tier.name}</h3>
                  <div className="font-mono-ledger mt-2 flex items-baseline gap-1.5">
                    <span
                      className={`text-2xl font-medium ${
                        index === 2 ? 'ob-gradient-text' : 'text-[var(--ob-ink)]'
                      }`}
                    >
                      {tier.price}
                    </span>
                    <span className="text-xs text-[var(--ob-ink-muted)]">/month</span>
                  </div>
                </div>
                <p className="mt-2 text-sm text-[var(--ob-ink-secondary)]">{tier.scope}</p>
                <p className="font-mono-ledger mt-2 text-xs text-[var(--ob-ink-muted)]">
                  {tier.integration}
                </p>
              </div>

              <div className="flex flex-col justify-between gap-5 sm:col-span-7">
                <ul className="space-y-2.5 text-sm text-[var(--ob-ink-secondary)]">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        size={16}
                        strokeWidth={1.5}
                        className="mt-0.5 shrink-0 text-[var(--ob-ink-muted)]"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div>
                  <a
                    href="#onboarding"
                    className={`inline-flex h-9 items-center justify-center rounded-lg px-4 text-sm font-medium transition-[background-color,color,transform,box-shadow] duration-150 ease-[var(--ob-ease)] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ob-accent)] ${
                      index === 2
                        ? 'ob-btn-gradient text-white'
                        : 'border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] text-[var(--ob-ink)] hover:bg-[var(--ob-raised)]'
                    }`}
                  >
                    Request {tier.name} setup
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
