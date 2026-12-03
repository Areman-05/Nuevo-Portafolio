import { useEffect, useState } from "react"
import { LANGS, useLang } from "../i18n"
import { Icon, LINKS } from "./Social"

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

// Two tones only: ink (#141414) for primary info, grey (#8c8c8c) for secondary
export default function Footer() {
  const { lang, setLang } = useLang()
  const time = useBarcelonaTime()

  return (
    <footer id="contact" className="font-sans text-[#141414]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 items-center gap-y-6 border-t border-black/[0.07] px-6 py-7 md:grid-cols-12 md:px-12">
        <div className="col-span-2 flex items-baseline gap-6 md:col-span-4">
          <span className="text-[13px] font-normal uppercase tracking-[0.16em]">Pablo Arenas</span>
          <span className="text-[12px] font-light uppercase tracking-[0.16em] text-[#8c8c8c]">
            Barcelona <span className="tabular-nums text-[#141414]">{time}</span>
          </span>
        </div>

        <ul className="col-span-2 flex items-center gap-1 md:col-span-4 md:justify-center">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                aria-label={l.label}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex size-10 items-center justify-center text-[#8c8c8c] transition-colors duration-500 hover:text-[#141414]"
              >
                <Icon name={l.icon} className="size-[16px]" />
              </a>
            </li>
          ))}
        </ul>

        <div className="col-span-2 flex items-center md:col-span-4 md:justify-end">
          <div role="group" aria-label="Idioma" className="flex items-center gap-1 text-[12px] font-light uppercase tracking-[0.16em]">
            {LANGS.map((l, i) => (
              <span key={l.code} className="flex items-center gap-1">
                {i > 0 && <span className="text-black/15">/</span>}
                <button
                  type="button"
                  aria-pressed={lang === l.code}
                  onClick={() => setLang(l.code)}
                  className={`px-1 py-2 transition-colors duration-500 ${lang === l.code ? "font-normal text-[#141414]" : "text-[#8c8c8c] hover:text-[#141414]"}`}
                >
                  {l.label}
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
