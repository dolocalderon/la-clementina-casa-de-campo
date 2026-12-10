import { site } from '../../data/content'

export default function Location() {
  return (
    <section
      id="ubicacion"
      className="gutter mx-2.5 flex flex-wrap items-end justify-between gap-8 rounded-[32px] bg-sage py-[clamp(48px,6vw,88px)] text-ink"
    >
      <div className="flex flex-[1_1_320px] flex-col gap-3.5">
        <p className="eyebrow !text-moss">Cómo llegar</p>
        <h2 className="heading">{site.address}</h2>
        <p className="font-medium">{site.city}</p>
      </div>
      <a href={site.mapsHref} target="_blank" rel="noopener noreferrer" className="btn bg-moss text-ivory">
        Abrir en Google Maps
      </a>
    </section>
  )
}
