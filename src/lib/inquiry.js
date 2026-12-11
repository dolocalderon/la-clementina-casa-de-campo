// The site has no backend: the form only composes a message that the visitor
// sends from their own WhatsApp or email app.
export function buildInquiry({ phone = '', email: from = '', note = '' }, { whatsapp, email }) {
  const message = [
    'Hola, quiero consultar precio y disponibilidad de La Clementina.',
    phone.trim() && `Mi teléfono: ${phone.trim()}`,
    from.trim() && `Mi email: ${from.trim()}`,
    note.trim(),
  ]
    .filter(Boolean)
    .join('\n')
  const body = encodeURIComponent(message)

  return {
    message,
    whatsappHref: `https://wa.me/${whatsapp}?text=${body}`,
    mailHref: `mailto:${email}?subject=${encodeURIComponent('Consulta de fecha')}&body=${body}`,
  }
}
