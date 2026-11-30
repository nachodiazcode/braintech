import React, { useEffect, useState } from "react"
import { handleMagneticLeave, handleMagneticMove, handleSpotlightMove } from "../../lib/motion"

const DISCIPLINES = [
  {
    num: "01",
    short: "Diseño UX/UI",
    title: "Diseño de producto y UX/UI",
    summary:
      "Investigación con usuarios reales, arquitectura de información, prototipos navegables y sistemas de diseño que tu equipo puede mantener. Diseñamos para quien usa la pantalla un martes a las 9 AM, no para el portafolio.",
    chips: ["Research y entrevistas", "Prototipos en Figma", "Design systems", "Usabilidad y accesibilidad"],
    accent: "#ff6b35",
    topic: "Diseño UX/UI",
  },
  {
    num: "02",
    short: "Software & APIs",
    title: "Desarrollo de software",
    summary:
      "Aplicaciones web, plataformas SaaS e integraciones con los sistemas que ya usas (CRM, ERP, WhatsApp, pasarelas). Código revisado, probado y desplegado de forma continua.",
    chips: ["Web y SaaS", "APIs e integraciones", "CI/CD automatizado", "Arquitectura cloud"],
    accent: "#d81159",
    topic: "Desarrollo de software",
  },
  {
    num: "03",
    short: "Agilidad & SAFe",
    title: "Agilidad y equipos",
    summary:
      "Ayudamos a áreas y equipos a ordenar su forma de trabajar con Scrum, Kanban o SAFe, según lo que realmente necesiten. Partimos con un diagnóstico y medimos flujo y predictibilidad.",
    chips: ["Diagnóstico de madurez", "Roadmaps & OKRs", "Agile Coaching", "SAFe / Kanban"],
    accent: "#00b4d8",
    topic: "Agilidad",
  },
  {
    num: "04",
    short: "Talento TI",
    title: "Talento TI senior",
    summary:
      "Buscamos perfiles técnicos evaluando lo que no aparece en el CV: criterio de arquitectura, cómo colaboran, comunican y resuelven problemas. Hunting, staff augmentation o células completas.",
    chips: ["Hunting técnico", "Staff augmentation", "Equipos dedicados", "Evaluación práctica"],
    accent: "#ff6b35",
    topic: "Talento TI",
  },
]

function DisciplineVisual({ idx }) {
  if (idx === 0) {
    return (
      <div className="svc-lab ds-lab">
        <div className="ds-card">
          <small className="mono">COMPONENTES & ESTADOS</small>
          <div className="ds-btn-row">
            <span className="b-prim">Confirmar</span>
            <span className="b-ghost">Cancelar</span>
            <span className="b-accent">Borrador</span>
          </div>
          <div className="ds-typo">
            <strong>Aa Outfit</strong>
            <em>Instrument Serif</em>
            <span className="mono">H1 56/60 · Body 17/27</span>
          </div>
        </div>
        <div className="ds-card">
          <small className="mono">TOKENS DE COLOR</small>
          <div className="swatch-row">
            <i style={{ background: "#ff6b35" }} />
            <i style={{ background: "#d81159" }} />
            <i style={{ background: "#8f2d56" }} />
            <i style={{ background: "#00b4d8" }} />
          </div>
          <div className="swatch-row">
            <i style={{ background: "var(--text)" }} />
            <i style={{ background: "var(--muted)" }} />
            <i style={{ background: "var(--surface-3)" }} />
            <i style={{ background: "var(--surface-2)" }} />
          </div>
        </div>
      </div>
    )
  }

  if (idx === 1) {
    return (
      <div className="svc-lab code-lab">
        <div className="code-lines mono">
          <div><span className="ck">const</span> pedido = <span className="ck">await</span> <span className="cf">crm</span>.<span className="cf">sync</span>(<span className="cs">&apos;whatsapp&apos;</span>)</div>
          <div><span className="cc">// 42 pruebas automatizadas · 0 fallas</span></div>
          <div><span className="ck">deploy</span>(<span className="cs">&apos;producción&apos;</span>)<span className="code-caret" /></div>
        </div>
        <div className="code-pipe mono">
          <span><i />build</span>
          <b />
          <span><i />test</span>
          <b />
          <span><i />deploy</span>
        </div>
      </div>
    )
  }

  if (idx === 2) {
    return (
      <div className="svc-lab board-lab">
        <div className="board-col">
          <small className="mono">POR HACER</small>
          <span style={{ "--c": "#ff6b35" }} />
          <span className="mover-card" style={{ "--c": "#d81159" }} />
          <span />
        </div>
        <div className="board-col">
          <small className="mono">EN CURSO</small>
          <span style={{ "--c": "#00b4d8" }} />
          <span />
        </div>
        <div className="board-col">
          <small className="mono">LISTO</small>
          <span style={{ "--c": "#28c840" }} />
          <span style={{ "--c": "#28c840" }} />
          <span style={{ "--c": "#28c840" }} />
        </div>
      </div>
    )
  }

  return (
    <div className="svc-lab talent-lab">
      <div className="avatar-stack">
        <i style={{ background: "#ff6b35" }}>CR</i>
        <i style={{ background: "#d81159" }}>VM</i>
        <i style={{ background: "#8f2d56" }}>JP</i>
        <i style={{ background: "#00b4d8" }}>AL</i>
        <i className="plus">+8</i>
      </div>
      <div className="match-bars">
        <div>
          <span>Técnica</span>
          <div className="m-track"><b style={{ "--w": "92%" }} /></div>
          <span className="mono">92</span>
        </div>
        <div>
          <span>Colaboración</span>
          <div className="m-track"><b style={{ "--w": "88%" }} /></div>
          <span className="mono">88</span>
        </div>
        <div>
          <span>Comunicación</span>
          <div className="m-track"><b style={{ "--w": "84%" }} /></div>
          <span className="mono">84</span>
        </div>
      </div>
    </div>
  )
}

