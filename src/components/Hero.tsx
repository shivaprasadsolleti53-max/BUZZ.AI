import { useState } from 'react'
import { ArrowRight, Mic, Camera, MessageSquareText } from 'lucide-react'
import heroDispatchImg from '../assets/hero-dispatch.jpg'
import type { InputChannel } from '../utils/orderParser'

const channelPreviewNotes: Record<InputChannel, { sourceType: string; parsingFocus: string }> = {
  Voice: {
    sourceType: 'Audio voice note intake',
    parsingFocus: 'Phonetic product matching & spoken quantity extraction',
  },
  Photo: {
    sourceType: 'Handwritten or printed slip image',
    parsingFocus: 'Line-item OCR normalization & unit disambiguation',
  },
  Text: {
    sourceType: 'Unstructured text message',
    parsingFocus: 'Shorthand catalog mapping & missing-unit flagging',
  },
}

export function Hero() {
  const [selectedChannel, setSelectedChannel] = useState<InputChannel>('Voice')
  const previewDetail = channelPreviewNotes[selectedChannel]

  return (
    <section
      className="relative overflow-hidden border-b border-[var(--ob-hairline)] bg-[var(--ob-bg)]"
      style={{ backgroundImage: 'var(--ob-gradient-wash)' }}
    >
      {/* Desktop wholesale dispatch visual with soft edge fade */}
      <div className="pointer-events-none relative mx-auto max-w-[1600px]">
        <div
          aria-hidden="true"
          className="hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[88%]"
        >
          <img
            src={heroDispatchImg}
            alt=""
            fetchPriority="high"
            className="h-full w-full object-cover object-[72%_42%] opacity-95"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 28%, black 46%, black 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 6%, black 78%, transparent 100%)',
              WebkitMaskComposite: 'source-in',
              maskComposite: 'intersect',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, var(--ob-bg) 0%, var(--ob-bg) 38%, rgba(247,244,238,0.62) 52%, transparent 66%)',
            }}
          />
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-8 sm:pt-24 sm:pb-20">
        <div className="max-w-[35rem]">
          <div
            className="ob-hero-enter h-0.5 w-12 rounded-full"
            style={{ background: 'var(--ob-gradient-primary)' }}
            aria-hidden="true"
          />
          <h1 className="font-display ob-hero-enter mt-5 text-[38px] leading-[1.06] font-normal tracking-[-0.025em] text-[var(--ob-ink)] sm:text-[56px] sm:leading-[1.04] sm:tracking-[-0.03em]">
            Turn scattered retailer orders into{' '}
            <span className="ob-gradient-text font-medium">one clean purchase order list</span>
          </h1>
          <p className="ob-hero-enter-delay-1 mt-5 max-w-[33rem] text-base leading-[1.6] text-[var(--ob-ink-secondary)] sm:text-lg sm:leading-[1.6]">
            Retailers send voice notes, order photos, and text messages. OrderBridge converts every
            line into product names, quantities, and a draft purchase order, then flags unclear
            items for confirmation before dispatch.
          </p>

          <div className="ob-hero-enter-delay-2 mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#structurer"
              className="ob-btn-gradient inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-medium text-white transition-[transform,box-shadow] duration-150 ease-[var(--ob-ease)] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ob-accent)]"
            >
              <Mic size={16} strokeWidth={1.5} />
              <span>Try voice &amp; text structurer</span>
            </a>
            <a
              href="#workflow"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] px-5 text-sm font-medium text-[var(--ob-ink)] transition-[background-color,transform] duration-150 ease-[var(--ob-ease)] hover:-translate-y-0.5 hover:bg-[var(--ob-raised)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ob-accent)]"
            >
              <span>Explore workflow</span>
              <ArrowRight size={15} strokeWidth={1.5} />
            </a>
            <a
              href="#pricing"
              className="inline-flex h-11 items-center px-3 text-sm font-medium text-[var(--ob-ink-secondary)] transition-colors duration-150 hover:text-[var(--ob-ink)]"
            >
              View pricing
            </a>
          </div>
        </div>

        {/* Mobile dispatch scene */}
        <div className="ob-hero-enter-delay-2 mt-10 overflow-hidden rounded-2xl border border-[var(--ob-hairline)] bg-[var(--ob-surface)] lg:hidden">
          <img
            src={heroDispatchImg}
            alt="Wholesale dispatch clipboard, blank order slip, brass weight, and voice recorder on a warm paper desk"
            className="h-52 w-full object-cover object-[78%_50%]"
          />
        </div>

        {/* Interactive Structural Order Mapping Preview */}
        <div className="ob-hero-enter-delay-3 ob-surface-gradient mt-12 overflow-hidden rounded-2xl border border-[var(--ob-hairline-strong)] shadow-[0_12px_32px_rgba(31,27,22,0.08)] lg:mt-20">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ob-hairline)] px-5 py-3.5 sm:px-6">
            <div className="flex items-center gap-3">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: 'var(--ob-gradient-primary)' }}
                aria-hidden="true"
              />
              <span className="text-sm font-medium text-[var(--ob-ink)]">
                Structural Order Mapping
              </span>
            </div>
            <span className="font-mono-ledger text-xs text-[var(--ob-ink-muted)]">
              Input Channel: {selectedChannel}
            </span>
          </div>

          <div className="grid divide-y divide-[var(--ob-hairline)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <div
              className="grid grid-cols-3 divide-x divide-[var(--ob-hairline)] bg-[var(--ob-bg)]/60 lg:col-span-5 lg:grid-cols-1 lg:divide-x-0 lg:divide-y"
              role="tablist"
              aria-label="Inspect input channel mapping"
            >
              {(
                [
                  { id: 'Voice' as InputChannel, label: 'Voice', subtitle: 'Audio order note', icon: Mic },
                  { id: 'Photo' as InputChannel, label: 'Photo', subtitle: 'Order slip image', icon: Camera },
                  {
                    id: 'Text' as InputChannel,
                    label: 'Text',
                    subtitle: 'Unstructured message',
                    icon: MessageSquareText,
                  },
                ] as const
              ).map((item) => {
                const Icon = item.icon
                const active = selectedChannel === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedChannel(item.id)}
                    className={`flex items-center gap-3 px-4 py-3.5 text-left transition-[background-color,color] duration-150 ease-[var(--ob-ease)] sm:px-6 ${
                      active
                        ? 'bg-[var(--ob-surface)] text-[var(--ob-ink)]'
                        : 'text-[var(--ob-ink-secondary)] hover:bg-[var(--ob-raised)]/50'
                    }`}
                  >
                    <Icon
                      size={16}
                      strokeWidth={1.5}
                      className={`shrink-0 ${
                        active ? 'text-[var(--ob-accent)]' : 'text-[var(--ob-ink-muted)]'
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-medium">{item.label}</div>
                      <div className="hidden text-xs text-[var(--ob-ink-muted)] sm:block">
                        {item.subtitle}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="flex flex-col justify-between overflow-x-auto lg:col-span-7">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--ob-hairline)] bg-[var(--ob-raised)]/60 font-medium text-[var(--ob-ink-secondary)]">
                    <th className="px-5 py-3">Product Name</th>
                    <th className="px-4 py-3 text-right">Quantity</th>
                    <th className="px-4 py-3">Unit</th>
                    <th className="px-5 py-3">Draft PO Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--ob-hairline)] bg-[var(--ob-surface)]">
                  <tr>
                    <td className="px-5 py-3.5 font-medium text-[var(--ob-ink)]">
                      Catalog Match Field
                    </td>
                    <td className="font-mono-ledger px-4 py-3.5 text-right text-[var(--ob-ink-secondary)]">
                      Numeric
                    </td>
                    <td className="font-mono-ledger px-4 py-3.5 text-[var(--ob-ink-secondary)]">
                      Standard
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center gap-1.5 rounded bg-[var(--ob-confirmed-bg)] px-2 py-0.5 font-medium text-[var(--ob-confirmed)]">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[var(--ob-confirmed)]"
                          aria-hidden="true"
                        />
                        Confirmed
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-medium text-[var(--ob-ink)]">
                      Unclear Line Field
                    </td>
                    <td className="font-mono-ledger px-4 py-3.5 text-right text-[var(--ob-ink-secondary)]">
                      Ambiguous
                    </td>
                    <td className="font-mono-ledger px-4 py-3.5 text-[var(--ob-ink-secondary)]">
                      Unstated
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center gap-1.5 rounded bg-[var(--ob-flagged-bg)] px-2 py-0.5 font-medium text-[var(--ob-flagged)]">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[var(--ob-flagged)]"
                          aria-hidden="true"
                        />
                        Flagged for Confirmation
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ob-hairline)] bg-[var(--ob-bg)]/50 px-5 py-2.5 text-xs text-[var(--ob-ink-muted)]">
                <span>{previewDetail.sourceType}</span>
                <span className="font-mono-ledger">{previewDetail.parsingFocus}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
