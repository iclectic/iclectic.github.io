'use client'

import { useRef, useState, type FormEvent } from 'react'

type Status = 'ready' | 'sending' | 'sent' | 'failed'
type Field = 'name' | 'email' | 'message'

const labels: Record<Field, string> = { name: 'Your name', email: 'Your email', message: 'Message' }

function problems(values: Record<Field, string>) {
  const found: Partial<Record<Field, string>> = {}
  if (!values.name.trim()) found.name = 'Enter your name.'
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) found.email = 'Enter an email address, such as name@example.com.'
  if (!values.message.trim()) found.message = 'Enter a message.'
  return found
}

export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>('ready')
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})

  async function send(event: FormEvent) {
    event.preventDefault()
    if (!form.current || status === 'sending') return
    const data = new FormData(form.current)
    const values = { name: String(data.get('name')), email: String(data.get('email')), message: String(data.get('message')) }
    const found = problems(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      form.current.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    setStatus('sending')
    try {
      const response = await fetch('https://formspree.io/f/mblkkjyq', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      setStatus(response.ok ? 'sent' : 'failed')
      if (response.ok) form.current?.reset()
    } catch {
      setStatus('failed')
    }
  }

  const input = 'mt-1.5 block w-full rounded-lg border border-ink/45 bg-sheet px-4 py-3 text-base text-ink'

  return (
    <form ref={form} onSubmit={send} noValidate className="space-y-5">
      {(Object.keys(labels) as Field[]).map((name) => {
        const shared = {
          id: name, name, required: true, className: input,
          'aria-invalid': errors[name] ? true : undefined,
          'aria-describedby': errors[name] ? `${name}-error` : undefined,
        }
        return (
          <div key={name}>
            <label htmlFor={name} className="font-semibold">{labels[name]}</label>
            {name === 'message' ? (
              <textarea {...shared} rows={6} />
            ) : (
              <input {...shared} type={name === 'email' ? 'email' : 'text'} autoComplete={name} />
            )}
            {errors[name] ? <p id={`${name}-error`} className="mt-1.5 text-small font-medium text-red">{errors[name]}</p> : null}
          </div>
        )
      })}
      <button type="submit" className="button" aria-disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending' : 'Send message'}
      </button>
      <p role="status" className="min-h-[1.5em] font-medium">
        {status === 'sent' ? 'Thank you. Your message has been sent.' : null}
        {status === 'failed' ? 'Your message was not sent. Please try again, or use the email address on this page.' : null}
      </p>
      <p className="text-small text-soft">This form is delivered by Formspree, which receives what you type here.</p>
    </form>
  )
}
