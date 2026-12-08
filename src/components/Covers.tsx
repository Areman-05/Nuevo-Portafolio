import { useEffect, useState } from "react"

const NAU = "nau 22"

// Nau 22: typed left to right behind an underscore caret, held, then deleted fast
function NauCover() {
  const [n, setN] = useState(0)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(NAU.length)
      return
    }
    let i = 0
    let dir = 1
    let t: ReturnType<typeof setTimeout>
    const tick = () => {
      i += dir
      setN(i)
      if (dir === 1 && i === NAU.length) {
        dir = -1
        t = setTimeout(tick, 2400)
      } else if (dir === -1 && i === 0) {
        dir = 1
        t = setTimeout(tick, 800)
      } else {
        t = setTimeout(tick, dir === 1 ? 140 + Math.random() * 110 : 42)
      }
    }
    t = setTimeout(tick, 700)
    return () => clearTimeout(t)
  }, [])

  const idle = n === 0 || n === NAU.length

  return (
    <div className="@container flex h-full w-full items-center justify-center bg-white ring-1 ring-inset ring-black/[0.06]">
      <p className="font-nau text-[21cqw] font-medium leading-none tracking-[-0.005em] whitespace-pre text-[#151515]">
        <span>{NAU.slice(0, n)}</span>
        <span className="relative inline-block w-0">
          <i className={`absolute bottom-[-0.02em] left-[0.04em] block h-[0.05em] w-[0.42em] bg-current ${idle ? "caret-blink" : ""}`} />
        </span>
        <span className="invisible">{NAU.slice(n)}</span>
      </p>
    </div>
  )
}

// Kiln: the frame traces from the bottom-left corner up to the top-right, holds, then erases the same way
function KilnCover() {
  return (
    <div className="@container flex h-full w-full items-center justify-center bg-[#050505]">
      <div className="kiln-box relative flex aspect-[625/340] w-[72%] items-center justify-center">
        <span className="font-kiln pl-[0.17em] text-[18cqw] font-light leading-none tracking-[0.17em] text-white">kiln</span>
      </div>
    </div>
  )
}

export const COVERS: Record<string, () => React.JSX.Element> = { "nau-22": NauCover, kiln: KilnCover }

export function CoverStyles() {
  return (
    <style>{`
      .caret-blink { animation: caret 1.05s steps(1) infinite; }
      @keyframes caret { 50% { opacity: 0; } }

      .kiln-box::after {
        content: ""; position: absolute; inset: 0; pointer-events: none;
        background-image: linear-gradient(#fff,#fff), linear-gradient(#fff,#fff), linear-gradient(#fff,#fff), linear-gradient(#fff,#fff);
        background-repeat: no-repeat;
        background-position: 0 100%, 0 100%, 0 0, 100% 100%;
        background-size: 0 1px, 1px 0, 0 1px, 1px 0;
        animation: kiln-trace 4.2s cubic-bezier(.65,0,.35,1) infinite;
      }
      /* bottom + left grow from the bottom-left corner, then top + right close at the top-right;
         the erase follows the same route by flipping each line's anchor */
      @keyframes kiln-trace {
        0% { background-position: 0 100%, 0 100%, 0 0, 100% 100%; background-size: 0 1px, 1px 0, 0 1px, 1px 0; }
        18% { background-position: 0 100%, 0 100%, 0 0, 100% 100%; background-size: 100% 1px, 1px 100%, 0 1px, 1px 0; }
        36%, 62% { background-position: 0 100%, 0 100%, 0 0, 100% 100%; background-size: 100% 1px, 1px 100%, 100% 1px, 1px 100%; }
        62.1% { background-position: 100% 100%, 0 0, 100% 0, 100% 0; background-size: 100% 1px, 1px 100%, 100% 1px, 1px 100%; }
        78% { background-position: 100% 100%, 0 0, 100% 0, 100% 0; background-size: 0 1px, 1px 0, 100% 1px, 1px 100%; }
        94%, 100% { background-position: 100% 100%, 0 0, 100% 0, 100% 0; background-size: 0 1px, 1px 0, 0 1px, 1px 0; }
      }
      @media (prefers-reduced-motion: reduce) {
        .caret-blink { animation: none; }
        .kiln-box::after { animation: none; background-size: 100% 1px, 1px 100%, 100% 1px, 1px 100%; }
      }
    `}</style>
  )
}
