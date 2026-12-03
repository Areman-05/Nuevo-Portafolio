import { useEffect, useState } from "react"
import { Outlet, useLocation } from "react-router"
import Footer from "./Footer"

// Blank white pause before the site settles in
const INTRO_MS = 1500

export default function Layout() {
  const { pathname } = useLocation()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const id = setTimeout(() => setReady(true), INTRO_MS)
    return () => clearTimeout(id)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" })
  }, [pathname])

  if (!ready) return <div className="h-[100svh] bg-[#e4e1da]" aria-hidden="true" />

  return (
    <div className="paper relative flex min-h-[100svh] flex-col bg-[#e4e1da] font-sans text-[#141414]">
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <div className="reveal" style={{ "--d": "1.1s" } as React.CSSProperties}>
        <Footer />
      </div>

      <style>{`
        /* Worn paper: faint fibre grain over the off-white */
        .paper::before {
          content: ""; position: fixed; inset: 0; pointer-events: none; z-index: 50; opacity: .5; mix-blend-mode: multiply;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .45 0 0 0 0 .42 0 0 0 0 .38 0 0 0 .35 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }
        /* Soot settled toward the edges */
        .paper::after {
          content: ""; position: fixed; inset: 0; pointer-events: none; z-index: 49;
          background: radial-gradient(ellipse 85% 75% at 50% 45%, transparent 55%, rgba(40,36,30,.10) 100%);
        }
        .reveal { opacity: 0; animation: site-reveal 1.8s cubic-bezier(.22,.61,.36,1) var(--d, 0s) forwards; }
        @keyframes site-reveal {
          0% { opacity: 0; filter: blur(16px); transform: translateY(10px) scale(1.015); }
          60% { opacity: 1; }
          100% { opacity: 1; filter: blur(0); transform: none; }
        }
        @media (prefers-reduced-motion: reduce) { .reveal { animation: none; opacity: 1; } }
      `}</style>
    </div>
  )
}
