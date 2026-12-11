import test from 'node:test'
import assert from 'node:assert/strict'
import { buildInquiry } from './inquiry.js'

const contact = { whatsapp: '5492235267138', email: 'a@b.com' }
const decode = (href, param) => new URL(href).searchParams.get(param)

test('an empty form still asks for price and availability', () => {
  const { message, whatsappHref } = buildInquiry({}, contact)
  assert.equal(message, 'Hola, quiero consultar precio y disponibilidad de La Clementina.')
  assert.ok(whatsappHref.startsWith('https://wa.me/5492235267138?text='))
  assert.equal(decode(whatsappHref, 'text'), message)
})

test('phone, email and the optional message are written into both channels', () => {
  const form = { phone: ' 223 555-0000 ', email: 'ana@mail.com', note: ' Cumple & asado ' }
  const { message, whatsappHref, mailHref } = buildInquiry(form, contact)
  assert.equal(
    message,
    'Hola, quiero consultar precio y disponibilidad de La Clementina.\nMi teléfono: 223 555-0000\nMi email: ana@mail.com\nCumple & asado',
  )
  assert.equal(decode(whatsappHref, 'text'), message)
  assert.ok(mailHref.startsWith('mailto:a@b.com?subject='))
  assert.equal(decodeURIComponent(mailHref.split('&body=')[1]), message)
})
