import { useState } from 'react'
import { site } from '../../data/content'
import { buildInquiry } from '../../lib/inquiry'

const initial = { firstName: '', lastName: '', phone: '', email: '', message: '' }

const fields = [
  { name: 'firstName', label: 'Nombre', type: 'text', autoComplete: 'given-name' },
  { name: 'lastName', label: 'Apellido', type: 'text', autoComplete: 'family-name' },
  { name: 'phone', label: 'Teléfono', type: 'tel', autoComplete: 'tel' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
]

const control = 'rounded-2xl border border-line bg-white px-4 text-base font-normal'

export default function Contact() {
  const [form, setForm] = useState(initial)
  const { whatsappHref, mailHref } = buildInquiry(form, site)
  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  return (
    <section id="contacto" className="gutter flex flex-wrap gap-12 py-[clamp(56px,7vw,104px)]">
      <div className="flex flex-[1_1_320px] flex-col gap-5">
        <h2 className="heading">
          Contanos <em>tu idea</em>.
        </h2>
        <p className="max-w-[420px] text-lg">
          Completá lo que quieras y mandalo por WhatsApp o email. El mensaje se arma solo y vos confirmás el envío.
        </p>
        <p className="font-medium break-words">
          WhatsApp {site.phone}
          <br />
          {site.email}
        </p>
      </div>

      <form className="flex flex-[2_1_340px] flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
        <div className="grid gap-4 text-sm font-medium sm:grid-cols-2">
          {fields.map((field) => (
            <label key={field.name} className="flex flex-col gap-1.5">
              {field.label}
              <input {...field} value={form[field.name]} onChange={onChange} className={`${control} h-13`} />
            </label>
          ))}
          <label className="flex flex-col gap-1.5 sm:col-span-2">
            Mensaje
            <textarea
              name="message"
              rows={4}
              value={form.message}
              onChange={onChange}
              placeholder="Qué querés festejar y en qué fecha"
              className={`${control} resize-y py-3`}
            />
          </label>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn bg-moss text-ivory">
            Enviar por WhatsApp
          </a>
          <a href={mailHref} className="btn border border-moss">
            Enviar por email
          </a>
        </div>
      </form>
    </section>
  )
}
