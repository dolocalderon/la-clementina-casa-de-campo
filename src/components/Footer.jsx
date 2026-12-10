import { site } from '../data/content'

export default function Footer() {
  return (
    <footer className="gutter m-2.5 flex flex-col gap-8 rounded-[32px] bg-sage pt-12 pb-28 text-ink md:pb-24">
      <p aria-hidden="true" className="text-center font-display text-[clamp(54px,15vw,230px)] leading-none tracking-[-0.03em] whitespace-nowrap">
        la clementina
      </p>
      <div className="flex flex-wrap justify-between gap-5 text-[15px]">
        <span>{site.tagline}</span>
        <div className="flex gap-7">
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
          <a href="#inicio">Volver arriba</a>
        </div>
      </div>
    </footer>
  )
}
