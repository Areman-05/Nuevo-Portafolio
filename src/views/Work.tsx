import { Link } from "react-router"
import { COVERS, CoverStyles } from "../components/Covers"
import PageBar from "../components/PageBar"
import { getCases } from "../data/cases"
import { useLang } from "../i18n"

// Index of work: covers only, three per row
export default function Work() {
  const { lang, t } = useLang()
  const cases = getCases(lang)

  return (
    <section className="flex flex-1 flex-col px-[8vw] pt-10 pb-20">
      <PageBar to="/" label={t.home} />

      <ul className="mt-[16vh] grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {cases.map((c, i) => {
          const Cover = COVERS[c.id]
          const tile = "cover-tile block aspect-square overflow-hidden"
          return (
            <li key={c.id} className="reveal" style={{ "--d": `${0.25 + i * 0.15}s` } as React.CSSProperties}>
              {c.ready ? (
                <Link to={`/work/${c.id}`} aria-label={c.title} className={tile}>
                  {Cover && <Cover />}
                </Link>
              ) : (
                <div role="img" aria-label={c.title} className={tile}>
                  {Cover && <Cover />}
                </div>
              )}
            </li>
          )
        })}
      </ul>

      <CoverStyles />
      <style>{`
        .cover-tile > * { transition: transform 1.2s cubic-bezier(.16,1,.3,1); }
        a.cover-tile:hover > * { transform: scale(1.025); }
      `}</style>
    </section>
  )
}
