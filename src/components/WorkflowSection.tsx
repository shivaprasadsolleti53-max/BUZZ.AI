import { useState } from 'react'
import { Inbox, FileSpreadsheet, AlertCircle, ClipboardCheck, Volume2, VolumeX } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import { isSpeechSynthesisSupported, speakText, stopSpeaking } from '../utils/voiceAssistant'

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
  const { ref, visible } = useReveal<HTMLElement>()
  const [activeStep, setActiveStep] = useState(0)
  const [speaking, setSpeaking] = useState(false)
  const ttsSupported = isSpeechSynthesisSupported()

  function handleSpeakWorkflow() {
    if (speaking) {
      stopSpeaking()
      setSpeaking(false)
      return
    }

    const step = steps[activeStep]
    const narration = `Step ${step.number}: ${step.title}. ${step.description}`
    speakText(narration, {
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
    })
  }

  return (
    <section
      id="workflow"
      ref={ref}
      className="border-b border-[var(--ob-hairline)] bg-[var(--ob-bg)] py-20 sm:py-28"
    >
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-8 ob-reveal ${
          visible ? 'ob-reveal-visible' : ''
        }`}
      >
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div
              className="h-0.5 w-12 rounded-full"
              style={{ background: 'var(--ob-gradient-primary)' }}
              aria-hidden="true"
            />
            <h2 className="font-display mt-4 text-3xl font-normal tracking-[-0.02em] text-[var(--ob-ink)] sm:text-4xl">
              Four-step workflow from incoming message to dispatch list
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ob-ink-secondary)]">
              Designed around a repeated daily wholesale intake routine so distributors consolidate
              incoming orders without transcribing every message by hand.
            </p>
          </div>

          {ttsSupported && (
            <button
              type="button"
              onClick={handleSpeakWorkflow}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] px-4 text-xs font-medium text-[var(--ob-ink)] transition-[background-color,transform] duration-150 ease-[var(--ob-ease)] hover:bg-[var(--ob-raised)] active:scale-[0.98]"
            >
              {speaking ? (
                <>
                  <VolumeX size={15} strokeWidth={1.5} className="text-[var(--ob-accent)]" />
                  <span>Stop step audio</span>
                </>
              ) : (
                <>
                  <Volume2 size={15} strokeWidth={1.5} className="text-[var(--ob-accent)]" />
                  <span>Listen to Step {steps[activeStep].number}</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Animated progress track across steps */}
        <div className="mt-10 h-1 w-full overflow-hidden rounded-full bg-[var(--ob-raised)]">
          <div
            className="h-full rounded-full transition-[width] duration-300 ease-[var(--ob-ease)]"
            style={{
              width: `${((activeStep + 1) / steps.length) * 100}%`,
              background: 'var(--ob-gradient-primary)',
            }}
          />
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] shadow-[0_8px_24px_rgba(31,27,22,0.05)]">
          <div className="grid divide-y divide-[var(--ob-hairline)] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isSelected = activeStep === index
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => {
                    setActiveStep(index)
                    if (speaking) {
                      stopSpeaking()
                      setSpeaking(false)
                    }
                  }}
                  style={
                    isSelected
                      ? { background: 'var(--ob-gradient-surface)' }
                      : undefined
                  }
                  className={`flex flex-col justify-between p-6 text-left transition-[background-color] duration-200 ease-[var(--ob-ease)] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--ob-accent)] ${
                    isSelected ? '' : 'hover:bg-[var(--ob-bg)]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono-ledger text-xs font-medium ${
                          isSelected ? 'text-[var(--ob-accent)]' : 'text-[var(--ob-ink-muted)]'
                        }`}
                      >
                        [{step.number}]
                      </span>
                      <Icon
                        size={18}
                        strokeWidth={1.5}
                        className={
                          isSelected ? 'text-[var(--ob-accent)]' : 'text-[var(--ob-ink-muted)]'
                        }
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
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
