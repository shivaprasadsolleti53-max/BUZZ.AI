import { ArrowRight, Mic, Camera, MessageSquareText } from 'lucide-react'
import heroDispatchImg from '../assets/hero-dispatch.jpg'

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--ob-hairline)] bg-[var(--ob-bg)]">
      {/* Desktop full-bleed wholesale dispatch scene with calm negative space on the left */}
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
          {/* Gentle #f7f4ee wash on the left half so headline contrast stays crisp at all widths */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, var(--ob-bg) 0%, var(--ob-bg) 38%, rgba(247,244,238,0.6) 52%, transparent 66%)',
            }}
          />
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-8 sm:pt-24 sm:pb-20">
        <div className="max-w-[34rem]">
          <div className="ob-hero-enter h-0.5 w-10 bg-[var(--ob-accent)]" aria-hidden="true" />
          <h1 className="font-display ob-hero-enter mt-5 text-[38px] leading-[1.06] font-normal tracking-[-0.025em] text-[var(--ob-ink)] sm:text-[56px] sm:leading-[1.04] sm:tracking-[-0.03em]">
            Turn scattered retailer orders into one clean purchase order list
          </h1>
          <p className="ob-hero-enter-delay-1 mt-5 max-w-[33rem] text-base leading-[1.6] text-[var(--ob-ink-secondary)] sm:text-lg sm:leading-[1.6]">
            Retailers send voice notes, order photos, and text messages. OrderBridge converts every
            line into product names, quantities, and a draft purchase order, then flags unclear
            items for confirmation before dispatch.
          </p>

          <div className="ob-hero-enter-delay-2 mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#workflow"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--ob-accent)] px-5 text-sm font-medium text-white transition-[background-color,transform] duration-150 ease-[var(--ob-ease)] hover:bg-[var(--ob-accent-hover)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ob-accent)]"
            >
              <span>Explore workflow</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </a>
            <a
              href="#pricing"
              className="inline-flex h-11 items-center rounded-lg border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] px-5 text-sm font-medium text-[var(--ob-ink)] transition-[background-color,transform] duration-150 ease-[var(--ob-ease)] hover:bg-[var(--ob-raised)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ob-accent)]"
            >
              View pricing
            </a>
          </div>
        </div>

        {/* Mobile scene image stacked cleanly after actions */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[var(--ob-hairline)] bg-[var(--ob-surface)] lg:hidden">
          <img
            src={heroDispatchImg}
            alt="Wholesale dispatch clipboard, blank order slip, brass weight, and voice recorder on a warm paper desk"
            className="h-52 w-full object-cover object-[78%_50%]"
          />
        </div>

        {/* Structural Draft PO Mapping Preview rising from the lower edge */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] shadow-[0_8px_24px_rgba(31,27,22,0.06)] lg:mt-20">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ob-hairline)] px-5 py-3.5 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[var(--ob-accent)]" aria-hidden="true" />
              <span className="text-sm font-medium text-[var(--ob-ink)]">
                Structural Order Mapping
              </span>
            </div>
            <span className="font-mono-ledger text-xs text-[var(--ob-ink-muted)]">
              Input Channel: Voice / Photo / Text
            </span>
          </div>

          <div className="grid divide-y divide-[var(--ob-hairline)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <div className="grid grid-cols-3 divide-x divide-[var(--ob-hairline)] bg-[var(--ob-bg)]/55 lg:col-span-5 lg:grid-cols-1 lg:divide-x-0 lg:divide-y">
              <div className="flex items-center gap-3 px-4 py-3.5 sm:px-6">
                <Mic size={16} strokeWidth={1.5} className="shrink-0 text-[var(--ob-ink-muted)]" />
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[var(--ob-ink)]">Voice</div>
                  <div className="hidden text-xs text-[var(--ob-ink-muted)] sm:block">
                    Audio retailer note
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-3.5 sm:px-6">
                <Camera size={16} strokeWidth={1.5} className="shrink-0 text-[var(--ob-ink-muted)]" />
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[var(--ob-ink)]">Photo</div>
                  <div className="hidden text-xs text-[var(--ob-ink-muted)] sm:block">
                    Order slip image
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-3.5 sm:px-6">
                <MessageSquareText
                  size={16}
                  strokeWidth={1.5}
                  className="shrink-0 text-[var(--ob-ink-muted)]"
                />
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[var(--ob-ink)]">Text</div>
                  <div className="hidden text-xs text-[var(--ob-ink-muted)] sm:block">
                    Unstructured message
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto lg:col-span-7">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--ob-hairline)] bg-[var(--ob-raised)]/55 font-medium text-[var(--ob-ink-secondary)]">
                    <th className="px-5 py-3">Product Name</th>
                    <th className="px-4 py-3 text-right">Quantity</th>
                    <th className="px-4 py-3">Unit</th>
                    <th className="px-5 py-3">Draft PO Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--ob-hairline)]">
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
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
