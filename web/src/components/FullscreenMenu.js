import React, { useEffect, useState } from "react"
import { SCENES } from "../lib/scenes"
import { handleMagneticLeave, handleMagneticMove, handleTiltLeave, handleTiltMove } from "../lib/motion"
import { waLink } from "../lib/contact"
import { BrandLogo } from "./BrandLogo"

function MenuPreviewVisual({ scene, projects }) {
  if (scene.id === "inicio") {
    return (
      <div className="fm-vis fm-vis-hero">
        <div className="fm-vis-head">
          <span className="dot-live" />
          <span>PANEL · BRAINTECH 2026</span>
          <span className="mono">99.8% SLA</span>
        </div>
        <svg viewBox="0 0 320 110" className="fm-wave" aria-hidden="true">
          <defs>
            <linearGradient id="fm-wg" x1="0" x2="1">
              <stop offset="0%" stopColor="#ff6b35" />
              <stop offset="50%" stopColor="#d81159" />
              <stop offset="100%" stopColor="#00b4d8" />
            </linearGradient>
            <linearGradient id="fm-wa" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#d81159" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#d81159" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 86 C35 80 55 58 90 62 S145 36 180 42 S235 16 270 22 S300 10 320 8 V110 H0 Z" fill="url(#fm-wa)" />
          <path d="M0 86 C35 80 55 58 90 62 S145 36 180 42 S235 16 270 22 S300 10 320 8" fill="none" stroke="url(#fm-wg)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="270" cy="22" r="4.5" fill="#fff" stroke="#00b4d8" strokeWidth="2.5" />
        </svg>
        <div className="fm-vis-chips">
          <span>UX/UI Systems</span>
          <span>Full-Stack</span>
          <span>Agilidad Real</span>
        </div>
      </div>
    )
  }

  if (scene.id === "servicios") {
    return (
      <div className="fm-vis fm-vis-svc">
        <div className="fm-svc-grid">
          <div><small>01</small><strong>Diseño UX/UI</strong><span>Prototipos & Systems</span></div>
          <div><small>02</small><strong>Ingeniería</strong><span>Web, SaaS & APIs</span></div>
          <div><small>03</small><strong>Agilidad</strong><span>Scrum, Kanban & SAFe</span></div>
          <div><small>04</small><strong>Talento TI</strong><span>Hunting & Squads</span></div>
        </div>
      </div>
    )
  }

  if (scene.id === "proyectos") {
    const sample = projects && projects[0]
    return (
      <div className="fm-vis fm-vis-proj">
        <div className="fm-vis-head">
          <span>{sample ? sample.client : "BancoEstado"}</span>
          <span className="mono">06 CASOS</span>
        </div>
        {sample && sample.visualHtml ? (
          <div className="fm-proj-svg in" dangerouslySetInnerHTML={{ __html: sample.visualHtml }} />
        ) : null}
      </div>
    )
  }

  if (scene.id === "cursos") {
    return (
      <div className="fm-vis fm-vis-courses">
        <div className="fm-course-row"><span>IA Generativa & Agentes</span><b>24h</b></div>
        <div className="fm-course-row"><span>Leading SAFe® 6.0</span><b>16h</b></div>
        <div className="fm-course-row"><span>DevOps & Kubernetes</span><b>28h</b></div>
        <div className="fm-course-row"><span>TDD & Clean Code</span><b>32h</b></div>
      </div>
    )
  }

  if (scene.id === "nosotros") {
    return (
      <div className="fm-vis fm-vis-about">
        <div className="fm-steps-mini">
          <div><span>01</span><b>Entender</b></div>
          <div><span>02</span><b>Prototipar</b></div>
          <div><span>03</span><b>Ciclos 2 sem</b></div>
          <div><span>04</span><b>Traspasar</b></div>
        </div>
        <blockquote>“Armamos la consultora que nos habría gustado contratar.”</blockquote>
      </div>
    )
  }

  return (
    <div className="fm-vis fm-vis-contact">
      <div className="fm-beacon">
        <span className="pulse-ring" />
        <strong>&lt; 24 horas hábiles</strong>
        <p>Conversación directa con quien diseña o programa tu solución.</p>
      </div>
    </div>
  )
}

