import { Fragment, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { useParams } from "react-router"
import { COVERS, CoverStyles } from "../components/Covers"
import PageBar from "../components/PageBar"
import { CaseStudy, getCases, Specimen } from "../data/cases"
import { useLang } from "../i18n"

const label = "font-sans text-[12px] font-light lowercase tracking-[0.32em]"
const light = "font-sans font-light text-[#141414]"
type Open = (src: string, alt: string) => void

// **word** -> the few words that carry the idea, in ink
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
        part.startsWith("**") ? (
          <strong key={i} className="font-normal text-[#141414]">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}

// Image with a thin grey frame so its edge reads on white
function Shot({ src, alt, ratio, onOpen }: { src: string; alt: string; ratio?: string; onOpen: Open }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <button
      type="button"
      onClick={() => onOpen(src, alt)}
      aria-label={alt}
      style={{ aspectRatio: ratio ?? "16 / 10" }}
      className={`pd-shot block w-full cursor-zoom-in border border-black/[0.09] bg-[#f5f5f3] ${
        loaded ? "is-loaded" : ""
      }`}
    >
      <img
        src={src}
        alt={alt}
        decoding="async"
        loading="lazy"
        onLoad={() => setLoaded(true)}
        ref={(el) => {
          if (el?.complete && el.naturalWidth) setLoaded(true)
        }}
        className="block h-full w-full object-cover"
      />
    </button>
  )
}

