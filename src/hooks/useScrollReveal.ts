import { RefObject, useEffect } from "react"

// Adds `is-in` to every `.sr` inside `ref` once it reaches the viewport, including blocks skipped by a fast scroll
export default function useScrollReveal(ref: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      ref.current?.querySelectorAll(".sr:not(.is-in)").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) el.classList.add("is-in")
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