function CompareMockup({ isWire }) {
  return (
    <div className={`compare-app${isWire ? " is-wire" : ""}`}>
      <div className="ca-top">
        <div>
          <h4>Pólizas por renovar</h4>
          <p>Actualizado hace 4 min</p>
        </div>
        <span className="ca-cta">Enviar recordatorios</span>
      </div>
      <div className="ca-kpis">
        <div className="ca-card"><small>Vencen esta semana</small><strong>38</strong> <span className="dn">↑ 6</span></div>
        <div className="ca-card"><small>Renovadas</small><strong>214</strong> <span>↑ 18%</span></div>
        <div className="ca-card"><small>Recaudado</small><strong>$41,2 M</strong> <span>↑ 9%</span></div>
      </div>
      <div className="ca-split">
        <div className="ca-chart">
          <svg viewBox="0 0 260 110" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id={`cg-${isWire ? "w" : "f"}`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#ff6b35" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#ff6b35" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line x1="0" y1="28" x2="260" y2="28" stroke="var(--line)" />
            <line x1="0" y1="60" x2="260" y2="60" stroke="var(--line)" />
            <line x1="0" y1="92" x2="260" y2="92" stroke="var(--line)" />
            <path d="M0 90 C25 84 40 68 65 72 S110 48 130 53 S175 28 200 34 S240 16 260 12 V110 H0 Z" fill={`url(#cg-${isWire ? "w" : "f"})`} />
            <path d="M0 90 C25 84 40 68 65 72 S110 48 130 53 S175 28 200 34 S240 16 260 12" fill="none" stroke="#ff6b35" strokeWidth="2.5" />
            <circle cx="200" cy="34" r="4" fill="#ff6b35" stroke="#fff" strokeWidth="2" />
          </svg>
        </div>
        <div className="ca-list">
          <div><span>M. González</span><span className="c-pill wa">Vence hoy</span></div>
          <div><span>Transportes Sur</span><span className="c-pill in">Contactado</span></div>
          <div><span>R. Fuentes</span><span className="c-pill ok">Renovada</span></div>
          <div><span>Clínica Norte</span><span className="c-pill ok">Renovada</span></div>
        </div>
      </div>
    </div>
  )
}

export function ServicesScene({ onNavigate, initialSub }) {
  const [tab, setTab] = useState("disciplines")
  const [activeIdx, setActiveIdx] = useState(0)
  const [sliderPos, setSliderPos] = useState(52)

  useEffect(() => {
    if (initialSub !== undefined && initialSub !== null && initialSub !== "") {
      const n = Number(initialSub)
      if (!Number.isNaN(n) && n >= 0 && n < DISCIPLINES.length) {
        setTab("disciplines")
        setActiveIdx(n)
      } else if (initialSub === "compare") {
        setTab("compare")
      } else if (initialSub === "models") {
        setTab("models")
      }
    }
  }, [initialSub])

  const current = DISCIPLINES[activeIdx]

  return (
    <section className="scene scene-services" aria-labelledby="svc-title">
      <div className="scene-header-row">
        <div>
          <span className="scene-eyebrow">02 · CAPACIDADES &amp; MODELOS</span>
          <h2 id="svc-title" className="scene-title">
            Del primer boceto a producción, <em className="serif-italic">con el mismo equipo.</em>
          </h2>
        </div>

        <div className="segmented-tabs" role="tablist" aria-label="Vistas de servicios">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "disciplines"}
            className={tab === "disciplines" ? "is-on" : ""}
            onClick={() => setTab("disciplines")}
          >
            Disciplinas (04)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "compare"}
            className={tab === "compare" ? "is-on" : ""}
            onClick={() => setTab("compare")}
          >
            Wireframe vs UI
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "models"}
            className={tab === "models" ? "is-on" : ""}
            onClick={() => setTab("models")}
          >
            Cómo contratar (02)
          </button>
        </div>
      </div>

      {tab === "disciplines" && (
        <div className="svc-split">
          <div className="svc-rail" role="tablist" aria-label="Disciplinas">
            {DISCIPLINES.map((item, idx) => (
              <button
                key={item.num}
                type="button"
                role="tab"
                aria-selected={activeIdx === idx}
                className={`svc-rail-btn${activeIdx === idx ? " is-on" : ""}`}
                style={{ "--item-accent": item.accent }}
                onClick={() => setActiveIdx(idx)}
                data-cursor="VER"
              >
                <span className="mono svc-rail-num">{item.num}</span>
                <div className="svc-rail-copy">
                  <strong>{item.short}</strong>
                  <small>{item.chips[0]} · {item.chips[1]}</small>
                </div>
                <span className="svc-rail-arr" aria-hidden="true">→</span>
              </button>
            ))}
          </div>

          <div
            key={current.num}
            className="svc-stage-card"
            onMouseMove={handleSpotlightMove}
            style={{ "--item-accent": current.accent }}
          >
            <div className="svc-stage-head">
              <div>
                <span className="mono svc-stage-num">DISCIPLINA {current.num}</span>
                <h3>{current.title}</h3>
              </div>
              <button
                type="button"
                className="btn-2026 btn-solid btn-sm"
                onClick={() => onNavigate("contacto", { tema: current.topic })}
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                data-cursor="COTIZAR"
              >
                <span>Cotizar</span>
                <span className="btn-arrow">→</span>
              </button>
            </div>

            <p className="svc-stage-desc">{current.summary}</p>

            <DisciplineVisual idx={activeIdx} />

            <ul className="chips-2026">
              {current.chips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {tab === "compare" && (
        <div className="compare-split">
          <div className="compare-copy">
            <span className="mono accent-label">POR QUÉ EMPEZAMOS POR EL DISEÑO</span>
            <h3>El diseño no es la última capa.</h3>
            <p>
              Lo usamos para decidir antes de programar: qué construir, qué dejar fuera y cómo se va a entender. Desliza el control para comparar un wireframe funcional con una interfaz refinada.
            </p>
            <ul className="compare-points-2026">
              <li>
                <span className="mono">01</span>
                <div>
                  <strong>Jerarquía antes que decoración</strong>
                  <span>Lo importante se ve primero. Lo secundario espera su turno.</span>
                </div>
              </li>
              <li>
                <span className="mono">02</span>
                <div>
                  <strong>Estados que dicen algo</strong>
                  <span>Un color o una etiqueta reemplazan tres clics de verificación.</span>
                </div>
              </li>
              <li>
                <span className="mono">03</span>
                <div>
                  <strong>Un sistema, no pantallas sueltas</strong>
                  <span>Componentes reutilizables que abaratan cada cambio futuro.</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="compare-slider-box" style={{ "--pos": `${sliderPos}%` }} data-cursor-badge="DESLIZAR ⇄">
            <div className="compare-layer">
              <CompareMockup isWire={false} />
            </div>
            <div className="compare-layer is-top" aria-hidden="true">
              <CompareMockup isWire />
            </div>
            <span className="cmp-badge left mono">WIREFRAME</span>
            <span className="cmp-badge right mono">DISEÑO FINAL</span>
            <div className="cmp-handle" aria-hidden="true">
              <i>⇄</i>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Comparar wireframe con diseño final"
            />
          </div>
        </div>
      )}

      {tab === "models" && (
        <div className="models-grid">
          <article className="model-card" onMouseMove={handleSpotlightMove}>
            <div className="model-top">
              <span className="mono model-num">01 · CONSULTORA</span>
              <span className="model-tag">Equipo integrado</span>
            </div>
            <h3>Un equipo en tu organización</h3>
            <p>
              Diseño, desarrollo o agilidad dentro de tu empresa. Tus herramientas y tus ritmos. Una persona senior o una célula dedicada. Quien entra a la reunión es quien hace el trabajo.
            </p>
            <ul className="model-list">
              <li>Integración directa a tus repositorios y Slack/Teams</li>
              <li>Seniority real desde la semana 1 sin intermediarios</li>
              <li>Ritmo ágil con demos cada dos semanas</li>
            </ul>
            <button
              type="button"
              className="btn-2026 btn-solid"
              onClick={() => onNavigate("contacto", { tema: "equipo" })}
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
            >
              <span>Sumar un equipo</span>
              <span className="btn-arrow">→</span>
            </button>
          </article>

          <article className="model-card" onMouseMove={handleSpotlightMove}>
            <div className="model-top">
              <span className="mono model-num">02 · SITIOS &amp; PRODUCTO</span>
              <span className="model-tag">Alcance cerrado</span>
            </div>
            <h3>Un sitio o producto, de punta a punta</h3>
            <p>
              Alcance, plazo y costo por escrito antes de empezar. Una demo funcionando cada dos semanas. El código fuente y los archivos de diseño quedan 100% en tu organización.
            </p>
            <ul className="model-list">
              <li>Etapa inicial acotada (2 a 4 semanas) sin ataduras</li>
              <li>Diseño UX/UI validado antes de escribir código</li>
              <li>Propiedad intelectual y repositorios transferidos</li>
            </ul>
            <button
              type="button"
              className="btn-2026 btn-glass"
              onClick={() => onNavigate("contacto", { tema: "sitio" })}
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
            >
              <span>Pedir un sitio o producto</span>
              <span className="btn-arrow">→</span>
            </button>
          </article>
        </div>
      )}
    </section>
  )
}
