import { Link } from "react-router"
import { useLang } from "../i18n"

type Bleed = { at: string; r: number } // spot in the padded letter box, radius in em
type Letter = { ch: string; bleed?: Bleed[] }

// Where the ink opens up, like the reference print: a few extremities, never everything
const WORDS: Letter[][] = [
  [
    { ch: "p", bleed: [{ at: "28% 98%", r: 0.55 }, { at: "8% 42%", r: 0.32 }] },
    { ch: "a" },
    { ch: "b", bleed: [{ at: "34% 4%", r: 0.34 }] },
    { ch: "l" },
    { ch: "o", bleed: [{ at: "96% 52%", r: 0.4 }] },
  ],
  [
    { ch: "a" },
    { ch: "r", bleed: [{ at: "86% 30%", r: 0.26 }] },
    { ch: "e" },
    { ch: "n" },
    { ch: "a" },
    { ch: "s", bleed: [{ at: "94% 40%", r: 0.5 }] },
  ],
]

const PAD = 0.22 // em of room around each glyph so the blur can spread before the mask edge
const g = (b: Bleed, stops: string) => `radial-gradient(circle ${b.r}em at ${b.at}, ${stops})`

// Progressive blur: sharp ink fades out toward the spot while two blurred copies fade in
function layers(bleed: Bleed[]) {
  const sharp = bleed.map((b) => g(b, "transparent 0%, transparent 18%, #000 100%")).join(",")
  const mid = bleed.map((b) => g(b, "transparent 0%, #000 30%, #000 45%, transparent 100%")).join(",")
  const far = bleed.map((b) => g(b, "#000 0%, #000 22%, transparent 70%")).join(",")
  return [
    { mask: sharp, filter: "url(#worn)", composite: true },
    { mask: mid, filter: "blur(0.028em) url(#worn)" },
    { mask: far, filter: "blur(0.075em) url(#worn)" },
  ]
}

function Glyph({ l }: { l: Letter }) {
  const box: React.CSSProperties = { padding: `${PAD}em`, margin: `-${PAD}em -${PAD + 0.05}em -${PAD}em -${PAD}em` }
  if (!l.bleed) {
    return <span className="inline-block" style={{ ...box, filter: "url(#worn)" }}>{l.ch}</span>
  }
  return (
    <span className="inline-grid" style={box}>
      {layers(l.bleed).map((ly, i) => (
        <span
          key={i}
          className="col-start-1 row-start-1"
          style={{
            padding: `${PAD}em`,
            margin: `-${PAD}em`,
            filter: ly.filter,
            maskImage: ly.mask,
            WebkitMaskImage: ly.mask,
            ...(ly.composite ? { maskComposite: "intersect", WebkitMaskComposite: "source-in" } : {}),
          }}
        >
          {l.ch}
        </span>
      ))}
    </span>
  )
}

export default function Home() {
  const { t } = useLang()

  return (
    <section className="flex flex-1 flex-col items-center justify-center px-6 py-24">
      {/* Grain + rough edges, applied to the name */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="worn" x="-10%" y="-30%" width="120%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feGaussianBlur in="rough" stdDeviation="0.5" result="soft" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0.89  0 0 0 0 0.88  0 0 0 0 0.85  -2.2 0 0 0 0.82" result="speck" />
          <feComposite in="speck" in2="soft" operator="in" result="grain" />
          <feMerge>
            <feMergeNode in="soft" />
            <feMergeNode in="grain" />
          </feMerge>
        </filter>
      </svg>

      <h1
        aria-label="Pablo Arenas"
        className="reveal grid select-none text-center font-sans text-[22vw] font-extrabold lowercase leading-[0.92] tracking-normal text-[#1c1c1c] md:text-[12.5vw] xl:text-[11vw]"
        style={{ "--d": "0s" } as React.CSSProperties}
      >
        <span aria-hidden="true" className="flex flex-wrap justify-center gap-x-[0.24em]">
          {WORDS.map((w, i) => (
            <span key={i} className="inline-flex">
              {w.map((l, j) => (
                <Glyph key={j} l={l} />
              ))}
            </span>
          ))}
        </span>
      </h1>

      <nav
        aria-label="Principal"
        className="home-nav reveal mt-[7vh] flex items-center gap-12 font-sans text-[13px] font-light text-[#141414] md:gap-16"
        style={{ "--d": ".55s" } as React.CSSProperties}
      >
        {[
          { label: t.projects, to: "/work" },
          { label: t.about, to: "/ethos" },
        ].map((item) => (
          <Link key={item.to} to={item.to} className="home-link py-2 uppercase tracking-[0.24em]">
            {item.label}
          </Link>
        ))}
      </nav>

      <style>{`
        /* Hover: the other option fades out of focus, the chosen one stays in ink */
        .home-link { transition: color .7s ease, filter .7s ease, opacity .7s ease; }
        .home-nav:has(.home-link:hover) .home-link:not(:hover) { color: #8c8c8c; filter: blur(1.5px); opacity: .55; }
      `}</style>
    </section>
  )
}
