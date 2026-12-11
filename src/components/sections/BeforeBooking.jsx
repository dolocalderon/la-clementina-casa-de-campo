import { questions } from '../../data/content'

export default function BeforeBooking() {
  return (
    <section id="reservar" className="gutter flex flex-wrap gap-x-20 gap-y-10 pb-[clamp(56px,7vw,104px)]">
      <div className="flex flex-[1_1_320px] flex-col items-start gap-5">
        <p className="eyebrow">Antes de reservar</p>
        <h2 className="heading">
          ¿Es para <em>vos</em>?
        </h2>
        <p className="max-w-[420px] text-lg">Preguntanos lo que necesites saber para decidir.</p>
        <a href="#contacto" className="btn bg-moss text-ivory">
          Consultar fecha y precio
        </a>
      </div>
      <dl className="flex-[1.4_1_340px] border-t border-line">
        {questions.map((item) => (
          <div key={item.title} className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-line py-5">
            <dt className="flex-[1_1_180px] font-display text-[28px] leading-tight">{item.title}</dt>
            <dd className="flex-[1_1_220px]">{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
