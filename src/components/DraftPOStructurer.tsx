import { useMemo, useState } from 'react'
import { Mic, Camera, MessageSquareText, RotateCcw } from 'lucide-react'
import { parseOrderLines, type InputChannel } from '../utils/orderParser'

const channels: { id: InputChannel; label: string; icon: typeof Mic }[] = [
  { id: 'Voice', label: 'Voice', icon: Mic },
  { id: 'Photo', label: 'Photo', icon: Camera },
  { id: 'Text', label: 'Text', icon: MessageSquareText },
]

export function DraftPOStructurer() {
  const [channel, setChannel] = useState<InputChannel>('Text')
  const [rawInput, setRawInput] = useState('')

  const rows = useMemo(
    () => parseOrderLines(rawInput, channel),
    [rawInput, channel],
  )

  const confirmedCount = rows.filter((row) => row.status === 'Confirmed').length
  const flaggedCount = rows.filter(
    (row) => row.status === 'Flagged for Confirmation',
  ).length

  return (
    <section
      id="structurer"
      className="border-b border-[var(--ob-hairline)] bg-[var(--ob-bg)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="max-w-2xl">
          <div className="h-0.5 w-10 bg-[var(--ob-accent)]" aria-hidden="true" />
          <h2 className="font-display mt-4 text-3xl font-normal tracking-[-0.02em] text-[var(--ob-ink)] sm:text-4xl">
            Interactive Draft PO Structurer
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ob-ink-secondary)]">
            Start from a blank slate and enter your own order lines below. Clear items structure
            into Confirmed rows while lines missing a quantity, unit, or exact count move to
            Flagged for Confirmation.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col rounded-2xl border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] p-5 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-medium text-[var(--ob-ink)]">Input Channel</span>
              <div
                className="inline-flex rounded-lg border border-[var(--ob-hairline-strong)] bg-[var(--ob-raised)] p-1"
                role="tablist"
                aria-label="Input Channel"
              >
                {channels.map((item) => {
                  const Icon = item.icon
                  const active = channel === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setChannel(item.id)}
                      className={`inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-[background-color,color] duration-150 ease-[var(--ob-ease)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ob-accent)] ${
                        active
                          ? 'bg-[var(--ob-surface)] text-[var(--ob-ink)] shadow-[0_1px_2px_rgba(31,27,22,0.08)]'
                          : 'text-[var(--ob-ink-secondary)] hover:text-[var(--ob-ink)]'
                      }`}
                    >
                      <Icon size={14} strokeWidth={1.5} />
                      <span>{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <label
              htmlFor="order-input-textarea"
              className="mt-5 block text-xs font-medium text-[var(--ob-ink-secondary)]"
            >
              Unstructured order lines (one item per line)
            </label>
            <textarea
              id="order-input-textarea"
              rows={9}
              value={rawInput}
              onChange={(event) => setRawInput(event.target.value)}
              placeholder="Enter order lines here — one item per line"
              className="font-mono-ledger mt-2 w-full flex-1 resize-y rounded-lg border border-[var(--ob-hairline-strong)] bg-[var(--ob-bg)] p-3.5 text-sm leading-relaxed text-[var(--ob-ink)] placeholder:text-[var(--ob-ink-muted)] transition-[border-color] duration-150 focus:border-[var(--ob-accent)] focus:outline-none"
            />

            <div className="mt-3 flex items-center justify-between text-xs text-[var(--ob-ink-muted)]">
              <span>Zero pre-filled orders — output reflects only your input</span>
              {rawInput.length > 0 && (
                <button
                  type="button"
                  onClick={() => setRawInput('')}
                  className="inline-flex items-center gap-1.5 rounded px-1.5 py-0.5 font-medium text-[var(--ob-ink)] transition-[background-color] duration-150 hover:bg-[var(--ob-raised)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ob-accent)]"
                >
                  <RotateCcw size={13} strokeWidth={1.5} />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-2xl border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ob-hairline)] px-6 py-4">
              <div>
                <h3 className="text-sm font-medium text-[var(--ob-ink)]">Draft Purchase Order</h3>
                <p className="font-mono-ledger mt-0.5 text-xs text-[var(--ob-ink-muted)]">
                  Input Channel: {channel}
                </p>
              </div>
              <div className="font-mono-ledger flex flex-wrap items-center gap-4 text-xs">
                <span className="text-[var(--ob-ink-secondary)]">Lines: {rows.length}</span>
                <span className="font-medium text-[var(--ob-confirmed)]">
                  Confirmed: {confirmedCount}
                </span>
                <span className="font-medium text-[var(--ob-flagged)]">
                  Flagged for Confirmation: {flaggedCount}
                </span>
              </div>
            </div>

            <div className="flex-1 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--ob-hairline)] bg-[var(--ob-raised)]/60 text-xs font-medium text-[var(--ob-ink-secondary)]">
                    <th className="px-5 py-3">Product Name</th>
                    <th className="px-4 py-3 text-right">Quantity</th>
                    <th className="px-4 py-3">Unit</th>
                    <th className="px-5 py-3">Draft PO Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--ob-hairline)]">
                  {rows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-6 py-16 text-center text-sm text-[var(--ob-ink-muted)]"
                      >
                        No order lines entered yet. Enter items on the left to inspect live
                        structuring into Product Name, Quantity, Unit, and Draft PO Status.
                      </td>
                    </tr>
                  ) : (
                    rows.map((row) => (
                      <tr
                        key={row.id}
                        tabIndex={0}
                        className="align-top transition-[background-color] duration-150 hover:bg-[var(--ob-bg)] focus-visible:bg-[var(--ob-raised)] focus-visible:outline-none"
                      >
                        <td className="px-5 py-3.5 font-medium text-[var(--ob-ink)]">
                          {row.productName}
                        </td>
                        <td className="font-mono-ledger px-4 py-3.5 text-right text-xs text-[var(--ob-ink-secondary)]">
                          {row.quantity}
                        </td>
                        <td className="font-mono-ledger px-4 py-3.5 text-xs text-[var(--ob-ink-secondary)]">
                          {row.unit}
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-xs font-medium ${
                              row.status === 'Confirmed'
                                ? 'bg-[var(--ob-confirmed-bg)] text-[var(--ob-confirmed)]'
                                : 'bg-[var(--ob-flagged-bg)] text-[var(--ob-flagged)]'
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                row.status === 'Confirmed'
                                  ? 'bg-[var(--ob-confirmed)]'
                                  : 'bg-[var(--ob-flagged)]'
                              }`}
                              aria-hidden="true"
                            />
                            {row.status}
                          </span>
                          {row.flagReason && (
                            <p className="mt-1 text-xs text-[var(--ob-ink-muted)]">
                              {row.flagReason}
                            </p>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
