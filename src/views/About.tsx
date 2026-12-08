import { useEffect, useRef } from "react"
import PageBar from "../components/PageBar"
import { EMAIL, LINKS, MAIL_HREF } from "../components/Social"
import { ABOUT, Cat, PHOTO, STACK } from "../data/about"
import useScrollReveal from "../hooks/useScrollReveal"
import { useLang } from "../i18n"

const label = "font-sans text-[12px] font-light lowercase tracking-[0.32em]"
const title = "font-sans text-[15px] font-normal text-[#141414]"
const meta = "font-sans text-[13.5px] font-light text-[#8c8c8c]"
const body = "font-sans text-[14.5px] font-light leading-[1.75] text-[#666]"
const GROUPS: Cat[] = ["design", "front", "back", "tools", "ai"]

// One column of the spec sheet: a quiet label, then its entries
function Sheet({ heading, children, className = "" }: { heading: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`sr ${className}`}>
      <p className={`${label} text-[#8c8c8c]`}>{heading}</p>
      <div className="mt-8 flex flex-col gap-7">{children}</div>
    </div>
  )
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { lang, t } = useLang()
  const c = ABOUT[lang]
  const work = c.path.filter((p) => p.kind === "work")
  const study = c.path.filter((p) => p.kind === "study")

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  useScrollReveal(ref, [lang])

  return (
    <div ref={ref} className="flex flex-col px-[8vw] pt-10 pb-24">
      <PageBar to="/" label={t.home} right={{ to: "/work", label: t.projects }} sticky />

      {/* Portrait at the centre, name and role beneath it */}
      <section className="flex flex-col items-center pt-[12vh] text-center">
        {/* The reveal animation owns `filter`, so the greyscale lives on the image inside it */}
        <div className="reveal" style={{ "--d": ".1s" } as React.CSSProperties}>
          <img
            src={PHOTO}
            alt="Pablo Arenas"
            width={290}
            height={360}
            decoding="async"
            fetchPriority="high"
            className="block w-[min(60vw,290px)] contrast-[1.04] grayscale"
          />
        </div>
        <h1 className={`reveal mt-12 ${label} text-[#141414]`} style={{ "--d": ".3s" } as React.CSSProperties}>
          pablo arenas
        </h1>
        <p className={`reveal mt-3 ${label} text-[#8c8c8c]`} style={{ "--d": ".4s" } as React.CSSProperties}>
          {t.role} · barcelona
        </p>
      </section>

      {/* In his own words */}
      <section className="mx-auto mt-[14vh] flex max-w-[46ch] flex-col gap-7 text-center">
        {c.manifesto.map((p, i) => (
          <p
            key={i}
            className={`sr font-sans font-light leading-[1.55] ${i === 0 ? "text-[22px] text-[#141414] md:text-[26px]" : "text-[16px] leading-[1.8] text-[#666] md:text-[17px]"}`}
          >
            {p}
          </p>
        ))}
      </section>

      {/* Spec sheet: contact and studies, experience and principles, tools */}
      <section className="mt-[18vh] grid gap-y-16 md:grid-cols-12 md:gap-x-8">
        <div className="flex flex-col gap-16 md:col-span-3">
          <Sheet heading={t.contact}>
            <div className="flex flex-col gap-2">
              <a href={MAIL_HREF} target="_blank" rel="noreferrer" className={`${title} w-fit transition-colors duration-500 hover:text-[#8c8c8c]`}>
                {EMAIL}
              </a>
              <p className={`${meta} flex flex-wrap gap-x-3`}>
                {LINKS.filter((l) => l.icon !== "mail").map((l, i) => (
                  <span key={l.label} className="flex gap-x-3">
                    {i > 0 && <span className="text-black/20">|</span>}
                    <a href={l.href} target="_blank" rel="noreferrer" className="transition-colors duration-500 hover:text-[#141414]">
                      {l.label}
                    </a>
                  </span>
                ))}
              </p>
            </div>
            <span className="ab-cv ab-cv--off w-fit" aria-disabled="true" title="Pronto">
              {c.cv} <span aria-hidden="true">↓</span>
            </span>
          </Sheet>
          <Sheet heading={c.kinds.study}>
            {study.map((s) => (
              <div key={s.title}>
                <p className={title}>{s.title}</p>
                <p className={`mt-1 ${meta}`}>
                  {s.place} · {s.years}
                </p>
              </div>
            ))}
          </Sheet>
        </div>

        <div className="flex flex-col gap-16 md:col-span-5 md:col-start-5">
          <Sheet heading={c.kinds.work}>
            {work.map((w) => (
              <div key={w.title}>
                <p className={title}>{w.place}</p>
                <p className={`mt-1 ${meta}`}>
                  {w.title} · {w.years}
                </p>
                <p className={`mt-3 ${body}`}>{w.desc}</p>
              </div>
            ))}
          </Sheet>
          <Sheet heading={c.thinkTitle}>
            {c.principles.map((p) => (
              <div key={p.t}>
                <p className={title}>{p.t}</p>
                <p className={`mt-1.5 ${body}`}>{p.d}</p>
              </div>
            ))}
          </Sheet>
        </div>

        <div className="md:col-span-3 md:col-start-10">
          <Sheet heading={c.stackTitle}>
            {GROUPS.map((g) => (
              <div key={g}>
                <p className={title}>{c.cats[g]}</p>
                <p className={`mt-1.5 ${meta} leading-[1.7]`}>
                  {STACK.filter((s) => s.cat === g)
                    .map((s) => s.name)
                    .join(", ")}
                </p>
              </div>
            ))}
          </Sheet>
        </div>
      </section>

      {/* Closing note */}
      <section className="sr mx-auto mt-[20vh] max-w-[44ch] text-center">
        <p className={`${label} text-[#8c8c8c]`}>{c.outsideTitle}</p>
        <p className="mt-7 font-sans text-[20px] font-light leading-[1.5] text-[#141414] md:text-[24px]">{c.outside}</p>
      </section>

      <style>{`
        .sr { opacity: 0; transform: translateY(24px); transition: opacity 1.1s ease, transform 1.3s cubic-bezier(0.16,1,0.3,1); }
        .sr.is-in { opacity: 1; transform: none; }
        .ab-cv {
          font-family: var(--font-sans); font-weight: 400; font-size: 14px; letter-spacing: .2em; text-transform: lowercase; color: #141414;
          padding-bottom: 6px; background: linear-gradient(#141414, #141414) 0 100% / 100% 1px no-repeat;
          transition: background-size .7s cubic-bezier(.65,0,.35,1);
        }
        .ab-cv span { display: inline-block; margin-left: .2em; transition: transform .5s cubic-bezier(.16,1,.3,1); }
        .ab-cv:not(.ab-cv--off):hover { background-size: 35% 1px; }
        .ab-cv:not(.ab-cv--off):hover span { transform: translateY(3px); }
        .ab-cv--off { color: #8c8c8c; cursor: default; background-size: 100% 1px; background-image: linear-gradient(#c8c4bc, #c8c4bc); }
        @media (prefers-reduced-motion: reduce) { .sr { transition: none; opacity: 1; transform: none; } }
      `}</style>
    </div>
  )
}
