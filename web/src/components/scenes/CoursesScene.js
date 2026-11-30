import React, { useEffect, useMemo, useState } from "react"
import { handleMagneticLeave, handleMagneticMove, handleSpotlightMove } from "../../lib/motion"
import { waLink } from "../../lib/contact"

const FILTERS = [
  ["all", "Todos"],
  ["agilidad", "Agilidad"],
  ["producto", "Producto"],
  ["software", "Ingeniería"],
  ["devops", "DevOps & Cloud"],
  ["ia", "IA"],
]

export function CoursesScene({ courses, settings, onNavigate, initialSub }) {
  const list = courses || []
  const [filter, setFilter] = useState("all")
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(0)
  const [perPage, setPerPage] = useState(3)
  const [openCourseId, setOpenCourseId] = useState(null)
  const [modalTab, setModalTab] = useState("modules")
  const [inCompanyOpen, setInCompanyOpen] = useState(false)

  useEffect(() => {
    if (initialSub && FILTERS.some(([key]) => key === initialSub)) {
      setFilter(initialSub)
      setPage(0)
    }
  }, [initialSub])

  useEffect(() => {
    const updateCount = () => {
      const w = window.innerWidth
      if (w <= 680) setPerPage(1)
      else if (w <= 1080) setPerPage(2)
      else setPerPage(3)
    }
    updateCount()
    window.addEventListener("resize", updateCount)
    return () => window.removeEventListener("resize", updateCount)
  }, [])

  const matching = useMemo(() => {
    const term = search.trim().toLowerCase()
    return list.filter((course) => {
      if (filter !== "all" && course.categoryKey !== filter) return false
      if (!term) return true
      const haystack = [course.title, course.summary, course.category, course.label, course.keywords]
        .join(" ")
        .toLowerCase()
      return haystack.includes(term)
    })
  }, [list, filter, search])

  const totalPages = Math.max(1, Math.ceil(matching.length / perPage))
  const safePage = Math.min(page, totalPages - 1)
  const visibleCourses = matching.slice(safePage * perPage, safePage * perPage + perPage)
  const activeCourse = list.find((c) => c.courseId === openCourseId)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpenCourseId(null)
        setInCompanyOpen(false)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <section className="scene scene-courses" aria-labelledby="courses-title">
      <div className="scene-header-row">
        <div>
          <span className="scene-eyebrow">04 · ACADEMIA BRAINTECH</span>
          <h2 id="courses-title" className="scene-title">
            Formación práctica <em className="serif-italic">para equipos que construyen.</em>
          </h2>
        </div>

        <div className="courses-top-actions">
          <button
            type="button"
            className="btn-2026 btn-glass btn-sm"
            onClick={() => setInCompanyOpen(true)}
            data-cursor="SENCE"
          >
            <span>In-Company &amp; SENCE</span>
          </button>
          <a
            href="https://campus.braintech.lat"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-2026 btn-solid btn-sm"
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            data-cursor="CAMPUS"
          >
            <span>Campus Virtual ↗</span>
          </a>
        </div>
      </div>

      <div className="courses-toolbar">
        <div className="course-filters" role="toolbar" aria-label="Filtrar cursos">
          {FILTERS.map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              className={filter === key ? "is-on" : ""}
              onClick={() => {
                setFilter(key)
                setPage(0)
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="courses-search-pager">
          <input
            type="search"
            className="course-search"
            placeholder="Buscar curso (ej. SAFe, IA, K8s)…"
            aria-label="Buscar un curso"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(0)
            }}
          />

          <div className="case-pager">
            <button
              type="button"
              className="pager-btn"
              disabled={safePage === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              aria-label="Página anterior de cursos"
            >
              ←
            </button>
            <span className="mono pager-count">
              {matching.length === 0
                ? "00 / 00"
                : `${String(safePage + 1).padStart(2, "0")} / ${String(totalPages).padStart(2, "0")}`}
            </span>
            <button
              type="button"
              className="pager-btn"
              disabled={safePage >= totalPages - 1}
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              aria-label="Siguiente página de cursos"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {matching.length === 0 ? (
        <div className="courses-empty">
          <p>No encontramos cursos con ese criterio.</p>
          <button
            type="button"
            className="btn-2026 btn-glass btn-sm"
            onClick={() => {
              setFilter("all")
              setSearch("")
              setPage(0)
            }}
          >
            Restablecer filtros
          </button>
        </div>
      ) : (
        <div className="courses-deck-grid" key={`${filter}-${safePage}-${perPage}`}>
          {visibleCourses.map((item, idx) => (
            <article
              key={item.courseId}
              className={`course-card-2026 accent-${item.accent || "orange"}`}
              style={{ "--st": `${idx * 65}ms` }}
              onMouseMove={handleSpotlightMove}
            >
              <div className="cc-top">
                <span className="mono cc-label">{item.label || item.category}</span>
                <span className="mono cc-hours">{item.hours}</span>
              </div>

              <h3>{item.title}</h3>
              <p className="cc-summary">{item.summary}</p>

              <ul className="cc-bullets">
                {(item.bullets || []).slice(0, 3).map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              <div className="cc-foot">
                <button
                  type="button"
                  className="cc-link-btn"
                  onClick={() => {
                    setOpenCourseId(item.courseId)
                    setModalTab("modules")
                  }}
                  data-cursor="TEMARIO"
                >
                  <span>Ver temario</span>
                  <span>→</span>
                </button>
                <a
                  href={waLink(settings.whatsappCursos, item.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cc-quote-btn"
                  data-cursor="COTIZAR"
                >
                  Cotizar ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {activeCourse ? (
        <div className="modal-backdrop" role="presentation" onClick={() => setOpenCourseId(null)}>
          <div
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-x"
              aria-label="Cerrar temario"
              onClick={() => setOpenCourseId(null)}
            >
              ✕
            </button>

            <div className="modal-badges mono">
              <span>{activeCourse.category}</span>
              <span>{activeCourse.badge}</span>
              <span>{activeCourse.duration}</span>
            </div>

            <h3 id="course-modal-title">{activeCourse.title}</h3>
            <p className="modal-desc">{activeCourse.description}</p>

            <div className="segmented-tabs modal-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={modalTab === "modules"}
                className={modalTab === "modules" ? "is-on" : ""}
                onClick={() => setModalTab("modules")}
              >
                Módulos ({(activeCourse.modules || []).length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={modalTab === "details"}
                className={modalTab === "details" ? "is-on" : ""}
                onClick={() => setModalTab("details")}
              >
                Dirigido a &amp; Requisitos
              </button>
            </div>

            {modalTab === "modules" ? (
              <ol className="modal-modules">
                {(activeCourse.modules || []).map((mod) => (
                  <li key={mod}>{mod}</li>
                ))}
              </ol>
            ) : (
              <div className="modal-details-grid">
                <div>
                  <span className="mono">PARA QUIÉN</span>
                  <p>{activeCourse.target}</p>
                </div>
                <div>
                  <span className="mono">REQUISITOS</span>
                  <p>{activeCourse.prerequisites}</p>
                </div>
              </div>
            )}

            <div className="modal-actions">
              <a
                href={waLink(settings.whatsappCursos, activeCourse.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-2026 btn-solid btn-sm"
              >
                <span>Cotizar por WhatsApp ↗</span>
              </a>
              <button
                type="button"
                className="btn-2026 btn-glass btn-sm"
                onClick={() => {
                  setOpenCourseId(null)
                  onNavigate("contacto", { tema: "Cursos" })
                }}
              >
                <span>Solicitar propuesta formal →</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {inCompanyOpen ? (
        <div className="modal-backdrop" role="presentation" onClick={() => setInCompanyOpen(false)}>
          <div
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="incompany-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-x"
              aria-label="Cerrar modal In-Company"
              onClick={() => setInCompanyOpen(false)}
            >
              ✕
            </button>
            <span className="scene-eyebrow">IN-COMPANY · SENCE CHILE</span>
            <h3 id="incompany-title">¿Necesitas capacitar a tu equipo?</h3>
            <p className="modal-desc">
              Armamos el programa sobre los problemas reales de tu empresa: diagnóstico de madurez, talleres prácticos con tu propio stack y franquicia tributaria SENCE.
            </p>
            <div className="incompany-grid">
              <div><span className="mono">ANTES</span><strong>Diagnóstico de madurez técnica y ágil</strong></div>
              <div><span className="mono">DURANTE</span><strong>Ejercicios hands-on con tus repositorios</strong></div>
              <div><span className="mono">CHILE</span><strong>Convenios OTIC/OTEC con código SENCE</strong></div>
              <div><span className="mono">DESPUÉS</span><strong>Grabaciones HD, plantillas y seguimiento</strong></div>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-2026 btn-solid btn-sm"
                onClick={() => {
                  setInCompanyOpen(false)
                  onNavigate("contacto", { tema: "Cursos" })
                }}
              >
                <span>Pedir propuesta In-Company →</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
