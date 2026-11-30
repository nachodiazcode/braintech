export function initSite() {
  if (typeof document === "undefined") return () => {}

  const root = document.documentElement
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const fine = window.matchMedia("(pointer: fine)").matches
  const cleanups = []
  const observers = []
  const timers = []

  const on = (target, type, fn, options) => {
    if (!target) return
    target.addEventListener(type, fn, options)
    cleanups.push(() => target.removeEventListener(type, fn, options))
  }
  const later = (fn, ms) => {
    const id = setTimeout(fn, ms)
    timers.push(id)
  }

  document.body.classList.remove("no-js")

  const applyTheme = (theme) => {
    const light = theme === "light"
    root.classList.toggle("theme-light", light)
    root.classList.toggle("dark", !light)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute("content", light ? "#f3f0e8" : "#10100e")
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.setAttribute("aria-label", light ? "Cambiar a modo oscuro" : "Cambiar a modo claro")
    })
  }
  applyTheme(root.classList.contains("theme-light") ? "light" : "dark")
  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    on(button, "click", () => {
      const next = root.classList.contains("theme-light") ? "dark" : "light"
      try { localStorage.setItem("bt_theme", next) } catch (error) {}
      applyTheme(next)
    })
  })

  const nav = document.querySelector(".nav")
  const progress = document.querySelector(".progress")
  const menuBtn = document.querySelector(".menu-btn")
  const menu = document.getElementById("mobile-menu")
  let lastY = window.scrollY
  let ticking = false

  const setMenu = (open) => {
    if (!menu || !menuBtn) return
    menu.classList.toggle("open", open)
    menu.setAttribute("aria-hidden", String(!open))
    menuBtn.setAttribute("aria-expanded", String(open))
    menuBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú")
    document.body.style.overflow = open ? "hidden" : ""
  }

  const stepsEl = document.getElementById("steps")
  const stepItems = stepsEl ? stepsEl.querySelectorAll(".step") : []
  const updateSteps = () => {
    if (!stepsEl) return
    const rect = stepsEl.getBoundingClientRect()
    const mid = window.innerHeight * 0.55
    const amount = Math.min(Math.max((mid - rect.top) / rect.height, 0), 1)
    stepsEl.style.setProperty("--p", amount.toFixed(3))
    stepItems.forEach((step) => step.classList.toggle("on", step.getBoundingClientRect().top < mid))
  }

  const onScroll = () => {
    const y = window.scrollY
    const max = document.documentElement.scrollHeight - window.innerHeight
    if (progress) progress.style.setProperty("--sp", max > 0 ? (y / max).toFixed(4) : "0")
    if (nav) {
      nav.classList.toggle("scrolled", y > 30)
      if (!menu || !menu.classList.contains("open")) nav.classList.toggle("hide", y > lastY && y > 500)
    }
    lastY = y
    updateSteps()
    ticking = false
  }
  on(window, "scroll", () => {
    if (!ticking) {
      requestAnimationFrame(onScroll)
      ticking = true
    }
  }, { passive: true })
  on(menuBtn, "click", () => setMenu(!menu.classList.contains("open")))
  if (menu) menu.querySelectorAll("a").forEach((link) => on(link, "click", () => setMenu(false)))
  on(document, "keydown", (event) => {
    if (event.key === "Escape") setMenu(false)
  })

  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in")
        reveal.unobserve(entry.target)
      }
    })
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" })
  observers.push(reveal)
  document.querySelectorAll("[data-reveal]").forEach((element) => reveal.observe(element))

  if (fine) {
    document.querySelectorAll("[data-spot]").forEach((card) => {
      on(card, "pointermove", (event) => {
        const rect = card.getBoundingClientRect()
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`)
        card.style.setProperty("--my", `${event.clientY - rect.top}px`)
      })
    })
  }

  if (fine && !reduce) {
    document.querySelectorAll("[data-magnetic]").forEach((button) => {
      on(button, "pointermove", (event) => {
        const rect = button.getBoundingClientRect()
        button.style.setProperty("--bx", `${(event.clientX - rect.left - rect.width / 2) * 0.22}px`)
        button.style.setProperty("--by", `${(event.clientY - rect.top - rect.height / 2) * 0.3}px`)
      })
      on(button, "pointerleave", () => {
        button.style.setProperty("--bx", "0px")
        button.style.setProperty("--by", "0px")
      })
    })
  }

  const stage = document.getElementById("stage")
  if (fine && !reduce && stage && window.innerWidth > 1020) {
    const hero = stage.closest(".hero")
    on(hero, "pointermove", (event) => {
      const x = event.clientX / window.innerWidth - 0.5
      const y = event.clientY / window.innerHeight - 0.5
      stage.style.transform = `rotateY(${-8 + x * 8}deg) rotateX(${4 - y * 6}deg)`
    })
  }

  document.querySelectorAll(".match .bar b").forEach((bar) => { bar.style.width = "0" })
  const matchObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      entry.target.querySelectorAll(".bar b").forEach((bar) => {
        bar.style.width = bar.style.getPropertyValue("--w")
      })
      matchObserver.unobserve(entry.target)
    })
  }, { threshold: 0.4 })
  observers.push(matchObserver)
  document.querySelectorAll(".match").forEach((match) => matchObserver.observe(match))

  const compare = document.getElementById("compare")
  if (compare) {
    const wire = document.getElementById("compare-wire")
    const finalShot = document.getElementById("compare-final")
    const range = compare.querySelector("input")
    if (wire && finalShot) wire.innerHTML = finalShot.innerHTML
    const setPos = (value) => compare.style.setProperty("--pos", `${value}%`)
    if (range) {
      on(range, "input", () => setPos(range.value))
      if (!reduce) {
        const hint = new IntersectionObserver((entries, obs) => {
          if (!entries[0].isIntersecting) return
          obs.disconnect()
          later(() => {
            const started = performance.now()
            const step = (now) => {
              const progress = Math.min((now - started) / 1800, 1)
              const value = 50 + Math.sin(progress * Math.PI * 2) * 22 * (1 - progress)
              setPos(value)
              range.value = value
              if (progress < 1) requestAnimationFrame(step)
            }
            requestAnimationFrame(step)
          }, 500)
        }, { threshold: 0.6 })
        hint.observe(compare)
        observers.push(hint)
      }
    }
  }

  const canvas = document.getElementById("neural")
  let raf = 0
  let running = false
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d")
    const colors = ["#ff6b35", "#d81159", "#8f2d56", "#00b4d8"]
    let nodes = []
    let width = 0
    let height = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const mouse = { x: -9999, y: -9999 }

    const size = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(70, Math.max(26, (width * height) / 22000)))
      nodes = []
      for (let i = 0; i < count; i += 1) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: Math.random() * 2.2 + 1.2,
          c: colors[Math.floor(((i / count) * colors.length * 0.999 + Math.random() * 1.2)) % colors.length],
        })
      }
    }
    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const light = root.classList.contains("theme-light")
      const maxD = 140
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i]
        if (!reduce) {
          a.x += a.vx
          a.y += a.vy
          if (a.x < 0 || a.x > width) a.vx *= -1
          if (a.y < 0 || a.y > height) a.vy *= -1
          const mdx = mouse.x - a.x
          const mdy = mouse.y - a.y
          const md = Math.hypot(mdx, mdy)
          if (md < 180) {
            a.x += mdx * 0.004
            a.y += mdy * 0.004
          }
        }
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j]
          const distance = Math.hypot(a.x - b.x, a.y - b.y)
          if (distance < maxD) {
            ctx.globalAlpha = (1 - distance / maxD) * (light ? 0.28 : 0.35)
            ctx.strokeStyle = a.c
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      nodes.forEach((node) => {
        ctx.globalAlpha = light ? 0.7 : 0.85
        ctx.fillStyle = node.c
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.globalAlpha = 1
      if (running && !reduce) raf = requestAnimationFrame(draw)
    }
    size()
    running = true
    draw()
    let resizeTimer
    on(window, "resize", () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        size()
        if (reduce) draw()
      }, 200)
    })
    const parent = canvas.parentElement
    on(parent, "pointermove", (event) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = event.clientX - rect.left
      mouse.y = event.clientY - rect.top
    })
    on(parent, "pointerleave", () => { mouse.x = mouse.y = -9999 })
    const canvasObserver = new IntersectionObserver((entries) => {
      const visible = entries[0].isIntersecting
      if (visible && !running) {
        running = true
        if (!reduce) raf = requestAnimationFrame(draw)
      }
      if (!visible) {
        running = false
        cancelAnimationFrame(raf)
      }
    })
    canvasObserver.observe(canvas)
    observers.push(canvasObserver)
  }

  onScroll()

  return () => {
    running = false
    cancelAnimationFrame(raf)
    if (menu) setMenu(false)
    observers.forEach((observer) => observer.disconnect())
    timers.forEach((id) => clearTimeout(id))
    cleanups.forEach((fn) => fn())
  }
}
