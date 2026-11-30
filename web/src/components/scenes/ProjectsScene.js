import React, { useEffect, useState } from "react"
import { handleMagneticLeave, handleMagneticMove, handleSpotlightMove } from "../../lib/motion"

export function ProjectsScene({ projects, onNavigate, initialSub }) {
  const list = projects || []
  const [selectedSlug, setSelectedSlug] = useState(list[0]?.slug || "")

  useEffect(() => {
    if (initialSub && list.some((p) => p.slug === initialSub)) {
      setSelectedSlug(initialSub)
    }
  }, [initialSub, list])

  const activeIdx = Math.max(0, list.findIndex((p) => p.slug === selectedSlug))
  const current = list[activeIdx] || list[0]

  const stepCase = (dir) => {
    if (!list.length) return
    const next = list[(activeIdx + dir + list.length) % list.length]
    setSelectedSlug(next.slug)
  }

  if (!current) return null

  return (
    <section className="scene scene-projects" aria-labelledby="proj-title">
      <div className="scene-header-row">
        <div>
          <span className="scene-eyebrow">03 · CASOS DE ÉXITO</span>
          <h2 id="proj-title" className="scene-title">
            Proyectos que <em className="serif-italic">hablan por nosotros.</em>
          </h2>
        </div>

        <div className="case-pager">
          <button
            type="button"
            className="pager-btn"
            onClick={() => stepCase(-1)}
            aria-label="Proyecto anterior"
            data-cursor="ANT"
          >
            ←
          </button>
          <span className="mono pager-count">
            {String(activeIdx + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            className="pager-btn"
            onClick={() => stepCase(1)}
            aria-label="Siguiente proyecto"
            data-cursor="SIG"
          >
            →
          </button>
        </div>
      </div>

      <div className="projects-deck">
        <div className="projects-rail" role="tablist" aria-label="Seleccionar caso de éxito">
          {list.map((project, idx) => {
            const isOn = project.slug === current.slug
            return (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={isOn}
                className={`proj-rail-item${isOn ? " is-on" : ""}`}
                onClick={() => setSelectedSlug(project.slug)}
                data-cursor="VER CASO"
              >
                <span className="mono proj-rail-idx">{String(idx + 1).padStart(2, "0")}</span>
                <div className="proj-rail-meta">
                  <strong>{project.client}</strong>
                  <small>{project.category}</small>
                </div>
                <span className="proj-rail-arrow" aria-hidden="true">→</span>
              </button>
            )
          })}
        </div>

        <article
          key={current.slug}
          className="proj-spotlight"
          onMouseMove={handleSpotlightMove}
        >
          <div className="proj-spot-visual">
            <div className="proj-spot-chrome">
              <span className="dots"><i /><i /><i /></span>
              <span className="mono">{current.client.toLowerCase()} · {current.category.toLowerCase()}</span>
            </div>
            <div
              className="proj-svg-host in"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: current.visualHtml || "" }}
            />
          </div>

          <div className="proj-spot-body">
            <div className="proj-spot-meta">
              <span className="mono proj-client-badge">{current.client}</span>
              <span className="mono proj-cat-badge">{current.category}</span>
            </div>

            <h3>{current.title}</h3>
            <p>{current.summary}</p>

            {current.chips && current.chips.length > 0 ? (
              <ul className="chips-2026">
                {current.chips.map((chip) => (
                  <li key={chip}>{chip}</li>
                ))}
              </ul>
            ) : null}

            <div className="proj-spot-foot">
              <span className="proj-nda-note">Representación funcional · Detalles sensibles bajo NDA.</span>
              <button
                type="button"
                className="btn-2026 btn-solid btn-sm"
                onClick={() => onNavigate("contacto", { tema: "equipo" })}
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                data-cursor="COTIZAR"
              >
                <span>Conversemos de tu caso</span>
                <span className="btn-arrow">→</span>
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
