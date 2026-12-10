import { hero, site } from '../../data/content'
import Header from '../Header'

export default function Hero() {
  return (
    <section id="inicio" className="p-2.5">
      <Header />
      <div className="relative flex h-[clamp(620px,calc(100svh-20px),900px)] flex-col justify-end overflow-hidden rounded-[32px] bg-moss text-[#fdfbf4]">
        <img
          src={hero.image}
          alt={hero.alt}
          fetchPriority="high"
          className="absolute inset-0 size-full animate-drift object-cover object-[68%_50%] brightness-105 saturate-[0.6]"
        />
        <div className="absolute inset-0 bg-[rgba(32,40,28,0.4)]" />

        <div className="gutter relative flex animate-rise flex-col gap-5 pb-[clamp(88px,6vw,96px)] md:pb-14">
          <p className="text-[13px] font-medium uppercase tracking-[0.2em]">{site.tagline}</p>
          <h1 className="max-w-[960px] text-[clamp(64px,11vw,168px)] leading-[0.9] tracking-[-0.025em]">
            Acá el día <em className="text-[#f1e4c3]">dura más</em>.
          </h1>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <p className="max-w-[460px] text-lg">{hero.description}</p>
            <div className="flex flex-wrap gap-3">
              <a href="#contacto" className="btn bg-cream text-ink">
                Consultar disponibilidad
              </a>
              <a href="#galeria" className="btn border border-[#fdfbf4]">
                Ver fotos
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
