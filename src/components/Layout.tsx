import { useEffect, useState } from "react"
import { Outlet, useLocation } from "react-router"
import Footer from "./Footer"

// Blank white pause before the site settles in: full length on the first visit of a session, brief after that
const INTRO_FIRST_MS = 1500
const INTRO_AGAIN_MS = 350
const SEEN_KEY = "intro-seen"

export default function Layout() {
  const { pathname } = useLocation()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const seen = sessionStorage.getItem(SEEN_KEY) === "1"
    sessionStorage.setItem(SEEN_KEY, "1")
    const id = setTimeout(() => setReady(true), seen ? INTRO_AGAIN_MS : INTRO_FIRST_MS)
    return () => clearTimeout(id)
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
      <div className="reveal" style={{ "--d": "1.1s" } as React.CSSProperties}>
        <Footer />
      </div>

      <style>{`
        .reveal {
          opacity: 0;
          transform: translate3d(0, 6px, 0);
          animation: site-reveal 1s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0s) forwards;
        }
        @keyframes site-reveal {
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .reveal { animation: none; opacity: 1; transform: none; }
        }
      `}</style>
    </div>
  )
}
