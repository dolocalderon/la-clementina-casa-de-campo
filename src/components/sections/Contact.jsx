import { useRef, useState } from 'react'
import { site } from '../../data/content'
import { buildInquiry } from '../../lib/inquiry'

const initial = { phone: '', email: '', note: '' }

const fields = [
  { name: 'phone', label: 'Teléfono', type: 'tel', autoComplete: 'tel' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
]

const control = 'w-full rounded-2xl border border-line bg-white px-4 text-base font-normal'

export default function Contact() {
  const [form, setForm] = useState(initial)
  const formRef = useRef(null)
  const { message, whatsappHref, mailHref } = buildInquiry(form, site)
  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  // The links open another app, so the contact fields are checked before leaving.
  const requireContact = (e) => {
    if (!formRef.current.reportValidity()) e.preventDefault()
  }

  return (
    <section id="contacto" className="gutter flex flex-wrap items-start gap-12 py-[clamp(56px,7vw,104px)]">
      <div className="flex flex-[1_1_340px] flex-col gap-6">
        <h2 className="heading">
          ¿Te gustó? <em>Consultá</em>.
        </h2>
        <p className="text-lg">Dejanos cómo contactarte.</p>
        <form ref={formRef} className="flex flex-wrap gap-3.5" onSubmit={(e) => e.preventDefault()}>
          {fields.map(({ label, ...field }) => (
            <label key={field.name} className="flex flex-[1_1_150px] flex-col gap-1.5 text-sm font-medium">
              {label}
              <input
                {...field}
                required
                value={form[field.name]}
                onChange={onChange}
                className={`${control} h-13`}
              />
            </label>
          ))}
          <label className="flex flex-[1_1_100%] flex-col gap-1.5 text-sm font-medium">
            Mensaje (opcional)
            <textarea name="note" rows={4} value={form.note} onChange={onChange} className={`${control} resize-y py-3`} />
          </label>
        </form>
        <p className="font-medium break-words">
          WhatsApp {site.phone}
          <br />
          {site.email}
        </p>
      </div>

      <div className="flex flex-[1_1_320px] flex-col items-center gap-5 rounded-t-[200px] rounded-b-3xl bg-sand px-[clamp(24px,4vw,48px)] pt-20 pb-9 text-center">
        <p className="eyebrow">Tu mensaje</p>
        <p aria-live="polite" className="font-display text-[26px] leading-snug wrap-anywhere whitespace-pre-line">
          {message}
        </p>
        <a href={whatsappHref} onClick={requireContact} target="_blank" rel="noopener noreferrer" className="btn bg-moss text-ivory">
          Enviar por WhatsApp
        </a>
        <a href={mailHref} onClick={requireContact} className="underline underline-offset-4">
          o mandalo por email
        </a>
      </div>
    </section>
  )
}