export function FullscreenMenu({
  open,
  activeScene,
  onClose,
  onNavigate,
  onCopyEmail,
  settings,
  projects,
  santiagoTime,
  theme,
  onToggleTheme,
}) {
  const [hoverId, setHoverId] = useState(activeScene)

  useEffect(() => {
    if (open) {
      setHoverId(activeScene)
    }
  }, [open, activeScene])

  useEffect(() => {
    if (!open) return () => {}
    const onKey = (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault()
        const idx = SCENES.findIndex((s) => s.id === hoverId)
        const dir = event.key === "ArrowDown" ? 1 : -1
        const next = SCENES[(idx + dir + SCENES.length) % SCENES.length]
        setHoverId(next.id)
      } else if (event.key === "Enter" && document.activeElement?.tagName !== "A" && document.activeElement?.tagName !== "BUTTON") {
        onNavigate(hoverId)
        onClose()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, hoverId, onNavigate, onClose])

  const previewScene = SCENES.find((s) => s.id === hoverId) || SCENES[0]

  return (
    <div
      className={`fm-overlay${open ? " is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Menú principal interactivo"
      aria-hidden={!open}
    >
      <div className="fm-curtain" aria-hidden="true">
        <span /><span /><span /><span /><span />
      </div>

      <div className="fm-inner">
        <div className="fm-top">
          <button
            type="button"
            className="fm-logo-btn"
            onClick={() => {
              onNavigate("inicio")
              onClose()
            }}
            aria-label="Ir al inicio"
          >
            <BrandLogo />
          </button>

          <div className="fm-top-meta">
            <span className="dot-live" />
            <span>NAVEGACIÓN ESPACIAL · 06 CAPÍTULOS</span>
          </div>

          <div className="fm-top-actions">
            <button
              type="button"
              className="hud-icon-btn"
              onClick={onToggleTheme}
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
              className="fm-close-btn"
              onClick={onClose}
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              data-cursor="CERRAR"
            >
              <span>CERRAR</span>
              <kbd>ESC</kbd>
            </button>
          </div>
        </div>

        <div className="fm-grid">
          <nav className="fm-nav" aria-label="Capítulos del sitio">
            <ul className="fm-list">
              {SCENES.map((scene, idx) => {
                const isActive = activeScene === scene.id
                const isHovered = hoverId === scene.id
                return (
                  <li
                    key={scene.id}
                    className={`fm-item${isHovered ? " is-hovered" : ""}${isActive ? " is-active" : ""}`}
                    style={{ "--stagger": `${idx * 45}ms`, "--item-accent": scene.accent }}
                    onMouseEnter={() => setHoverId(scene.id)}
                  >
                    <button
                      type="button"
                      className="fm-link"
                      onFocus={() => setHoverId(scene.id)}
                      onClick={() => {
                        onNavigate(scene.id)
                        onClose()
                      }}
                      data-cursor="ABRIR"
                    >
                      <span className="fm-num">{scene.index}</span>
                      <span className="fm-title-wrap">
                        <span className="fm-title">{scene.menuTitle}</span>
                        {scene.badge ? <span className="fm-badge">{scene.badge}</span> : null}
                      </span>
                      <span className="fm-kicker">{scene.kicker}</span>
                      <span className="fm-arrow" aria-hidden="true">→</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          <aside className="fm-preview-col" aria-live="polite">
            <div
              key={previewScene.id}
              className="fm-preview-card"
              onMouseMove={(e) => handleTiltMove(e, 5)}
              onMouseLeave={handleTiltLeave}
            >
              <div className="fm-preview-top">
                <span className="mono">{previewScene.index} · PREVIEW</span>
                <span className="fm-preview-pill" style={{ "--pill-accent": previewScene.accent }}>
                  {previewScene.label}
                </span>
              </div>

              <h3>{previewScene.menuTitle}</h3>
              <p>{previewScene.summary}</p>

              <MenuPreviewVisual scene={previewScene} projects={projects} />

              <div className="fm-stats">
                {previewScene.stats.map((stat) => (
                  <span key={stat}>{stat}</span>
                ))}
              </div>

              <div className="fm-sublinks">
                {previewScene.sublinks.map((sub) =>
                  sub.href ? (
                    <a
                      key={sub.label}
                      href={sub.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="fm-sub-pill"
                      data-cursor="CAMPUS"
                    >
                      {sub.label}
                    </a>
                  ) : (
                    <button
                      key={sub.label}
                      type="button"
                      className="fm-sub-pill"
                      onClick={() => {
                        onNavigate(sub.scene, { sub: sub.sub, tema: sub.tema })
                        onClose()
                      }}
                    >
                      {sub.label}
                    </button>
                  )
                )}
              </div>
            </div>
          </aside>
        </div>

        <div className="fm-foot">
          <div className="fm-foot-left">
            <button
              type="button"
              className="fm-copy-btn"
              onClick={onCopyEmail}
              data-cursor="COPIAR"
            >
              <span className="mono">EMAIL</span>
              <strong>{settings.email}</strong>
            </button>
            <a
              href={waLink(settings.whatsapp, "Hola, quiero conversar sobre un proyecto con BrainTech.")}
              target="_blank"
              rel="noopener noreferrer"
              className="fm-foot-link"
              data-cursor="WHATSAPP"
            >
              <span className="mono">WHATSAPP</span>
              <strong>{settings.phoneDisplay} ↗</strong>
            </a>
            <a
              href="https://campus.braintech.lat"
              target="_blank"
              rel="noopener noreferrer"
              className="fm-foot-link"
              data-cursor="CAMPUS"
            >
              <span className="mono">CAMPUS</span>
              <strong>campus.braintech.lat ↗</strong>
            </a>
          </div>
          <div className="fm-foot-right">
            <span>{settings.city} · {santiagoTime}</span>
            <span className="fm-kbd-hint">↑↓ SELECCIONAR · ENTER ABRIR · ESC CERRAR</span>
          </div>
        </div>
      </div>
    </div>
  )
}
