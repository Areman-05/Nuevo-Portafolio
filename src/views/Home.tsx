import { Link } from "react-router"
import { useLang } from "../i18n"

// One horizon line on white: who on the left, where to go on the right. Nothing else.
export default function Home() {
  const { t } = useLang()

  return (
    <section className="flex flex-1 items-center px-[8vw] py-24">
      <div className="flex w-full flex-col gap-y-10 font-sans text-[13px] font-light lowercase tracking-[0.32em] xl:text-[15px] md:flex-row md:items-center md:justify-between">
        <h1 className="track-in flex flex-wrap items-center gap-y-3 font-light text-[#141414] md:flex-nowrap" style={{ "--d": "0s" } as React.CSSProperties}>
          <span>pablo arenas</span>
          <span aria-hidden="true" className="home-bar mx-[1.5em] inline-block h-[1.15em] w-px bg-[#141414]/55" />
          <span className="text-[#6e6e6e]">{t.role}</span>
        </h1>

        <nav aria-label="Principal" className="home-nav track-in flex gap-[3em] text-[#141414]" style={{ "--d": ".28s" } as React.CSSProperties}>
          <Link to="/work" className="home-link py-2">
            {t.projects}
          </Link>
          <Link to="/about" className="home-link py-2">
            {t.about}
          </Link>
        </nav>
      </div>

      <style>{`
        /* Opacity only — no translate (overshoot/easing felt like a jump into place) */
        .track-in {
          opacity: 0;
          animation: track-in 0.9s ease-out var(--d, 0s) forwards;
        }
        @keyframes track-in {
          to { opacity: 1; }
        }
        .home-bar {
          opacity: 0;
          animation: bar-in 0.7s ease-out 0.55s forwards;
        }
        @keyframes bar-in {
          to { opacity: 1; }
        }

        .home-link {
          background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat;
          transition: background-size .8s cubic-bezier(.65,0,.35,1), color .6s ease, opacity .6s ease;
        }
        .home-link:hover, .home-link:focus-visible { background-size: calc(100% - .32em) 1px; outline: none; }
        .home-nav:has(.home-link:hover) .home-link:not(:hover) { color: #8c8c8c; opacity: .6; }
        @media (prefers-reduced-motion: reduce) {
          .track-in, .home-bar { animation: none; opacity: 1; }
        }
      `}</style>
    </section>
  )
}
