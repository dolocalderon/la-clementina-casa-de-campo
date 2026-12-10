import { useState } from 'react'
import { moments } from '../../data/content'

export default function Moments() {
  const [selected, setSelected] = useState(0)
  const moment = moments[selected]

  return (
    <section id="momentos" className="gutter flex flex-col gap-8 py-[clamp(56px,7vw,104px)]">
      <p className="eyebrow">Momentos</p>
      <h2 className="heading">
        ¿Qué vas a <em>festejar</em> acá?
      </h2>

      <div role="group" aria-label="Tipo de momento" className="flex flex-wrap gap-2.5">
        {moments.map((item, index) => (
          <button
            key={item.tab}
            type="button"
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
            className={`min-h-12 rounded-full border border-moss px-5 text-[15px] font-medium transition-colors ${
              index === selected ? 'bg-sage-strong' : 'hover:bg-sand'
            }`}
          >
            {item.tab}
          </button>
        ))}
      </div>

      <div className="relative flex h-[clamp(420px,42vw,580px)] items-end overflow-hidden rounded-[28px]">
        <img
          key={moment.image}
          src={moment.image}
          alt={moment.alt}
          loading="lazy"
          className="absolute inset-0 size-full animate-fade object-cover"
        />
        <div aria-live="polite" className="relative m-3 max-w-[480px] rounded-[20px] bg-ivory/95 px-6 py-5 text-ink">
          <h3 className="text-4xl leading-tight">{moment.title}</h3>
          <p className="mt-2">{moment.text}</p>
        </div>
      </div>
    </section>
  )
}
