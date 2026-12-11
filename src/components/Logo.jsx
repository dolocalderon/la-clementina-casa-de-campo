import { useId } from 'react'
import { site } from '../data/content'

// Temporary: compare logos with ?logo=1, ?logo=5 or ?logo=6. Keep only the chosen one.
const DEFAULT_VARIANT = '5'

const sub = 'text-[9px] font-medium uppercase tracking-[0.34em]'

function Italic() {
  return (
    <span className="inline-flex flex-col items-center gap-1">
      <span className="font-display text-[28px] font-medium italic">{site.name}</span>
      <span className={sub}>Casa de campo</span>
    </span>
  )
}

function Script() {
  return (
    <span className="inline-flex flex-col items-center">
      <span className="font-[Parisienne,cursive] text-[30px]">{site.name}</span>
      <svg width="130" height="8" viewBox="0 0 130 8" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M3 4h124" />
      </svg>
      <span className={`${sub} mt-1`}>Casa de campo</span>
    </span>
  )
}

// The ring lettering is only legible large, so small sizes use the initial plus the name.
function Seal({ large }) {
  const id = useId()
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width={large ? 112 : 46} height={large ? 112 : 46} viewBox="0 0 100 100" fill="currentColor">
        <g fill="none" stroke="currentColor" strokeWidth={large ? 1.2 : 2.4}>
          <circle cx="50" cy="50" r="47" />
          {large && <circle cx="50" cy="50" r="30" />}
        </g>
        {large && (
          <>
            <path id={`${id}top`} d="M12 50a38 38 0 0 1 76 0" fill="none" />
            <path id={`${id}bottom`} d="M6 50a44 44 0 0 0 88 0" fill="none" />
            <text fontSize="9" letterSpacing="1.6">
              <textPath href={`#${id}top`} startOffset="50%" textAnchor="middle">LA CLEMENTINA</textPath>
            </text>
            <text fontSize="8" letterSpacing="1.6">
              <textPath href={`#${id}bottom`} startOffset="50%" textAnchor="middle">MAR DEL PLATA</textPath>
            </text>
          </>
        )}
        <text
          x="50"
          y={large ? 62 : 70}
          textAnchor="middle"
          fontSize={large ? 36 : 60}
          fontStyle="italic"
          className="font-display"
        >
          C
        </text>
      </svg>
      {!large && <span className="font-display text-[24px] font-medium">{site.name}</span>}
    </span>
  )
}

const variants = { 1: Italic, 5: Script, 6: Seal }

export default function Logo({ large = false }) {
  const chosen = new URLSearchParams(window.location.search).get('logo')
  const Mark = variants[chosen] ?? variants[DEFAULT_VARIANT]

  return (
    <a href="#inicio" aria-label={`${site.name}, inicio`} className="inline-flex leading-none">
      <span aria-hidden="true">
        <Mark large={large} />
      </span>
    </a>
  )
}
