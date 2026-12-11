import { highlights } from '../../data/content'

export default function Facts() {
  return (
    <ul aria-label="Lo que tiene" className="gutter grid grid-cols-2 bg-sand py-3 text-center sm:grid-cols-3 lg:grid-cols-6">
      {highlights.map((item) => (
        <li key={item.value} className="px-3 py-5">
          <span className="block font-display text-3xl leading-tight">{item.value}</span>
          <span className="text-[15px]">{item.label}</span>
        </li>
      ))}
    </ul>
  )
}
