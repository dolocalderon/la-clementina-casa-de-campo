import { useEffect, useState } from 'react'
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi'
import { navLinks } from '../data/content'
import Logo from './Logo'

export default function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-4 top-4 z-40 text-moss md:inset-x-6">
      <div className="flex items-center justify-between gap-3 rounded-full bg-ivory/95 py-2 pr-2 pl-5 shadow-sm backdrop-blur-md">
        <Logo />

        <nav aria-label="Principal" className="hidden gap-7 text-[15px] lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-leaf">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <a href="#contacto" className="btn hidden bg-moss !px-6 text-[15px] text-ivory sm:inline-flex">
            Consultar
          </a>
          <button
            type="button"
            className="flex size-12 items-center justify-center rounded-full lg:hidden"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <HiOutlineX size={24} /> : <HiOutlineMenu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="menu-movil"
          aria-label="Móvil"
          className="mt-2 flex animate-fade flex-col rounded-3xl bg-ivory p-4 shadow-lg lg:hidden"
        >
          {[...navLinks, { label: 'Consultar fecha', href: '#contacto' }].map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2.5 font-display text-2xl"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
