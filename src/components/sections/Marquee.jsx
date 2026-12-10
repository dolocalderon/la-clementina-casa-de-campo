import { marquee } from '../../data/content'

export default function Marquee() {
  return (
    <div aria-hidden="true" className="overflow-hidden py-4 font-display text-4xl italic whitespace-nowrap">
      <div className="inline-flex animate-marquee items-center">
        {[...marquee, ...marquee].map((word, index) => (
          <span key={index} className="flex items-center">
            <span className="px-7">{word}</span>
            <span className="text-lg text-leaf">●</span>
          </span>
        ))}
      </div>
    </div>
  )
}
