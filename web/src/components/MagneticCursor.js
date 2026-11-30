import React, { useEffect, useRef, useState } from "react"

export function MagneticCursor() {
  const ringRef = useRef(null)
  const dotRef = useRef(null)
  const badgeRef = useRef(null)
  const [label, setLabel] = useState("")
  const [mode, setMode] = useState("idle")
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return () => {}
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)").matches
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine || reduce || window.innerWidth <= 900) return () => {}

    setActive(true)
    const pos = { x: -100, y: -100, rx: -100, ry: -100, dx: -100, dy: -100 }
    let raf = 0

    const onMove = (event) => {
      if (event.pointerType && event.pointerType !== "mouse") {
        setActive(false)
        return
      }
      pos.x = event.clientX
      pos.y = event.clientY
      const target = event.target instanceof Element ? event.target : null
      if (!target) return
      const custom = target.closest("[data-cursor-badge]")
      if (custom) {
        setLabel(custom.getAttribute("data-cursor-badge") || "")
        setMode("badge")
        return
      }
      const interactive = target.closest("a, button, summary, input, select, textarea")
      if (interactive) {
        setLabel("")
        setMode("hover")
        return
      }
      setLabel("")
      setMode("idle")
    }

    const onLeave = () => {
      pos.x = -120
      pos.y = -120
      setLabel("")
      setMode("idle")
    }

    const tick = () => {
      pos.rx += (pos.x - pos.rx) * 0.16
      pos.ry += (pos.y - pos.ry) * 0.16
      pos.dx += (pos.x - pos.dx) * 0.5
      pos.dy += (pos.y - pos.dy) * 0.5

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.rx}px, ${pos.ry}px, 0) translate(-50%, -50%)`
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.dx}px, ${pos.dy}px, 0) translate(-50%, -50%)`
      }
      if (badgeRef.current) {
        badgeRef.current.style.transform = `translate3d(${pos.rx + 18}px, ${pos.ry + 18}px, 0)`
      }
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("pointerleave", onLeave)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  if (!active) return null

  return (
    <>
      <div ref={ringRef} className={`bt-cursor-ring is-${mode}`} aria-hidden="true" />
      <div ref={dotRef} className={`bt-cursor-dot is-${mode}`} aria-hidden="true" />
      {label ? (
        <div ref={badgeRef} className="bt-cursor-badge mono" aria-hidden="true">
          {label}
        </div>
      ) : null}
    </>
  )
}
