import React, { useEffect, useRef } from "react"

const SCENE_TINTS = {
  inicio: { a: [255, 107, 53], b: [216, 17, 89], c: [0, 180, 216] },
  servicios: { a: [216, 17, 89], b: [143, 45, 86], c: [0, 180, 216] },
  proyectos: { a: [0, 180, 216], b: [216, 17, 89], c: [255, 107, 53] },
  cursos: { a: [255, 107, 53], b: [0, 180, 216], c: [216, 17, 89] },
  nosotros: { a: [216, 17, 89], b: [255, 107, 53], c: [0, 180, 216] },
  contacto: { a: [0, 180, 216], b: [255, 107, 53], c: [216, 17, 89] },
}

export function NeuralSpatialCanvas({ activeScene, menuOpen }) {
  const canvasRef = useRef(null)
  const sceneRef = useRef(activeScene)
  const menuRef = useRef(menuOpen)

  useEffect(() => {
    sceneRef.current = activeScene
  }, [activeScene])

  useEffect(() => {
    menuRef.current = menuOpen
  }, [menuOpen])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !canvas.getContext) return () => {}
    const ctx = canvas.getContext("2d")
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let raf = 0
    let nodes = []
    const pointer = { x: -9999, y: -9999, tx: 0.5, ty: 0.45, cx: 0.5, cy: 0.45 }
    const palette = ["#ff6b35", "#d81159", "#8f2d56", "#00b4d8"]

    const buildNodes = () => {
      const count = Math.round(Math.min(68, Math.max(24, (width * height) / 23000)))
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.9 + 1.1,
        phase: Math.random() * Math.PI * 2,
        c: palette[i % palette.length],
      }))
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildNodes()
    }

    const onMove = (event) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.tx = width > 0 ? event.clientX / width : 0.5
      pointer.ty = height > 0 ? event.clientY / height : 0.5
    }

    const onLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
      pointer.tx = 0.52
      pointer.ty = 0.45
    }

    let time = 0
    const render = () => {
      time += 0.014
      const isLight = document.documentElement.classList.contains("theme-light")
      const tint = SCENE_TINTS[sceneRef.current] || SCENE_TINTS.inicio

      pointer.cx += (pointer.tx - pointer.cx) * 0.045
      pointer.cy += (pointer.ty - pointer.cy) * 0.045

      ctx.clearRect(0, 0, width, height)

      // Ambient volumetric aura following pointer inertia
      const gx = width * pointer.cx
      const gy = height * pointer.cy
      const radius = Math.max(width, height) * 0.58
      const grad1 = ctx.createRadialGradient(gx, gy, 0, gx, gy, radius)
      const alpha1 = isLight ? 0.09 : menuRef.current ? 0.17 : 0.13
      const alpha2 = isLight ? 0.05 : 0.07
      grad1.addColorStop(0, `rgba(${tint.a[0]}, ${tint.a[1]}, ${tint.a[2]}, ${alpha1})`)
      grad1.addColorStop(0.45, `rgba(${tint.b[0]}, ${tint.b[1]}, ${tint.b[2]}, ${alpha2})`)
      grad1.addColorStop(1, "rgba(0, 0, 0, 0)")
      ctx.fillStyle = grad1
      ctx.fillRect(0, 0, width, height)

      // Counter orbital glow on opposite quadrant
      const ox = width * (1 - pointer.cx * 0.7)
      const oy = height * (1 - pointer.cy * 0.65)
      const grad2 = ctx.createRadialGradient(ox, oy, 0, ox, oy, radius * 0.72)
      grad2.addColorStop(0, `rgba(${tint.c[0]}, ${tint.c[1]}, ${tint.c[2]}, ${isLight ? 0.07 : 0.1})`)
      grad2.addColorStop(1, "rgba(0, 0, 0, 0)")
      ctx.fillStyle = grad2
      ctx.fillRect(0, 0, width, height)

      // Subtle architectural crosshairs / orbital rings
      ctx.save()
      ctx.strokeStyle = isLight ? "rgba(18, 16, 24, 0.04)" : "rgba(255, 255, 255, 0.035)"
      ctx.lineWidth = 1
      const cx = width * 0.5 + (pointer.cx - 0.5) * -28
      const cy = height * 0.5 + (pointer.cy - 0.5) * -28
      const ringR = Math.min(width, height) * 0.36
      ctx.beginPath()
      ctx.arc(cx, cy, ringR, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(cx, cy, ringR * 1.42, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()

      // Neural node mesh
      const maxDist = Math.min(165, Math.max(115, width * 0.11))
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i]
        if (!reduce) {
          a.x += a.vx
          a.y += a.vy
          if (a.x < 0 || a.x > width) a.vx *= -1
          if (a.y < 0 || a.y > height) a.vy *= -1

          const dx = pointer.x - a.x
          const dy = pointer.y - a.y
          const dist = Math.hypot(dx, dy)
          if (dist < 190 && dist > 1) {
            a.x += dx * 0.005
            a.y += dy * 0.005
          }
        }

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < maxDist) {
            const strength = 1 - dist / maxDist
            ctx.globalAlpha = strength * (isLight ? 0.18 : 0.26)
            ctx.strokeStyle = a.c
            ctx.lineWidth = 0.95
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i]
        const pulse = reduce ? 1 : 0.72 + Math.sin(time * 1.8 + node.phase) * 0.28
        ctx.globalAlpha = (isLight ? 0.5 : 0.75) * pulse
        ctx.fillStyle = node.c
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      if (!reduce) {
        raf = requestAnimationFrame(render)
      }
    }

    resize()
    render()

    window.addEventListener("resize", resize)
    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerleave", onLeave)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="spatial-canvas" aria-hidden="true" />
}
