import test from 'node:test'
import assert from 'node:assert/strict'
import { buildInquiry } from './inquiry.js'

const contact = { whatsapp: '5492235267138', email: 'a@b.com' }
const decode = (href, param) => new URL(href).searchParams.get(param)

test('an empty form still produces a usable greeting', () => {
  const { whatsappHref } = buildInquiry({}, contact)
  assert.ok(whatsappHref.startsWith('https://wa.me/5492235267138?text='))
  assert.equal(decode(whatsappHref, 'text'), 'Hola, quiero consultar por La Clementina.')
})

test('filled fields are listed in both channels', () => {
  const form = { firstName: ' Ana ', lastName: 'Paz', phone: '223', email: 'x@y.com', message: 'Cumple & asado' }
  const { whatsappHref, mailHref } = buildInquiry(form, contact)
  const expected =
    'Hola, quiero consultar por La Clementina.\nNombre: Ana Paz\nTeléfono: 223\nEmail: x@y.com\nCumple & asado'
  assert.equal(decode(whatsappHref, 'text'), expected)
  assert.ok(mailHref.startsWith('mailto:a@b.com?subject='))
  assert.equal(decodeURIComponent(mailHref.split('&body=')[1]), expected)
})
