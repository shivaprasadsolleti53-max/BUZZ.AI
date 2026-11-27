import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CheckCircle2, Mic, MicOff } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import {
  getSpeechRecognitionConstructor,
  isSpeechRecognitionSupported,
  type SpeechRecognitionInstance,
} from '../utils/voiceAssistant'

interface FormValues {
  distributorName: string
  contactNumber: string
  orderVolume: string
  integrationRequirements: string
}

interface FormErrors {
  distributorName?: string
  contactNumber?: string
  orderVolume?: string
  integrationRequirements?: string
}

type DictationField = 'distributorName' | 'integrationRequirements'

const initialValues: FormValues = {
  distributorName: '',
  contactNumber: '',
  orderVolume: '',
  integrationRequirements: '',
}

export function OnboardingSection() {
  const { ref, visible } = useReveal<HTMLElement>()
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null)
  const [activeMicField, setActiveMicField] = useState<DictationField | null>(null)
  const [voiceNote, setVoiceNote] = useState<string | null>(null)

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null)
  const micSupported = isSpeechRecognitionSupported()

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop()
    }
  }, [])

  function handleDictateField(field: DictationField) {
    if (activeMicField === field) {
      recognitionRef.current?.stop()
      setActiveMicField(null)
      return
    }

    const RecognitionCtor = getSpeechRecognitionConstructor()
    if (!RecognitionCtor) {
      setVoiceNote('Browser voice dictation is unavailable here. Please type your details below.')
      return
    }

    recognitionRef.current?.stop()
    setVoiceNote(null)

    const recognition = new RecognitionCtor()
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = 'en-IN'

    recognition.onresult = (event) => {
      const spoken = Array.from({ length: event.results.length })
        .map((_, idx) => event.results[idx][0].transcript.trim())
        .filter(Boolean)
        .join(' ')

      if (spoken) {
        setValues((prev) => ({
          ...prev,
          [field]: prev[field].trim() ? `${prev[field].trim()} ${spoken}` : spoken,
        }))
      }
    }

    recognition.onerror = () => {
      setActiveMicField(null)
      setVoiceNote('Could not capture voice input. Check microphone permissions or type directly.')
    }

    recognition.onend = () => {
      setActiveMicField(null)
    }

    recognitionRef.current = recognition
    setActiveMicField(field)
    recognition.start()
  }

  function validate(current: FormValues): FormErrors {
    const nextErrors: FormErrors = {}

    if (!current.distributorName.trim()) {
      nextErrors.distributorName = 'Enter the distributor or business name'
    }

    const digitsOnly = current.contactNumber.replace(/[\s\-+()]/g, '')
    if (!digitsOnly) {
      nextErrors.contactNumber = 'Enter a contact phone number'
    } else if (!/^\d{7,15}$/.test(digitsOnly)) {
      nextErrors.contactNumber = 'Enter a valid phone number (7 to 15 digits)'
    }

    if (!current.orderVolume) {
      nextErrors.orderVolume = 'Select approximate daily order volume'
    }

    if (!current.integrationRequirements.trim()) {
      nextErrors.integrationRequirements =
        'Specify billing or ERP integration requirements, or indicate standalone export'
    }

    return nextErrors
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationErrors = validate(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      setSubmittedData({
        distributorName: values.distributorName.trim(),
        contactNumber: values.contactNumber.trim(),
        orderVolume: values.orderVolume,
        integrationRequirements: values.integrationRequirements.trim(),
      })
    }
  }

  return (
    <section
      id="onboarding"
      ref={ref}
      className="bg-[var(--ob-bg)] py-20 sm:py-28"
      style={{ backgroundImage: 'var(--ob-gradient-wash)' }}
    >
      <div
        className={`mx-auto grid max-w-6xl gap-12 px-4 sm:px-8 lg:grid-cols-12 ob-reveal ${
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
            Request distributor onboarding
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ob-ink-secondary)]">
            Share your distribution business details, approximate daily order volume, and billing
            integration requirements—by keyboard or voice dictation—to configure an OrderBridge
            workflow.
          </p>

          <dl className="mt-8 space-y-4 border-t border-[var(--ob-hairline)] pt-6 text-sm">
            <div>
              <dt className="font-medium text-[var(--ob-ink)]">Input Channels</dt>
              <dd className="mt-0.5 text-[var(--ob-ink-secondary)]">
                Voice notes, order photos, text messages
              </dd>
            </div>
            <div>
              <dt className="font-medium text-[var(--ob-ink)]">Output Format</dt>
              <dd className="mt-0.5 text-[var(--ob-ink-secondary)]">
                Consolidated Draft PO list with Confirmed and Flagged for Confirmation rows
              </dd>
            </div>
            <div>
              <dt className="font-medium text-[var(--ob-ink)]">Subscription Range</dt>
              <dd className="font-mono-ledger mt-0.5 text-[var(--ob-ink-secondary)]">
                ₹1,499–₹4,999/month per distributor
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          {submittedData ? (
            <div
              className="ob-row-enter ob-surface-gradient rounded-2xl border border-[var(--ob-hairline-strong)] p-6 shadow-[0_10px_28px_rgba(31,27,22,0.06)] sm:p-8"
              role="status"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  size={20}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-[var(--ob-confirmed)]"
                />
                <div>
                  <h3 className="text-base font-medium text-[var(--ob-ink)]">
                    Onboarding inquiry recorded
                  </h3>
                  <p className="mt-1 text-sm text-[var(--ob-ink-secondary)]">
                    Your distributor details have been validated and prepared for onboarding setup.
                  </p>
                </div>
              </div>

              <dl className="mt-6 grid gap-4 rounded-xl border border-[var(--ob-hairline)] bg-[var(--ob-bg)] p-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[var(--ob-ink-muted)]">Distributor Name</dt>
                  <dd className="mt-1 font-medium text-[var(--ob-ink)]">
                    {submittedData.distributorName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--ob-ink-muted)]">Contact Number</dt>
                  <dd className="font-mono-ledger mt-1 text-[var(--ob-ink)]">
                    {submittedData.contactNumber}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--ob-ink-muted)]">Approximate Order Volume</dt>
                  <dd className="mt-1 text-[var(--ob-ink)]">{submittedData.orderVolume}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--ob-ink-muted)]">Integration Requirements</dt>
                  <dd className="mt-1 text-[var(--ob-ink)]">
                    {submittedData.integrationRequirements}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => {
                  setSubmittedData(null)
                  setValues(initialValues)
                  setErrors({})
                }}
                className="mt-6 inline-flex h-10 items-center rounded-lg border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] px-4 text-sm font-medium text-[var(--ob-ink)] transition-[background-color,transform] duration-150 ease-[var(--ob-ease)] hover:bg-[var(--ob-raised)] active:scale-[0.98]"
              >
                Submit another inquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="ob-surface-gradient rounded-2xl border border-[var(--ob-hairline-strong)] p-6 shadow-[0_10px_28px_rgba(31,27,22,0.06)] sm:p-8"
            >
              {voiceNote && (
                <p className="mb-4 text-xs text-[var(--ob-accent)]">{voiceNote}</p>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="distributorName"
                      className="block text-sm font-medium text-[var(--ob-ink)]"
                    >
                      Distributor Name
                    </label>
                    {micSupported && (
                      <button
                        type="button"
                        onClick={() => handleDictateField('distributorName')}
                        aria-label="Dictate Distributor Name"
                        className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-medium transition-colors ${
                          activeMicField === 'distributorName'
                            ? 'bg-[var(--ob-accent-tint)] text-[var(--ob-accent)]'
                            : 'text-[var(--ob-ink-muted)] hover:bg-[var(--ob-raised)] hover:text-[var(--ob-ink)]'
                        }`}
                      >
                        {activeMicField === 'distributorName' ? (
                          <MicOff size={12} strokeWidth={1.5} />
                        ) : (
                          <Mic size={12} strokeWidth={1.5} />
                        )}
                        <span>{activeMicField === 'distributorName' ? 'Stop' : 'Speak'}</span>
                      </button>
                    )}
                  </div>
                  <input
                    id="distributorName"
                    name="distributorName"
                    type="text"
                    value={values.distributorName}
                    onChange={(event) =>
                      setValues((prev) => ({ ...prev, distributorName: event.target.value }))
                    }
                    className="mt-2 h-10 w-full rounded-lg border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] px-3 text-sm text-[var(--ob-ink)] transition-[border-color] duration-150 focus:border-[var(--ob-accent)] focus:outline-none"
                  />
                  {errors.distributorName && (
                    <p className="mt-1.5 text-xs text-[var(--ob-error)]">
                      {errors.distributorName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contactNumber"
                    className="block text-sm font-medium text-[var(--ob-ink)]"
                  >
                    Contact Number
                  </label>
                  <input
                    id="contactNumber"
                    name="contactNumber"
                    type="tel"
                    value={values.contactNumber}
                    onChange={(event) =>
                      setValues((prev) => ({ ...prev, contactNumber: event.target.value }))
                    }
                    className="font-mono-ledger mt-2 h-10 w-full rounded-lg border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] px-3 text-sm text-[var(--ob-ink)] transition-[border-color] duration-150 focus:border-[var(--ob-accent)] focus:outline-none"
                  />
                  {errors.contactNumber && (
                    <p className="mt-1.5 text-xs text-[var(--ob-error)]">
                      {errors.contactNumber}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="orderVolume"
                  className="block text-sm font-medium text-[var(--ob-ink)]"
                >
                  Approximate Order Volume
                </label>
                <select
                  id="orderVolume"
                  name="orderVolume"
                  value={values.orderVolume}
                  onChange={(event) =>
                    setValues((prev) => ({ ...prev, orderVolume: event.target.value }))
                  }
                  className="mt-2 h-10 w-full rounded-lg border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] px-3 text-sm text-[var(--ob-ink)] transition-[border-color] duration-150 focus:border-[var(--ob-accent)] focus:outline-none"
                >
                  <option value="">Select volume tier</option>
                  <option value="Low-to-moderate daily volume">Low-to-moderate daily volume</option>
                  <option value="Moderate-to-high daily volume">
                    Moderate-to-high daily volume
                  </option>
                  <option value="High daily volume with ERP integration">
                    High daily volume with ERP integration
                  </option>
                </select>
                {errors.orderVolume && (
                  <p className="mt-1.5 text-xs text-[var(--ob-error)]">{errors.orderVolume}</p>
                )}
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="integrationRequirements"
                    className="block text-sm font-medium text-[var(--ob-ink)]"
                  >
                    Integration Requirements
                  </label>
                  {micSupported && (
                    <button
                      type="button"
                      onClick={() => handleDictateField('integrationRequirements')}
                      aria-label="Dictate Integration Requirements"
                      className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-medium transition-colors ${
                        activeMicField === 'integrationRequirements'
                          ? 'bg-[var(--ob-accent-tint)] text-[var(--ob-accent)]'
                          : 'text-[var(--ob-ink-muted)] hover:bg-[var(--ob-raised)] hover:text-[var(--ob-ink)]'
                      }`}
                    >
                      {activeMicField === 'integrationRequirements' ? (
                        <MicOff size={12} strokeWidth={1.5} />
                      ) : (
                        <Mic size={12} strokeWidth={1.5} />
                      )}
                      <span>
                        {activeMicField === 'integrationRequirements' ? 'Stop' : 'Speak'}
                      </span>
                    </button>
                  )}
                </div>
                <textarea
                  id="integrationRequirements"
                  name="integrationRequirements"
                  rows={3}
                  value={values.integrationRequirements}
                  onChange={(event) =>
                    setValues((prev) => ({
                      ...prev,
                      integrationRequirements: event.target.value,
                    }))
                  }
                  placeholder="Describe billing or ERP software, or specify standalone CSV export"
                  className="mt-2 w-full rounded-lg border border-[var(--ob-hairline-strong)] bg-[var(--ob-surface)] p-3 text-sm text-[var(--ob-ink)] placeholder:text-[var(--ob-ink-muted)] transition-[border-color] duration-150 focus:border-[var(--ob-accent)] focus:outline-none"
                />
                {errors.integrationRequirements && (
                  <p className="mt-1.5 text-xs text-[var(--ob-error)]">
                    {errors.integrationRequirements}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="ob-btn-gradient mt-6 inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-medium text-white transition-[transform,box-shadow] duration-150 ease-[var(--ob-ease)] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ob-accent)]"
              >
                Submit onboarding inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
