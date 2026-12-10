import { about } from '../../data/content'
import Reveal from '../Reveal'

export default function About() {
  return (
    <section id="lugar" className="gutter flex flex-wrap items-center gap-[clamp(40px,6vw,96px)] py-[clamp(56px,7vw,104px)]">
      <Reveal className="flex flex-[1_1_340px] flex-col gap-6">
        <p className="eyebrow">El lugar</p>
        <h2 className="heading">
          La ciudad queda lejos, <em>aunque estés en Mar del Plata</em>.
        </h2>
        <p className="max-w-[520px] text-lg">{about.body}</p>
        <dl className="flex flex-wrap gap-12 border-t border-line pt-6">
          {about.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse">
              <dt className="text-[15px]">{fact.label}</dt>
              <dd className="font-display text-[clamp(52px,6vw,68px)] leading-none">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal className="flex-[1_1_340px]" amount={0.15}>
        <img
          src={about.image}
          alt={about.alt}
          loading="lazy"
          className="h-[clamp(440px,50vw,720px)] w-full rounded-t-[400px] rounded-b-[28px] object-cover object-[40%_100%]"
        />
      </Reveal>
    </section>
  )
}
