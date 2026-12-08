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
    <footer id="contact" className="px-[8vw] pt-10 pb-8 font-sans text-[11px] font-light lowercase tracking-[0.3em] text-[#8c8c8c]">
      <div className="grid grid-cols-1 gap-y-4 md:flex md:items-baseline md:justify-between">
        <span className="text-[#141414]">pablo arenas © 2026</span>

        <span>
          barcelona<span className="ml-[1.2em] tabular-nums tracking-[0.18em] text-[#141414]">{time}</span>
        </span>

        <ul className="flex flex-wrap gap-x-[1.8em] gap-y-2">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={link}>
                {l.icon === "mail" ? t.mail : l.label}
              </a>
            </li>
          ))}
        </ul>

        <div role="group" aria-label="Idioma" className="flex gap-[1.4em]">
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
