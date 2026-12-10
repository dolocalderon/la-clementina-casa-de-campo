import { FaWhatsapp } from 'react-icons/fa'
import { site } from '../data/content'

// Desktop: floating button. Phones: bottom bar within thumb reach.
export default function WhatsAppButton() {
  const href = `https://wa.me/${site.whatsapp}`

  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribinos por WhatsApp"
        className="fixed right-6 bottom-6 z-30 hidden size-14 items-center justify-center rounded-full bg-[#1f6b45] text-white shadow-lg transition hover:-translate-y-0.5 md:flex"
      >
        <FaWhatsapp size={28} />
      </a>
      <nav
        aria-label="Contacto rápido"
        className="fixed inset-x-0 bottom-0 z-30 flex gap-2.5 border-t border-line bg-ivory px-3.5 pt-2.5 pb-[max(10px,env(safe-area-inset-bottom))] md:hidden"
      >
        <a href="#contacto" className="flex min-h-11 flex-1 items-center justify-center rounded-full border border-moss">
          Consultar fecha
        </a>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#1f6b45] font-medium text-white"
        >
          <FaWhatsapp /> WhatsApp
        </a>
      </nav>
    </>
  )
}
