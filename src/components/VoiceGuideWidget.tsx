import { useEffect, useRef, useState } from 'react'
import { Mic, MicOff, Volume2, VolumeX, X, ArrowUpRight, MessageSquare } from 'lucide-react'
import {
  getSpeechRecognitionConstructor,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  speakText,
  stopSpeaking,
  type SpeechRecognitionInstance,
} from '../utils/voiceAssistant'

interface AssistantTopic {
  id: string
  label: string
  answer: string
  targetId?: string
}

const topics: AssistantTopic[] = [
  {
    id: 'workflow',
    label: 'How OrderBridge works',
    answer:
      'OrderBridge receives retailer voice notes, order photos, and text messages, extracts Product Name, Quantity, and Unit into a draft purchase order, flags unclear lines for confirmation, and compiles confirmed items into one distributor list.',
    targetId: 'workflow',
  },
  {
    id: 'matching',
    label: 'Product matching & quantities',
    answer:
      'OrderBridge focuses on two core wholesale problems: matching shorthand or phonetic item names to the distributor catalog, and flagging missing units or ambiguous quantities instead of guessing silently.',
    targetId: 'technical-focus',
  },
  {
    id: 'structurer',
    label: 'Try voice order input',
    answer:
      'You can speak or type your own order lines in the Interactive Draft PO Structurer. Lines with a product name, numeric quantity, and unit are marked Confirmed, while incomplete lines are marked Flagged for Confirmation.',
    targetId: 'structurer',
  },
  {
    id: 'pricing',
    label: 'Distributor pricing',
    answer:
      'OrderBridge costs between 1,499 and 4,999 rupees per month per distributor: Standard at 1,499 rupees, Operations at 2,999 rupees, and Integrated with billing or ERP integration at 4,999 rupees per month.',
    targetId: 'pricing',
  },
  {
    id: 'onboarding',
    label: 'Start onboarding',
    answer:
      'Open the onboarding section to submit your Distributor Name, Contact Number, Approximate Order Volume, and Integration Requirements.',
    targetId: 'onboarding',
  },
]

function resolveVoiceQuery(query: string): AssistantTopic {
  const lower = query.toLowerCase()
  if (lower.includes('price') || lower.includes('pricing') || lower.includes('cost') || lower.includes('plan')) {
    return topics[3]
  }
  if (lower.includes('match') || lower.includes('quantit') || lower.includes('ambiguous') || lower.includes('tech')) {
    return topics[1]
  }
  if (lower.includes('structur') || lower.includes('try') || lower.includes('test') || lower.includes('draft') || lower.includes('dictat')) {
    return topics[2]
  }
  if (lower.includes('onboard') || lower.includes('contact') || lower.includes('form') || lower.includes('start') || lower.includes('setup')) {
    return topics[4]
  }
  return topics[0]
}

