import { useEffect, useState } from "react"
import { Outlet, useLocation } from "react-router"
import Footer from "./Footer"

// Blank pause before the site settles in: longer on first visit, brief after that
const INTRO_FIRST_MS = 1200
const INTRO_AGAIN_MS = 280
const SEEN_KEY = "intro-seen"

async function waitForFonts(ms: number) {
  const fonts = document.fonts
  if (!fonts?.ready) {
    await new Promise((r) => setTimeout(r, ms))
    return
  }
  await Promise.race([fonts.ready, new Promise((r) => setTimeout(r, ms))])
}

export default function Layout() {
  const { pathname } = useLocation()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let alive = true
    const seen = sessionStorage.getItem(SEEN_KEY) === "1"
    sessionStorage.setItem(SEEN_KEY, "1")
    const ms = seen ? INTRO_AGAIN_MS : INTRO_FIRST_MS

    ;(async () => {
      await waitForFonts(ms)
      if (alive) setReady(true)
    })()

    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" })
  }, [pathname])

  if (!ready) return <div className="h-[100svh] bg-[#fdfdfd]" aria-hidden="true" />

  return (
    <div className="relative flex min-h-[100svh] flex-col bg-[#fdfdfd] font-sans text-[#141414]">
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <div className="reveal" style={{ "--d": "0.55s" } as React.CSSProperties}>
        <Footer />
      </div>

      <style>{`
        .reveal {
          opacity: 0;
          animation: site-reveal 0.8s ease-out var(--d, 0s) forwards;
        }
        @keyframes site-reveal {
          to { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .reveal { animation: none; opacity: 1; }
        }
      `}</style>
    </div>
  )
}
