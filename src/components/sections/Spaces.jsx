import { spaces } from '../../data/content'
import Reveal from '../Reveal'

export default function Spaces() {
  return (
    <section id="espacios" className="mx-2.5 rounded-[32px] bg-sand px-[clamp(10px,3vw,40px)] py-[clamp(56px,7vw,96px)] text-ink">
      <div className="mb-10 flex flex-col gap-3 px-2">
        <p className="eyebrow">Espacios</p>
        <h2 className="heading">
          Cada rincón, <em>un plan</em>.
        </h2>
      </div>

      <div className="grid gap-3.5 md:grid-cols-6">
        {spaces.map((space) => (
          <Reveal key={space.title} amount={0.15} className={`flex ${space.className}`}>
            <article className="group relative flex w-full items-end overflow-hidden rounded-[28px]">
              <img
                src={space.image}
                alt={space.alt}
                loading="lazy"
                style={{ objectPosition: space.position }}
                className="absolute inset-0 size-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="relative m-3 max-w-[440px] rounded-[20px] bg-ivory/90 px-5 py-4 backdrop-blur-md">
                <h3 className="text-[clamp(28px,3vw,34px)] leading-tight">{space.title}</h3>
                <p className="mt-1 text-[15px]">{space.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
