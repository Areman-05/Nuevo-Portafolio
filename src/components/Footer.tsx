import { useEffect, useState } from "react"
import { LANGS, useLang } from "../i18n"
import { LINKS } from "./Social"

function useBarcelonaTime() {
  const fmt = () =>
    new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Europe/Madrid" })
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

// Same voice as the home: small tracked lowercase on white, no rules, no icons.
// Ink (#141414) for what matters, grey (#8c8c8c) for the rest.
export default function Footer() {
  const { lang, setLang, t } = useLang()
  const time = useBarcelonaTime()
  const link = "transition-colors duration-500 hover:text-[#141414]"

  return (
    <footer
      id="contact"
      className="px-[8vw] pt-12 pb-[max(2.5rem,env(safe-area-inset-bottom))] font-sans text-[11px] font-light lowercase tracking-[0.3em] text-[#8c8c8c] md:pt-10 md:pb-8"
    >
      {/* Mobile: stacked blocks with air. Desktop: one horizon line. */}
      <div className="flex flex-col gap-10 md:flex-row md:items-baseline md:justify-between md:gap-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:gap-10">
          <span className="text-[#141414]">pablo arenas © 2026</span>
          <span>
            barcelona
            <span className="ml-[1.2em] tabular-nums tracking-[0.18em] text-[#141414]">{time}</span>
          </span>
        </div>

        <ul className="flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:gap-x-[1.8em] sm:gap-y-2">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className={`inline-block py-0.5 tracking-[0.22em] md:tracking-[inherit] ${link}`}
              >
                {l.icon === "mail" ? t.mail : l.label}
              </a>
            </li>
          ))}
        </ul>

        <div role="group" aria-label="Idioma" className="flex gap-[1.6em]">
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              aria-pressed={lang === l.code}
              onClick={() => setLang(l.code)}
              className={`lowercase tracking-[inherit] ${lang === l.code ? "text-[#141414]" : link}`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  )
}