// Type and colour sheet: each sample on its own framed card, names in the site's label voice
function SpecimenSheet({ s }: { s: Specimen }) {
  const { lang } = useLang()
  return (
    <section className="pt-[14vh]">
      <ul className="grid gap-x-8 gap-y-12 md:grid-cols-3">
        {s.fonts.map((f) => (
          <li key={f.family} className="pd-r">
            <div className="flex aspect-[4/3] items-center justify-center border border-black/[0.09] px-6">
              <span
                className="whitespace-nowrap leading-none text-[#111]"
                style={{
                  fontFamily: f.css,
                  fontWeight: f.weight,
                  fontSize: f.size,
                  letterSpacing: f.tracking,
                }}
              >
                {f.sample}
              </span>
            </div>
            <p
              className={`mt-5 flex items-baseline justify-between gap-4 ${label}`}
            >
              <span className="text-[#141414]">{f.family}</span>
              <span className="text-[#8c8c8c]">{f.role[lang]}</span>
            </p>
          </li>
        ))}
      </ul>
      <ul className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
        {s.colors.map((c) => (
          <li key={c.hex} className="pd-r">
            <span
              className="block aspect-[5/2] border border-black/[0.09]"
              style={{ background: c.hex }}
            />
            <p
              className={`mt-4 flex items-baseline justify-between gap-4 ${label}`}
            >
              <span className="text-[#141414]">{c.name[lang]}</span>
              <span className="font-mono text-[11px] tracking-[0.06em] text-[#8c8c8c]">
                {c.hex}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Lightbox({
  src,
  alt,
  onClose,
}: {
  src: string
  alt: string
  onClose: () => void
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [onClose])
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="lb fixed inset-0 z-[90] flex cursor-zoom-out items-center justify-center bg-[#fdfdfd]/97 p-4 md:p-12"
    >
      <img
        src={src}
        alt={alt}
        className="lb-img max-h-[88vh] max-w-full border border-black/[0.09] object-contain"
      />
    </div>,
    document.body,
  )
}

// Live site + repo as plain, clearly underlined text links
function Links({ c }: { c: CaseStudy }) {
  const { t } = useLang()
  return (
    <div className="flex flex-wrap gap-x-12 gap-y-4">
      {c.live && (
        <a href={c.live} target="_blank" rel="noreferrer" className="pd-link">
          {t.viewLive} <span aria-hidden="true">↗</span>
        </a>
      )}
      {c.repo && (
        <a href={c.repo} target="_blank" rel="noreferrer" className="pd-link">
          {t.viewCode} <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  )
}

export default function ProjectDetail() {
  const { id } = useParams()
  const ref = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null)
  const open: Open = (src, alt) => setZoom({ src, alt })
  const { lang, t } = useLang()
  const CASES = getCases(lang)
  const index = CASES.findIndex((c) => c.id === id)
  const c = CASES[index]

  useEffect(() => {
    window.scrollTo(0, 0)
    // Reveal anything that has reached the viewport, including blocks skipped by a fast scroll
    let raf = 0
    const check = () => {
      raf = 0
      ref.current?.querySelectorAll(".pd-r:not(.pd-in)").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.88) el.classList.add("pd-in")
      })
    }
    const onScroll = () => (raf ||= requestAnimationFrame(check))
    check()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [id, lang])

  if (!c) return null
  const Cover = COVERS[c.id]

  if (!c.ready || !c.blocks) {
    return (
      <div className="flex flex-1 flex-col px-[8vw] pt-10 pb-20">
        <PageBar to="/work" label={t.projects} sticky />
        <div className="flex flex-1 flex-col justify-center py-24">
          <p className={`${label} text-[#8c8c8c]`}>{t.inProgress}</p>
          <h1
            className={`${light} mt-6 text-[16vw] leading-[0.9] tracking-[-0.03em] lowercase md:text-[9vw]`}
          >
            {c.title}
          </h1>
          <div className="mt-12">
            <Links c={c} />
          </div>
        </div>
        <PdStyles />
      </div>
    )
  }

  let side = 0

  return (
    <div ref={ref} key={id} className="flex flex-col px-[8vw] pt-10 pb-24">
      <PageBar to="/work" label={t.projects} sticky />

      <header className="pt-[16vh]">
        <p
          className={`reveal ${label} text-[#8c8c8c]`}
          style={{ "--d": ".1s" } as React.CSSProperties}
        >
          {c.kicker}
        </p>
        <h1
          className={`reveal ${light} mt-6 text-[17vw] leading-[0.9] tracking-[-0.035em] lowercase md:text-[9vw]`}
          style={{ "--d": ".2s" } as React.CSSProperties}
        >
          {c.title}
        </h1>
        <div
          className="reveal mt-10 grid gap-y-10 md:grid-cols-12 md:gap-x-8"
          style={{ "--d": ".35s" } as React.CSSProperties}
        >
          <p className="max-w-[40ch] font-sans text-[18px] font-light leading-[1.55] text-[#5a5a5a] md:col-span-6 md:text-[20px]">
            {c.outcome}
          </p>
          <div className="flex flex-col gap-8 md:col-span-5 md:col-start-8 md:items-end md:pt-1.5 md:text-right">
            <ul className={`${label} flex flex-col gap-2.5 text-[#8c8c8c]`}>
              {c.facts?.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <Links c={c} />
          </div>
        </div>
      </header>

      <div
        className="reveal mt-[12vh] aspect-video w-full overflow-hidden"
        style={{ "--d": ".5s" } as React.CSSProperties}
      >
        {Cover ? (
          <Cover />
        ) : (
          <img
            src={c.image}
            alt=""
            className="h-full w-full border border-black/[0.09] object-cover"
          />
        )}
      </div>

      {/* Spreads: image on one side, a short text on the other, alternating */}
      {c.blocks.map((b, i) => {
        const flip = b.img !== undefined && side++ % 2 === 1
        const text = (
          <div
            className={`pd-r ${
              b.img === undefined
                ? "md:col-span-6 md:col-start-4"
                : flip
                  ? "md:col-span-5 md:col-start-1 md:row-start-1 lg:col-span-4"
                  : "md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9"
            }`}
          >
            <p className={`${label} text-[#8c8c8c]`}>{b.label[lang]}</p>
            <div className="mt-7 flex flex-col gap-5">
              {b.body.map((p, j) => (
                <p
                  key={j}
                  className="pd-prose font-sans text-[15px] font-light leading-[1.85] text-[#666] md:text-[15.5px]"
                >
                  <Rich text={p[lang]} />
                </p>
              ))}
            </div>
            {b.links && (
              <div className="mt-10">
                <Links c={c} />
              </div>
            )}
          </div>
        )
        return (
          <Fragment key={`${lang}-${i}`}>
            <section className="grid items-center gap-y-10 pt-[20vh] md:grid-cols-12 md:gap-x-8">
              {b.img !== undefined && (
                <div
                  className={`pd-r md:col-span-7 ${
                    flip ? "md:col-start-6 md:row-start-1" : "md:col-start-1"
                  }`}
                >
                  <Shot
                    src={c.images[b.img]}
                    alt={b.label[lang]}
                    ratio={c.ratio}
                    onOpen={open}
                  />
                </div>
              )}
              {text}
            </section>
            {b.specimen && <SpecimenSheet s={b.specimen} />}
          </Fragment>
        )
      })}


      {zoom && (
        <Lightbox src={zoom.src} alt={zoom.alt} onClose={() => setZoom(null)} />
      )}
      <CoverStyles />
      <PdStyles />
    </div>
  )
}

function PdStyles() {
  return (
    <style>{`
      .pd-prose { text-align: justify; hyphens: auto; -webkit-hyphens: auto; text-wrap: pretty; }
      /* Text link: always underlined so it reads as a link; the arrow nudges out on hover */
      .pd-link {
        font-family: var(--font-sans); font-weight: 400; font-size: 14px; letter-spacing: .2em; text-transform: lowercase; color: #141414;
        padding-bottom: 6px; background: linear-gradient(#141414, #141414) 0 100% / 100% 1px no-repeat;
        transition: background-size .7s cubic-bezier(.65,0,.35,1);
      }
      .pd-link span { display: inline-block; margin-left: .2em; transition: transform .5s cubic-bezier(.16,1,.3,1); }
      .pd-link:hover { background-size: 35% 1px; }
      .pd-link:hover span { transform: translate(3px,-3px); }

      .pd-r { opacity: 0; transform: translateY(24px); transition: opacity 1.1s ease, transform 1.3s cubic-bezier(0.16,1,0.3,1); }
      .pd-r.pd-in { opacity: 1; transform: none; }
      .pd-shot { overflow: hidden; }
      .pd-shot img { opacity: 0; transition: opacity .9s ease .1s, transform 1.4s cubic-bezier(.16,1,.3,1); }
      .pd-shot.is-loaded img { opacity: 1; }
      .pd-shot.is-loaded:hover img { transform: scale(1.015); }

      .lb { animation: lb-in .45s ease both; }
      .lb-img { animation: lb-img .7s cubic-bezier(0.16,1,0.3,1) both; }
      @keyframes lb-in { from { opacity: 0; } }
      @keyframes lb-img { from { opacity: 0; transform: translateY(16px); } }
      @media (prefers-reduced-motion: reduce) {
        .pd-r, .pd-shot img { transition: none; opacity: 1; transform: none; }
        .lb, .lb-img { animation: none; }
      }
    `}</style>
  )
}
