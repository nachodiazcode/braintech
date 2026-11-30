import React, { useCallback, useEffect, useRef, useState } from "react"
import { SCENES, getSceneById } from "../lib/scenes"
import { handleMagneticLeave, handleMagneticMove } from "../lib/motion"
import { waLink } from "../lib/contact"
import { BrandLogo } from "./BrandLogo"
import { NeuralSpatialCanvas } from "./NeuralSpatialCanvas"
import { MagneticCursor } from "./MagneticCursor"
import { FullscreenMenu } from "./FullscreenMenu"
import { HeroScene } from "./scenes/HeroScene"
import { ServicesScene } from "./scenes/ServicesScene"
import { ProjectsScene } from "./scenes/ProjectsScene"
import { CoursesScene } from "./scenes/CoursesScene"
import { AboutScene } from "./scenes/AboutScene"
import { ContactScene } from "./scenes/ContactScene"

export function BraintechExperience({
  settings,
  projects,
  courses,
  faqs,
  initialScene = "inicio",
  locationSearch = "",
}) {
  const [activeScene, setActiveScene] = useState(initialScene)
  const [direction, setDirection] = useState(1)
  const [menuOpen, setMenuOpen] = useState(false)
  const [subTarget, setSubTarget] = useState(null)
  const [contactTema, setContactTema] = useState(() => {
    if (typeof window === "undefined") return ""
    return new URLSearchParams(locationSearch || window.location.search || "").get("tema") || ""
  })
  const [theme, setTheme] = useState("dark")
  const [toast, setToast] = useState("")
  const [santiagoTime, setSantiagoTime] = useState("--:--")
  const wheelLockRef = useRef(0)
  const toastTimerRef = useRef(null)

  useEffect(() => {
    const isLight = document.documentElement.classList.contains("theme-light")
    setTheme(isLight ? "light" : "dark")
  }, [])

  useEffect(() => {
    const formatClock = () => {
      try {
        const str = new Intl.DateTimeFormat("es-CL", {
          timeZone: "America/Santiago",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date())
        setSantiagoTime(`SCL ${str}`)
      } catch (e) {
        setSantiagoTime("SCL GMT-3")
      }
    }
    formatClock()
    const timer = setInterval(formatClock, 30000)
    return () => clearInterval(timer)
  }, [])

  const showToast = useCallback((msg) => {
    setToast(msg)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(""), 2600)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark"
    setTheme(next)
    const root = document.documentElement
    root.classList.toggle("theme-light", next === "light")
    root.classList.toggle("dark", next === "dark")
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute("content", next === "light" ? "#f4f2ec" : "#07070b")
    try {
      localStorage.setItem("bt_theme", next)
    } catch (e) {}
  }, [theme])

  const copyEmail = useCallback(() => {
    const email = settings.email || "contacto@braintech.lat"
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(email).then(
        () => showToast(`Copiado al portapapeles: ${email}`),
        () => showToast(email)
      )
    } else {
      showToast(email)
    }
  }, [settings.email, showToast])

  const navigateTo = useCallback(
    (targetId, options = {}) => {
      const target = getSceneById(targetId)
      const currentIdx = SCENES.findIndex((s) => s.id === activeScene)
      const nextIdx = SCENES.findIndex((s) => s.id === target.id)
      setDirection(nextIdx >= currentIdx ? 1 : -1)
      setActiveScene(target.id)
      setSubTarget(options.sub !== undefined ? { scene: target.id, value: options.sub, seq: Date.now() } : null)
      if (options.tema !== undefined) {
        setContactTema(options.tema)
      }
      if (typeof window !== "undefined") {
        const qs = options.tema ? `?tema=${encodeURIComponent(options.tema)}` : ""
        window.history.replaceState(null, "", `${target.path}${qs}`)
      }
    },
    [activeScene]
  )

  const stepScene = useCallback(
    (delta) => {
      const idx = SCENES.findIndex((s) => s.id === activeScene)
      const nextIdx = (idx + delta + SCENES.length) % SCENES.length
      navigateTo(SCENES[nextIdx].id)
    },
    [activeScene, navigateTo]
  )

  useEffect(() => {
    const onKeyDown = (event) => {
      const tag = event.target?.tagName
      const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || event.target?.isContentEditable
      if (event.key === "Escape") {
        if (menuOpen) setMenuOpen(false)
        return
      }
      if (typing || event.metaKey || event.ctrlKey || event.altKey) return

      if (event.key === "m" || event.key === "M") {
        event.preventDefault()
        setMenuOpen((prev) => !prev)
        return
      }

      if (menuOpen) return

      if (event.key === "ArrowRight") {
        event.preventDefault()
        stepScene(1)
      } else if (event.key === "ArrowLeft") {
        event.preventDefault()
        stepScene(-1)
      } else if (/^[1-6]$/.test(event.key)) {
        const scene = SCENES[Number(event.key) - 1]
        if (scene) navigateTo(scene.id)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [menuOpen, stepScene, navigateTo])

  useEffect(() => {
    const onWheel = (event) => {
      if (menuOpen) return
      const target = event.target instanceof Element ? event.target : null
      if (target && target.closest(".modal-panel, .faq-accordion, select, textarea")) return
      const absY = Math.abs(event.deltaY)
      const absX = Math.abs(event.deltaX)
      const dominant = absY >= absX ? event.deltaY : event.deltaX
      if (Math.abs(dominant) < 42) return

      const now = Date.now()
      if (now - wheelLockRef.current < 950) return
      wheelLockRef.current = now

      const idx = SCENES.findIndex((s) => s.id === activeScene)
      if (dominant > 0 && idx < SCENES.length - 1) {
        navigateTo(SCENES[idx + 1].id)
      } else if (dominant < 0 && idx > 0) {
        navigateTo(SCENES[idx - 1].id)
      }
    }

    window.addEventListener("wheel", onWheel, { passive: true })
    return () => window.removeEventListener("wheel", onWheel)
  }, [activeScene, menuOpen, navigateTo])

  const activeMeta = getSceneById(activeScene)
  const activeIndex = SCENES.findIndex((s) => s.id === activeScene)
  const sceneSub = subTarget && subTarget.scene === activeScene ? subTarget.value : undefined

  return (
    <div className="bt-app" data-scene={activeScene}>
      <a className="skip-2026" href="#spatial-stage">Saltar al contenido</a>

      <NeuralSpatialCanvas activeScene={activeScene} menuOpen={menuOpen} />
      <div className="grain-layer" aria-hidden="true" />
      <MagneticCursor />

      <header className="hud-top">
        <div className="hud-left">
          <button
            type="button"
            className="hud-logo-btn"
            onClick={() => navigateTo("inicio")}
            aria-label="BrainTech, ir al inicio"
            data-cursor="INICIO"
          >
            <BrandLogo />
          </button>

          <div className="hud-status" title="Disponible para nuevos proyectos">
            <span className="dot-live" />
            <span className="mono">DISPONIBLE · {settings.city.toUpperCase()}</span>
          </div>
        </div>

        <button
          type="button"
          className="hud-chapter-pill"
          onClick={() => setMenuOpen(true)}
          aria-label="Abrir índice completo de capítulos"
          data-cursor="ÍNDICE"
        >
          <span className="mono hud-ch-idx">{activeMeta.index} / 06</span>
          <span className="hud-ch-sep">·</span>
          <span className="hud-ch-name">{activeMeta.menuTitle}</span>
          <span className="hud-ch-chev" aria-hidden="true">▾</span>
        </button>

        <div className="hud-right">
          <button
            type="button"
            className="hud-icon-btn"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            data-cursor={theme === "dark" ? "CLARO" : "OSCURO"}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="hud-cta-btn"
            onClick={() => navigateTo("contacto")}
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            data-cursor="CONTACTO"
          >
            <span>Conversemos</span>
            <span>→</span>
          </button>

          <button
            type="button"
            className={`hud-menu-btn${menuOpen ? " is-open" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Cerrar menú interactivo" : "Abrir menú interactivo"}
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            data-cursor="MENÚ"
          >
            <span className="menu-grid-ico" aria-hidden="true">
              <i /><i /><i /><i />
            </span>
            <span className="menu-btn-label">MENÚ</span>
            <kbd>M</kbd>
          </button>
        </div>
      </header>

      <main id="spatial-stage" className="spatial-stage">
        <div
          key={activeScene}
          className={`scene-shell ${direction >= 0 ? "dir-next" : "dir-prev"}`}
        >
          {activeScene === "inicio" && (
            <HeroScene
              settings={settings}
              onNavigate={navigateTo}
              onOpenMenu={() => setMenuOpen(true)}
            />
          )}
          {activeScene === "servicios" && (
            <ServicesScene
              onNavigate={navigateTo}
              initialSub={sceneSub}
            />
          )}
          {activeScene === "proyectos" && (
            <ProjectsScene
              projects={projects}
              onNavigate={navigateTo}
              initialSub={sceneSub}
            />
          )}
          {activeScene === "cursos" && (
            <CoursesScene
              courses={courses}
              settings={settings}
              onNavigate={navigateTo}
              initialSub={sceneSub}
            />
          )}
          {activeScene === "nosotros" && (
            <AboutScene
              onNavigate={navigateTo}
              initialSub={sceneSub}
            />
          )}
          {activeScene === "contacto" && (
            <ContactScene
              settings={settings}
              faqs={faqs}
              initialTema={contactTema}
              initialSub={sceneSub}
              onCopyEmail={copyEmail}
            />
          )}
        </div>
      </main>

      <nav className="hud-dock" aria-label="Navegación entre capítulos">
        <div className="dock-left mono">
          <span>{santiagoTime}</span>
          <span className="dock-sep">·</span>
          <span className="dock-hint">← → / WHEEL</span>
        </div>

        <div className="dock-pills" role="tablist" aria-label="Capítulos">
          {SCENES.map((scene) => {
            const isOn = activeScene === scene.id
            return (
              <button
                key={scene.id}
                type="button"
                role="tab"
                aria-selected={isOn}
                className={`dock-pill${isOn ? " is-on" : ""}`}
                onClick={() => navigateTo(scene.id)}
                data-cursor={scene.index}
              >
                <span className="mono dock-num">{scene.index}</span>
                <span className="dock-label">{scene.label}</span>
                {scene.badge ? <span className="dock-dot-new" aria-hidden="true" /> : null}
              </button>
            )
          })}
        </div>

        <div className="dock-right">
          <div className="dock-arrows">
            <button
              type="button"
              className="pager-btn"
              onClick={() => stepScene(-1)}
              aria-label="Capítulo anterior"
              data-cursor="ANT"
            >
              ←
            </button>
            <button
              type="button"
              className="pager-btn"
              onClick={() => stepScene(1)}
              aria-label="Siguiente capítulo"
              data-cursor="SIG"
            >
              →
            </button>
          </div>
          <a
            href={waLink(settings.whatsapp, "Hola, me gustaría conversar sobre un proyecto con BrainTech.")}
            target="_blank"
            rel="noopener noreferrer"
            className="dock-wa-btn"
            aria-label="Escribir por WhatsApp"
            data-cursor="WHATSAPP"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
          </a>
        </div>

        <div className="dock-progress-track" aria-hidden="true">
          <div
            className="dock-progress-fill"
            style={{ width: `${((activeIndex + 1) / SCENES.length) * 100}%` }}
          />
        </div>
      </nav>

      <FullscreenMenu
        open={menuOpen}
        activeScene={activeScene}
        onClose={() => setMenuOpen(false)}
        onNavigate={navigateTo}
        onCopyEmail={copyEmail}
        settings={settings}
        projects={projects}
        santiagoTime={santiagoTime}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {toast ? (
        <div className="bt-toast" role="status" aria-live="polite">
          <span className="dot-live" />
          <span>{toast}</span>
        </div>
      ) : null}
    </div>
  )
}
