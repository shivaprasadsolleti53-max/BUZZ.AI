import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Mic,
  MicOff,
  Camera,
  MessageSquareText,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { parseOrderLines, type InputChannel } from '../utils/orderParser'
import { useReveal } from '../hooks/useReveal'
import {
  getSpeechRecognitionConstructor,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  speakText,
  stopSpeaking,
  type SpeechRecognitionInstance,
} from '../utils/voiceAssistant'

const channels: { id: InputChannel; label: string; icon: typeof Mic }[] = [
  { id: 'Voice', label: 'Voice', icon: Mic },
  { id: 'Photo', label: 'Photo', icon: Camera },
  { id: 'Text', label: 'Text', icon: MessageSquareText },
]

export function DraftPOStructurer() {
  const { ref, visible } = useReveal<HTMLElement>()
  const [channel, setChannel] = useState<InputChannel>('Text')
  const [rawInput, setRawInput] = useState('')
  const [listening, setListening] = useState(false)
  const [interimText, setInterimText] = useState('')
  const [voiceMessage, setVoiceMessage] = useState<string | null>(null)
  const [speakingSummary, setSpeakingSummary] = useState(false)

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null)
  const micSupported = isSpeechRecognitionSupported()
  const ttsSupported = isSpeechSynthesisSupported()

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop()
      stopSpeaking()
    }
  }, [])

  const rows = useMemo(
    () => parseOrderLines(rawInput, channel),
    [rawInput, channel],
  )

  const confirmedCount = rows.filter((row) => row.status === 'Confirmed').length
  const flaggedCount = rows.filter(
    (row) => row.status === 'Flagged for Confirmation',
  ).length

  function handleVoiceDictation() {
    if (listening) {
      recognitionRef.current?.stop()
      setListening(false)
      setInterimText('')
      return
    }

    const RecognitionCtor = getSpeechRecognitionConstructor()
    if (!RecognitionCtor) {
      setVoiceMessage(
        'Browser speech recognition is unavailable here. Type or paste order lines directly below.',
      )
      return
    }

    stopSpeaking()
    setSpeakingSummary(false)
    setVoiceMessage(null)
    setChannel('Voice')

    const recognition = new RecognitionCtor()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = 'en-IN'

    recognition.onresult = (event) => {
      let interim = ''
      const finalizedLines: string[] = []

      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i]
        const text = result[0].transcript.trim()
        if (!text) continue
        if (result.isFinal) {
          finalizedLines.push(text)
        } else {
          interim += `${text} `
        }
      }

      setInterimText(interim.trim())

      if (finalizedLines.length > 0) {
        setRawInput((prev) => {
          const prefix = prev.trim() ? `${prev.trimEnd()}\n` : ''
          return `${prefix}${finalizedLines.join('\n')}`
        })
      }
    }

    recognition.onerror = () => {
      setListening(false)
      setInterimText('')
      setVoiceMessage('Microphone capture stopped. Verify microphone access or type lines below.')
    }

    recognition.onend = () => {
      setListening(false)
      setInterimText('')
    }

    recognitionRef.current = recognition
    setListening(true)
    recognition.start()
  }

  function handleReadSummary() {
    if (speakingSummary) {
      stopSpeaking()
      setSpeakingSummary(false)
      return
    }

    if (rows.length === 0) return

    const flaggedItems = rows
      .filter((r) => r.status === 'Flagged for Confirmation')
      .map((r) => `${r.productName}, ${r.flagReason ?? 'needs confirmation'}`)

    const summaryText =
      flaggedItems.length > 0
        ? `Draft purchase order has ${rows.length} lines from ${channel}. ${confirmedCount} confirmed, and ${flaggedCount} flagged for confirmation: ${flaggedItems.join('. ')}.`
        : `Draft purchase order has ${rows.length} confirmed lines from ${channel}. No items flagged for confirmation.`

    speakText(summaryText, {
      onStart: () => setSpeakingSummary(true),
      onEnd: () => setSpeakingSummary(false),
    })
  }

  return (
    <section
      id="structurer"
      ref={ref}
      className="border-b border-[var(--ob-hairline)] bg-[var(--ob-bg)] py-20 sm:py-28"
    >
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-8 ob-reveal ${
          visible ? 'ob-reveal-visible' : ''
        }`}
      >
        <div className="max-w-2xl">
          <div
            className="h-0.5 w-12 rounded-full"
            style={{ background: 'var(--ob-gradient-primary)' }}
            aria-hidden="true"
          />
          <h2 className="font-display mt-4 text-3xl font-normal tracking-[-0.02em] text-[var(--ob-ink)] sm:text-4xl">
            Interactive Draft PO Structurer
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ob-ink-secondary)]">
            Start from a blank slate—type or dictate your own order lines aloud. Clear items
            structure into Confirmed rows while lines missing a quantity, unit, or exact count
            move to Flagged for Confirmation.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="ob-surface-gradient flex flex-col rounded-2xl border border-[var(--ob-hairline-strong)] p-5 shadow-[0_8px_24px_rgba(31,27,22,0.05)] lg:col-span-5">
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

            {/* Voice Order Assistant Bar */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--ob-hairline)] bg-[var(--ob-bg)] px-3.5 py-2.5">
              <button
                type="button"
                onClick={handleVoiceDictation}
                className={`inline-flex h-8 items-center gap-2 rounded-lg px-3 text-xs font-medium transition-[background-color,color,transform] duration-150 ease-[var(--ob-ease)] active:scale-[0.98] ${
                  listening
                    ? 'ob-btn-gradient text-white'
                    : 'border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] text-[var(--ob-ink)] hover:bg-[var(--ob-raised)]'
                }`}
              >
                {listening ? (
                  <>
                    <MicOff size={14} strokeWidth={1.5} />
                    <span>Stop dictation</span>
                  </>
                ) : (
                  <>
                    <Mic size={14} strokeWidth={1.5} className="text-[var(--ob-accent)]" />
                    <span>{micSupported ? 'Speak order lines' : 'Voice dictation'}</span>
                  </>
                )}
              </button>

              {listening ? (
                <div className="flex items-center gap-1.5" aria-live="polite">
                  <div className="flex h-4 items-center gap-0.5" aria-hidden="true">
                    <span className="ob-wave-bar h-3 w-0.5 rounded-full bg-[var(--ob-accent)]" />
                    <span
                      className="ob-wave-bar h-4 w-0.5 rounded-full bg-[var(--ob-accent)]"
                      style={{ animationDelay: '150ms' }}
                    />
                    <span
                      className="ob-wave-bar h-2.5 w-0.5 rounded-full bg-[var(--ob-accent)]"
                      style={{ animationDelay: '300ms' }}
                    />
                    <span
                      className="ob-wave-bar h-3.5 w-0.5 rounded-full bg-[var(--ob-accent)]"
                      style={{ animationDelay: '450ms' }}
                    />
                  </div>
                  <span className="font-mono-ledger text-xs text-[var(--ob-accent)]">
                    Listening
                  </span>
                </div>
              ) : (
                <span className="text-xs text-[var(--ob-ink-muted)]">
                  Voice or keyboard entry
                </span>
              )}
            </div>

            {interimText && (
              <div
                className="font-mono-ledger mt-2 rounded-lg border border-[var(--ob-accent)]/25 bg-[var(--ob-accent-tint)] px-3 py-2 text-xs text-[var(--ob-accent)]"
                aria-live="polite"
              >
                Capturing: {interimText}
              </div>
            )}

            {voiceMessage && (
              <p className="mt-2 text-xs text-[var(--ob-accent)]">{voiceMessage}</p>
            )}

            <label
              htmlFor="order-input-textarea"
              className="mt-4 block text-xs font-medium text-[var(--ob-ink-secondary)]"
            >
              Unstructured order lines (one item per line)
            </label>
            <textarea
              id="order-input-textarea"
              rows={8}
              value={rawInput}
              onChange={(event) => setRawInput(event.target.value)}
              placeholder="Enter order lines here — one item per line"
              className="font-mono-ledger mt-2 w-full flex-1 resize-y rounded-lg border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] p-3.5 text-sm leading-relaxed text-[var(--ob-ink)] placeholder:text-[var(--ob-ink-muted)] transition-[border-color] duration-150 focus:border-[var(--ob-accent)] focus:outline-none"
            />

            <div className="mt-3 flex items-center justify-between text-xs text-[var(--ob-ink-muted)]">
              <span>Zero pre-filled orders — output reflects only your input</span>
              {rawInput.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setRawInput('')
                    stopSpeaking()
                    setSpeakingSummary(false)
                  }}
                  className="inline-flex items-center gap-1.5 rounded px-1.5 py-0.5 font-medium text-[var(--ob-ink)] transition-[background-color] duration-150 hover:bg-[var(--ob-raised)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ob-accent)]"
                >
                  <RotateCcw size={13} strokeWidth={1.5} />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-2xl border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] shadow-[0_8px_24px_rgba(31,27,22,0.05)] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ob-hairline)] px-6 py-4">
              <div>
                <h3 className="text-sm font-medium text-[var(--ob-ink)]">Draft Purchase Order</h3>
                <p className="font-mono-ledger mt-0.5 text-xs text-[var(--ob-ink-muted)]">
                  Input Channel: {channel}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="font-mono-ledger flex flex-wrap items-center gap-4 text-xs">
                  <span className="text-[var(--ob-ink-secondary)]">Lines: {rows.length}</span>
                  <span className="font-medium text-[var(--ob-confirmed)]">
                    Confirmed: {confirmedCount}
                  </span>
                  <span className="font-medium text-[var(--ob-flagged)]">
                    Flagged for Confirmation: {flaggedCount}
                  </span>
                </div>

                {ttsSupported && rows.length > 0 && (
                  <button
                    type="button"
                    onClick={handleReadSummary}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--ob-hairline-strong)] bg-[var(--ob-bg)] px-2.5 text-xs font-medium text-[var(--ob-ink)] transition-colors hover:bg-[var(--ob-raised)]"
                  >
                    {speakingSummary ? (
                      <>
                        <VolumeX size={13} strokeWidth={1.5} className="text-[var(--ob-accent)]" />
                        <span>Stop audio</span>
                      </>
                    ) : (
                      <>
                        <Volume2 size={13} strokeWidth={1.5} className="text-[var(--ob-accent)]" />
                        <span>Read PO</span>
                      </>
                    )}
                  </button>
                )}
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
                        No order lines entered yet. Speak or type items on the left to inspect live
                        structuring into Product Name, Quantity, Unit, and Draft PO Status.
                      </td>
                    </tr>
                  ) : (
                    rows.map((row) => (
                      <tr
                        key={row.id}
                        tabIndex={0}
                        className="ob-row-enter align-top transition-[background-color] duration-150 hover:bg-[var(--ob-bg)] focus-visible:bg-[var(--ob-raised)] focus-visible:outline-none"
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
