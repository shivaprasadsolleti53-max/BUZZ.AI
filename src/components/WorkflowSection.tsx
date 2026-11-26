import { Inbox, FileSpreadsheet, AlertCircle, ClipboardCheck } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Retailer sends voice note, photo, or text',
    description:
      'Retailers keep sending orders in their existing format via voice clips, handwritten slip photos, or plain text messages.',
    fieldLabel: 'Input Channel: Voice / Photo / Text',
    icon: Inbox,
  },
  {
    number: '02',
    title: 'System extracts product names, quantities, and a draft purchase order',
    description:
      'Each message is parsed into normalized fields—Product Name, Quantity, and Unit—assembling a structured draft purchase order.',
    fieldLabel: 'Fields: Product Name, Quantity, Unit',
    icon: FileSpreadsheet,
  },
  {
    number: '03',
    title: 'Unclear items are flagged for confirmation',
    description:
      'Ambiguous counts, missing units, or uncertain product references are isolated as Flagged for Confirmation instead of guessed silently.',
    fieldLabel: 'Draft PO Status: Flagged for Confirmation',
    icon: AlertCircle,
  },
  {
    number: '04',
    title: 'Confirmed items compile into one clean distributor order list',
    description:
      'Dozens of separate incoming messages merge into one structured distributor list ready for daily picking, billing, and dispatch.',
    fieldLabel: 'Draft PO Status: Confirmed',
    icon: ClipboardCheck,
  },
]

export function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="border-b border-[var(--ob-hairline)] bg-[var(--ob-bg)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="max-w-2xl">
          <div className="h-0.5 w-10 bg-[var(--ob-accent)]" aria-hidden="true" />
          <h2 className="font-display mt-4 text-3xl font-normal tracking-[-0.02em] text-[var(--ob-ink)] sm:text-4xl">
            Four-step workflow from incoming message to dispatch list
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ob-ink-secondary)]">
            Designed around a repeated daily wholesale intake routine so distributors consolidate
            incoming orders without transcribing every message by hand.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)]">
          <div className="grid divide-y divide-[var(--ob-hairline)] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div
                  key={step.number}
                  className="flex flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono-ledger text-xs font-medium ${
                          index === 0 ? 'text-[var(--ob-accent)]' : 'text-[var(--ob-ink-muted)]'
                        }`}
                      >
                        [{step.number}]
                      </span>
                      <Icon
                        size={18}
                        strokeWidth={1.5}
                        className="text-[var(--ob-ink-muted)]"
                      />
                    </div>
                    <h3 className="mt-6 text-base font-medium leading-snug text-[var(--ob-ink)]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ob-ink-secondary)]">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[var(--ob-hairline)] pt-3">
                    <span className="font-mono-ledger text-xs text-[var(--ob-ink-muted)]">
                      {step.fieldLabel}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