export function VoiceGuideWidget() {
  const [open, setOpen] = useState(false)
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [listening, setListening] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [activeTopic, setActiveTopic] = useState<AssistantTopic>(topics[0])
  const [statusNote, setStatusNote] = useState<string | null>(null)
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null)

  const micSupported = isSpeechRecognitionSupported()
  const ttsSupported = isSpeechSynthesisSupported()

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop()
      stopSpeaking()
    }
  }, [])

  function triggerTopic(topic: AssistantTopic) {
    setActiveTopic(topic)
    setStatusNote(null)

    if (topic.targetId) {
      document.getElementById(topic.targetId)?.scrollIntoView({ behavior: 'smooth' })
    }

    if (voiceEnabled && ttsSupported) {
      speakText(topic.answer, {
        onStart: () => setSpeaking(true),
        onEnd: () => setSpeaking(false),
      })
    }
  }

  function handleListenToggle() {
    if (listening) {
      recognitionRef.current?.stop()
      setListening(false)
      return
    }

    const RecognitionCtor = getSpeechRecognitionConstructor()
    if (!RecognitionCtor) {
      setStatusNote('Voice input is unavailable in this browser. Choose a topic below instead.')
      return
    }

    stopSpeaking()
    setSpeaking(false)
    setStatusNote(null)

    const recognition = new RecognitionCtor()
    recognition.continuous = false
    recognition.interimResults = true
    recognition.lang = 'en-IN'

    recognition.onresult = (event) => {
      let combined = ''
      let hasFinal = false
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i]
        combined += result[0].transcript
        if (result.isFinal) hasFinal = true
      }
      const cleaned = combined.trim()
      setTranscript(cleaned)

      if (hasFinal && cleaned) {
        const matched = resolveVoiceQuery(cleaned)
        triggerTopic(matched)
      }
    }

    recognition.onerror = () => {
      setListening(false)
      setStatusNote('Could not capture microphone audio. Check microphone permissions or select a topic.')
    }

    recognition.onend = () => {
      setListening(false)
    }

    recognitionRef.current = recognition
    setListening(true)
    recognition.start()
  }

  function toggleMute() {
    if (voiceEnabled) {
      stopSpeaking()
      setSpeaking(false)
    }
    setVoiceEnabled((prev) => !prev)
  }

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          className="ob-row-enter w-[320px] overflow-hidden rounded-2xl border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] shadow-[0_16px_40px_rgba(31,27,22,0.16)] sm:w-[360px]"
          role="dialog"
          aria-label="OrderBridge Voice Assistant"
        >
          <div
            className="flex items-center justify-between px-4 py-3 text-white"
            style={{ background: 'var(--ob-gradient-primary)' }}
          >
            <div className="flex items-center gap-2">
              <MessageSquare size={16} strokeWidth={1.5} />
              <span className="text-sm font-medium">OrderBridge Voice Guide</span>
            </div>
            <div className="flex items-center gap-1.5">
              {ttsSupported && (
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={voiceEnabled ? 'Mute voice replies' : 'Enable voice replies'}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md text-white/90 transition-colors hover:bg-white/15"
                >
                  {voiceEnabled ? <Volume2 size={15} strokeWidth={1.5} /> : <VolumeX size={15} strokeWidth={1.5} />}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  stopSpeaking()
                  recognitionRef.current?.stop()
                  setListening(false)
                  setSpeaking(false)
                  setOpen(false)
                }}
                aria-label="Close voice assistant"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-white/90 transition-colors hover:bg-white/15"
              >
                <X size={15} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleListenToggle}
                className={`inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-lg border px-3 text-xs font-medium transition-[background-color,border-color,transform] duration-150 ease-[var(--ob-ease)] active:scale-[0.98] ${
                  listening
                    ? 'border-[var(--ob-accent)] bg-[var(--ob-accent-tint)] text-[var(--ob-accent)]'
                    : 'border-[var(--ob-hairline-strong)] bg-[var(--ob-bg)] text-[var(--ob-ink)] hover:bg-[var(--ob-raised)]'
                }`}
              >
                {listening ? (
                  <>
                    <MicOff size={15} strokeWidth={1.5} />
                    <span>Listening... tap to stop</span>
                  </>
                ) : (
                  <>
                    <Mic size={15} strokeWidth={1.5} />
                    <span>{micSupported ? 'Ask by voice' : 'Voice unavailable'}</span>
                  </>
                )}
              </button>

              {speaking && (
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking()
                    setSpeaking(false)
                  }}
                  className="inline-flex h-9 items-center rounded-lg border border-[var(--ob-hairline-strong)] px-3 text-xs font-medium text-[var(--ob-ink-secondary)] hover:bg-[var(--ob-raised)]"
                >
                  Stop audio
                </button>
              )}
            </div>

            {transcript && (
              <p className="font-mono-ledger mt-2.5 rounded-lg bg-[var(--ob-bg)] px-3 py-2 text-xs text-[var(--ob-ink-secondary)]">
                Heard: {transcript}
              </p>
            )}

            {statusNote && (
              <p className="mt-2.5 text-xs text-[var(--ob-accent)]">{statusNote}</p>
            )}

            <div className="mt-3 rounded-xl border border-[var(--ob-hairline)] bg-[var(--ob-bg)] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[var(--ob-ink)]">
                  {activeTopic.label}
                </span>
                {activeTopic.targetId && (
                  <a
                    href={`#${activeTopic.targetId}`}
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ob-accent)] hover:underline"
                  >
                    <span>Jump</span>
                    <ArrowUpRight size={13} strokeWidth={1.5} />
                  </a>
                )}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ob-ink-secondary)]">
                {activeTopic.answer}
              </p>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {topics.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => triggerTopic(topic)}
                  className={`rounded-md border px-2.5 py-1 text-xs transition-[background-color,border-color,color] duration-150 ${
                    activeTopic.id === topic.id
                      ? 'border-[var(--ob-accent)] bg-[var(--ob-accent-tint)] font-medium text-[var(--ob-accent)]'
                      : 'border-[var(--ob-hairline)] bg-[var(--ob-surface)] text-[var(--ob-ink-secondary)] hover:bg-[var(--ob-raised)] hover:text-[var(--ob-ink)]'
                  }`}
                >
                  {topic.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="ob-btn-gradient inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-white transition-[transform,box-shadow] duration-150 ease-[var(--ob-ease)] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ob-accent)]"
        aria-expanded={open}
        aria-label="Toggle OrderBridge Voice Assistant"
      >
        <Mic size={16} strokeWidth={1.5} />
        <span>Voice guide</span>
      </button>
    </div>
  )
}
