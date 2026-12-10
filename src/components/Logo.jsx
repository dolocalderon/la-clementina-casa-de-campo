import { site } from '../data/content'

export default function Logo() {
  return (
    <a
      href="#inicio"
      aria-label={`${site.name}, inicio`}
      className="inline-flex items-center gap-2.5 font-display text-[28px] font-medium leading-none"
    >
      <svg
        aria-hidden="true"
        width="22"
        height="26"
        viewBox="0 0 22 26"
        fill="none"
        stroke="#6b7c60"
        strokeWidth="1.4"
        strokeLinecap="round"
      >
        <path d="M11 25V3M11 9C6 9 3 6 3 2c5 0 8 3 8 7zM11 15c5 0 8-3 8-7-5 0-8 3-8 7zM11 21c-5 0-8-3-8-7 5 0 8 3 8 7z" />
      </svg>
      <span>la clementina</span>
    </a>
  )
}
