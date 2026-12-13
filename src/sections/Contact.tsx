import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  MapPin,
  Send,
} from 'lucide-react'
import { profile } from '../data/profile'
import { FORMSPREE_ENDPOINT } from '../config/contact'
import { Container } from '../components/layout/Container'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SocialLinks } from '../components/ui/SocialLinks'

interface FormState {
  name: string
  email: string
  message: string
}

type FormErrors = Partial<Record<keyof FormState, string>>
type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'
type CopyStatus = 'idle' | 'copied' | 'failed'

const emptyForm: FormState = { name: '', email: '', message: '' }

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {}

  if (form.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }

  const email = form.email.trim()
  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (form.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.'
  }

  return errors
}

export function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [submitError, setSubmitError] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')
  const formLoadedAt = useRef(0)

  useEffect(() => {
    formLoadedAt.current = Date.now()
  }, [])

  const updateField = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    if (status === 'error' || status === 'success') {
      setStatus('idle')
      setSubmitError('')
    }
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'submitting') return

    const nextErrors = validate(form)
    setErrors(nextErrors)

    const firstError = Object.keys(nextErrors)[0] as keyof FormState | undefined
    if (firstError) {
      document.getElementById(`contact-${firstError}`)?.focus()
      return
    }

    if (honeypot.trim().length > 0) {
      setStatus('error')
      setSubmitError(
        'Your message could not be sent. Please try again without filling hidden fields.',
      )
      return
    }

    if (formLoadedAt.current && Date.now() - formLoadedAt.current < 1500) {
      setStatus('error')
      setSubmitError(
        'Your message was submitted too quickly. Please try again in a moment.',
      )
      return
    }

    setStatus('submitting')
    setSubmitError('')

    try {
      const payload = new FormData()
      payload.append('name', form.name.trim())
      payload.append('email', form.email.trim())
      payload.append('message', form.message.trim())
      payload.append(
        '_subject',
        `Portfolio message from ${form.name.trim() || 'a visitor'}`,
      )
      payload.append('_gotcha', honeypot)

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: payload,
      })

      if (!response.ok) {
        let message = 'Something went wrong while sending your message.'
        try {
          const data = (await response.json()) as {
            error?: string
            errors?: { message?: string }[]
          }
          const details =
            data.errors
              ?.map((error) => error.message)
              .filter(Boolean)
              .join(' ') || data.error
          if (details) message = details
        } catch {
          // Keep the generic message when the response is not JSON.
        }
        throw new Error(message)
      }

      setStatus('success')
      setForm(emptyForm)
      setErrors({})
      setHoneypot('')
      formLoadedAt.current = Date.now()
    } catch (error) {
      setStatus('error')
      setSubmitError(
        error instanceof Error && error.message !== 'Failed to fetch'
          ? error.message
          : 'We could not reach the server. Please check your connection and try again, or email me directly.',
      )
    }
  }

  const resetForm = () => {
    setForm(emptyForm)
    setErrors({})
    setStatus('idle')
    setSubmitError('')
    setHoneypot('')
    formLoadedAt.current = Date.now()
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('copied')
      window.setTimeout(() => setCopyStatus('idle'), 2200)
    } catch {
      setCopyStatus('failed')
    }
  }

  const inputClass = (field: keyof FormState) =>
    `w-full rounded-xl border bg-surface/80 px-3.5 py-3 text-sm text-text placeholder:text-muted/70 transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none ${
      errors[field] ? 'border-danger/60' : 'border-line'
    }`

  return (
    <section
      id="contact"
      className="relative border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-3xl"
      />

      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Contact"
              title={
                <>
                  Let&apos;s build something{' '}
                  <span className="font-serif font-normal italic text-accent-soft">
                    useful.
                  </span>
                </>
              }
              description="Have a project, a collaboration idea, or a question? Send me a note — I would be glad to hear from you."
            />

            <div className="mt-8 rounded-2xl border border-line bg-card/40 p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                Email directly
              </p>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all text-base font-medium text-text transition-colors hover:text-accent-soft sm:text-lg"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                    copyStatus === 'copied'
                      ? 'border-emerald/30 bg-emerald/10 text-emerald'
                      : 'border-line bg-surface/70 text-muted hover:border-accent/40 hover:text-text'
                  }`}
                >
                  {copyStatus === 'copied' ? (
                    <Check size={13} />
                  ) : (
                    <Copy size={13} />
                  )}
                  {copyStatus === 'copied' ? 'Copied' : 'Copy email'}
                </button>
              </div>
              <p aria-live="polite" className="sr-only">
                {copyStatus === 'copied'
                  ? 'Email address copied to clipboard.'
                  : copyStatus === 'failed'
                    ? 'Could not copy. Use the email link instead.'
                    : ''}
              </p>
              {copyStatus === 'failed' ? (
                <p className="mt-2 text-[11px] text-danger">
                  Copy failed — use the email link above instead.
                </p>
              ) : null}
            </div>

            <div className="mt-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                Find me online
              </p>
              <SocialLinks variant="inline" className="mt-3" />
            </div>

            <div className="mt-6 flex gap-3 rounded-2xl border border-line bg-surface/40 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                <MapPin size={16} />
              </span>
              <div>
                <p className="text-sm font-medium text-text">
                  Based in {profile.location}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Open to collaboration and learning opportunities.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-3xl border border-line bg-card/40 p-5 shadow-[var(--shadow-card)] sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-text">
                  Send a message
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/70 px-2.5 py-1 text-[10px] font-medium text-muted">
                  <Send size={12} className="text-accent-soft" />
                  Delivered by Formspree
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-muted">
                Send a message right from this page. Your name, email, and
                message are delivered securely to my inbox — no email app
                required.
              </p>

              {status === 'success' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 rounded-xl border border-emerald/25 bg-emerald/10 p-4"
                >
                  <p className="flex items-center gap-2 text-sm font-medium text-emerald">
                    <CheckCircle2 size={15} />
                    Message sent
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-strong">
                    Thanks for reaching out. Your message was delivered
                    successfully, and I will get back to you as soon as I can.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-3 text-[11px] font-semibold text-accent-soft hover:text-text"
                  >
                    Send another message
                  </button>
                </div>
              ) : null}

              {status === 'error' ? (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-danger/25 bg-danger/10 p-4"
                >
                  <p className="flex items-center gap-2 text-sm font-medium text-danger">
                    <AlertCircle size={15} />
                    Message not sent
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-strong">
                    {submitError}
                  </p>
                </div>
              ) : null}

              <div className="mt-6 grid gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-[11px] font-medium text-muted-strong"
                  >
                    Name <span className="text-accent-soft">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={80}
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={inputClass('name')}
                    placeholder="Your name"
                  />
                  {errors.name ? (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-[11px] text-danger"
                    >
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-[11px] font-medium text-muted-strong"
                  >
                    Email <span className="text-accent-soft">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={120}
                    value={form.email}
                    onChange={(event) =>
                      updateField('email', event.target.value)
                    }
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                    className={inputClass('email')}
                    placeholder="you@example.com"
                  />
                  {errors.email ? (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 text-[11px] text-danger"
                    >
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-[11px] font-medium text-muted-strong"
                  >
                    Message <span className="text-accent-soft">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    maxLength={1200}
                    value={form.message}
                    onChange={(event) =>
                      updateField('message', event.target.value)
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    className={`${inputClass('message')} resize-y`}
                    placeholder="Tell me a little about your idea or question…"
                  />
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-[11px] text-danger"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div aria-hidden="true" className="hidden">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="_gotcha"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-text px-5 py-3 text-sm font-semibold text-bg transition-colors hover:bg-text/90 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {status === 'submitting' ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Send size={15} />
                )}
                {status === 'submitting' ? 'Sending…' : 'Send message'}
              </button>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
