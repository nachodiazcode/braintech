export function handleMagneticMove(event) {
  if (typeof window === "undefined") return
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  const el = event.currentTarget
  const rect = el.getBoundingClientRect()
  const x = (event.clientX - rect.left - rect.width / 2) * 0.24
  const y = (event.clientY - rect.top - rect.height / 2) * 0.28
  el.style.setProperty("--mx-x", `${x.toFixed(1)}px`)
  el.style.setProperty("--mx-y", `${y.toFixed(1)}px`)
}

export function handleMagneticLeave(event) {
  const el = event.currentTarget
  el.style.setProperty("--mx-x", "0px")
  el.style.setProperty("--mx-y", "0px")
}

export function handleSpotlightMove(event) {
  const el = event.currentTarget
  const rect = el.getBoundingClientRect()
  el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`)
  el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`)
}

export function handleTiltMove(event, maxDeg = 6) {
  if (typeof window === "undefined") return
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  const el = event.currentTarget
  const rect = el.getBoundingClientRect()
  const px = (event.clientX - rect.left) / rect.width - 0.5
  const py = (event.clientY - rect.top) / rect.height - 0.5
  el.style.setProperty("--rx", `${(-py * maxDeg).toFixed(2)}deg`)
  el.style.setProperty("--ry", `${(px * maxDeg).toFixed(2)}deg`)
  el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`)
  el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`)
}

export function handleTiltLeave(event) {
  const el = event.currentTarget
  el.style.setProperty("--rx", "0deg")
  el.style.setProperty("--ry", "0deg")
}
