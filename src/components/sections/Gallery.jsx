import { useRef, useState } from 'react'
import { photos } from '../../data/content'

const SWIPE_PX = 50

export default function Gallery() {
  // A native <dialog> gives focus trapping and Escape to close for free.
  const dialog = useRef(null)
  const touchStart = useRef(null)
  const [index, setIndex] = useState(0)
  const photo = photos[index]

  const open = (next) => {
    setIndex(next)
    dialog.current.showModal()
    document.documentElement.style.overflow = 'hidden'
  }
  const close = () => dialog.current.close()
  const step = (delta) => setIndex((i) => (i + delta + photos.length) % photos.length)

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') step(-1)
    if (e.key === 'ArrowRight') step(1)
  }
  const onTouchEnd = (e) => {
    const delta = e.changedTouches[0].clientX - touchStart.current
    if (Math.abs(delta) > SWIPE_PX) step(delta > 0 ? -1 : 1)
  }

  const control = 'min-h-11 rounded-full border border-ivory px-5'

  return (
    <section id="galeria" className="flex flex-col gap-7 pb-[clamp(56px,7vw,104px)]">
      <div className="gutter flex flex-wrap items-end justify-between gap-3">
        <h2 className="heading">
          Mirá <em>el lugar</em>.
        </h2>
        <p>Deslizá y tocá una foto para ampliarla.</p>
      </div>

      <ul className="gutter flex snap-x snap-mandatory scroll-px-[clamp(16px,4vw,56px)] gap-3.5 overflow-x-auto pb-4">
        {photos.map((item, i) => (
          <li key={item.src} className={`w-[80vw] shrink-0 snap-start ${item.width}`}>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`Ampliar: ${item.alt}`}
              className="group block h-[clamp(360px,40vw,540px)] w-full cursor-zoom-in overflow-hidden rounded-3xl bg-sand"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="size-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Foto ampliada"
        onKeyDown={onKeyDown}
        onClose={() => (document.documentElement.style.overflow = '')}
        onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-[rgba(24,30,20,0.96)] p-4 text-ivory"
      >
        <div className="flex h-full flex-col items-center justify-center gap-4">
          <img src={photo.src} alt={photo.alt} className="min-h-0 max-h-[78%] max-w-full rounded-2xl object-contain" />
          <p>
            {photo.alt} · {index + 1}/{photos.length}
          </p>
          <div className="flex gap-3">
            <button type="button" className={control} onClick={() => step(-1)}>
              Anterior
            </button>
            <button type="button" className={`${control} bg-ivory text-ink`} onClick={close} autoFocus>
              Cerrar
            </button>
            <button type="button" className={control} onClick={() => step(1)}>
              Siguiente
            </button>
          </div>
        </div>
      </dialog>
    </section>
  )
}
