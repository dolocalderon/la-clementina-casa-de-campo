// The site has no backend: the form only composes a message that the visitor
// sends from their own WhatsApp or email app.
export function buildInquiry(form, { whatsapp, email }) {
  const clean = (value) => (value ?? '').trim()
  const name = [clean(form.firstName), clean(form.lastName)].filter(Boolean).join(' ')

  const text = [
    'Hola, quiero consultar por La Clementina.',
    name && `Nombre: ${name}`,
    clean(form.phone) && `Teléfono: ${clean(form.phone)}`,
    clean(form.email) && `Email: ${clean(form.email)}`,
    clean(form.message),
  ]
    .filter(Boolean)
    .join('\n')

  const body = encodeURIComponent(text)

  return {
    whatsappHref: `https://wa.me/${whatsapp}?text=${body}`,
    mailHref: `mailto:${email}?subject=${encodeURIComponent('Consulta de fecha')}&body=${body}`,
  }
}
