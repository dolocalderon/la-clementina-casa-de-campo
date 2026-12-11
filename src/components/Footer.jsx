import { FaFacebookF, FaInstagram } from 'react-icons/fa'
import { navLinks, site } from '../data/content'
import Logo from './Logo'

const external = { target: '_blank', rel: 'noopener noreferrer' }

const socials = [
  { icon: FaInstagram, label: 'Instagram', href: site.instagram },
  { icon: FaFacebookF, label: 'Facebook', href: site.facebook },
]

const columns = [
  { title: 'La casa', links: navLinks },
  {
    title: 'Contacto',
    links: [
      { label: `WhatsApp ${site.phone}`, href: `https://wa.me/${site.whatsapp}`, ...external },
      { label: site.email, href: `mailto:${site.email}` },
      { label: site.address, href: site.mapsHref, ...external },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="gutter bg-moss pt-14 pb-24 text-cream md:pb-0">
      <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-[1.4fr_1fr_1.4fr]">
        <div className="col-span-2 flex flex-col items-start gap-4 md:col-span-1">
          <Logo large />
          <p className="max-w-[260px] text-sage">Casa de campo en Mar del Plata para celebrar y encontrarse.</p>
          <div className="flex gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                {...external}
                aria-label={label}
                className="flex size-11 items-center justify-center rounded-full border border-cream/30 transition hover:bg-cream hover:text-moss"
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title} className="col-span-2 min-w-0 sm:col-span-1">
            <h2 className="mb-4 font-sans text-[12px] font-medium uppercase tracking-[0.2em] text-sage">
              {column.title}
            </h2>
            <ul className="flex flex-col gap-2">
              {column.links.map(({ label, ...link }) => (
                <li key={label}>
                  <a {...link} className="wrap-anywhere underline-offset-4 hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-cream/20 py-5 text-sm md:pr-20">
        <span>{site.name}</span>
        <a href="#inicio" className="underline-offset-4 hover:underline">
          Volver arriba ↑
        </a>
      </div>
    </footer>
  )
}
