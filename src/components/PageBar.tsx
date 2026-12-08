import { useEffect, useState } from "react"
import { Link } from "react-router"
import { useLang } from "../i18n"

type Target = { to: string; label: string }

function Items({ to, label, right }: Target & { right?: Target }) {
  const { t } = useLang()
  const cls = "text-[#8c8c8c] transition-colors duration-500 hover:text-[#141414]"
  const r = right ?? { to: "/about", label: t.about }
  return (
    <>
      <Link to={to} className={cls}>
        {label}
      </Link>
      <Link to={r.to} className={cls}>
        {r.label}
      </Link>
    </>
  )
}

// "up" while scrolling back up, "down" while scrolling down, "top" once the page is back at the top
function useScrollDir(offset = 240) {
  const [state, setState] = useState<"top" | "up" | "down">("top")
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (y <= 2) setState("top")
      else if (y !== last) {
        // Decide now: `last` changes before React runs a deferred updater
        const up = y < last
        setState((s) => (!up ? "down" : s === "top" && y < offset ? "top" : "up"))
      }
      last = y
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [offset])
  return state
}

const row = "flex items-baseline justify-between font-sans text-[12px] font-light lowercase tracking-[0.32em]"

// Top line of inner pages: a way back on the left, "sobre mí" (or another target) on the right.
// With `sticky`, a white copy slides down when the reader scrolls back up and stays until the top,
// where it lines up with the original bar and fades into it.
export default function PageBar({ to, label, right, sticky = false }: Target & { right?: Target; sticky?: boolean }) {
  const dir = useScrollDir()
  const on = dir === "up"
  return (
    <>
      <header className={`reveal ${row}`} style={{ "--d": "0s" } as React.CSSProperties}>
        <Items to={to} label={label} right={right} />
      </header>
      {sticky && (
        <div
          aria-hidden={!on}
          inert={!on}
          className={`fixed inset-x-0 top-0 z-40 border-b border-black/[0.05] bg-[#fdfdfd] px-[8vw] pt-10 pb-6 transition-[transform,opacity] ease-[cubic-bezier(.2,.8,.2,1)] ${
            on ? "translate-y-0 opacity-100 duration-300" : dir === "top" ? "pointer-events-none translate-y-0 opacity-0 duration-300" : "-translate-y-full opacity-0 duration-500"
          }`}
        >
          <nav className={row}>
            <Items to={to} label={label} right={right} />
          </nav>
        </div>
      )}
    </>
  )
}
