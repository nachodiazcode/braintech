import React, { useState } from "react"
import { handleMagneticLeave, handleMagneticMove, handleTiltLeave, handleTiltMove } from "../../lib/motion"

const CONSOLE_MODES = {
  producto: {
    file: "panel-producto.fig",
    kpis: [
      { label: "Solicitudes", value: "1.284", delta: "+12%" },
      { label: "Tiempo resp.", value: "3,2 h", delta: "−41%" },
      { label: "NPS", value: "64", delta: "+9" },
    ],
    rows: [
      { title: "Integración WhatsApp → CRM", status: "En producción", tone: "ok", w: "78%" },
      { title: "Design System · v2.4", status: "Entregado", tone: "in", w: "62%" },
    ],
    sprint: "Sprint 04 · Demo viernes",
    progress: "86%",
    path: "M0 82 C35 76 55 58 85 62 S135 38 165 44 S215 20 245 25 S285 10 320 7",
    area: "M0 82 C35 76 55 58 85 62 S135 38 165 44 S215 20 245 25 S285 10 320 7 V110 H0 Z",
  },
  agilidad: {
    file: "flujo-safe-art.board",
    kpis: [
      { label: "Lead time", value: "4,1 d", delta: "−38%" },
      { label: "Predictibilidad", value: "94%", delta: "+22%" },
      { label: "Ciclos", value: "2 sem", delta: "Fijo" },
    ],
    rows: [
      { title: "PI Planning · 4 células alineadas", status: "Sincronizado", tone: "ok", w: "84%" },
      { title: "Tablero Kanban + métricas CFD", status: "Activo", tone: "in", w: "68%" },
    ],
    sprint: "PI 03 · Valor continuo",
    progress: "94%",
    path: "M0 88 C45 78 70 68 100 58 S150 48 185 36 S235 28 265 18 S295 14 320 9",
    area: "M0 88 C45 78 70 68 100 58 S150 48 185 36 S235 28 265 18 S295 14 320 9 V110 H0 Z",
  },
  ia: {
    file: "agentes-pipeline.ts",
    kpis: [
      { label: "Pruebas E2E", value: "42 / 42", delta: "0 fallas" },
      { label: "Deploy CI/CD", value: "1,8 min", delta: "Auto" },
      { label: "Cobertura", value: "96%", delta: "+18%" },
    ],
    rows: [
      { title: "Agentes LLM & tool calling", status: "Verificado", tone: "ok", w: "88%" },
      { title: "Cluster Kubernetes · FinOps", status: "Estable", tone: "in", w: "74%" },
    ],
    sprint: "Release v4.2 · Production",
    progress: "92%",
    path: "M0 90 C30 85 65 72 95 60 S145 30 185 33 S230 14 265 16 S295 8 320 5",
    area: "M0 90 C30 85 65 72 95 60 S145 30 185 33 S230 14 265 16 S295 8 320 5 V110 H0 Z",
  },
}

const CLIENTS = [
  "BancoEstado",
  "Zurich",
  "Urbanuz",
  "USACH Medicina",
  "Estudio Seguro",
  "4Axis",
]

export function HeroScene({ settings, onNavigate, onOpenMenu }) {
  const [mode, setMode] = useState("producto")
  const [mobileStageOpen, setMobileStageOpen] = useState(false)
  const active = CONSOLE_MODES[mode]

  return (
    <section className="scene scene-hero" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div className="hero-copy">
          <div className="eyebrow-pill reveal-item" style={{ "--st": "40ms" }}>
            <span className="dot-live" />
            <span>{settings.heroEyebrow}</span>
          </div>

          <h1 id="hero-title" className="hero-headline">
            <span className="mask-line">
              <span style={{ "--st": "90ms" }}>{settings.heroTitleA}</span>
            </span>
            <span className="mask-line">
              <span style={{ "--st": "180ms" }}>
                {settings.heroTitleB}{" "}
                <em className="hero-serif-accent">{settings.heroAccent}</em>
              </span>
            </span>
          </h1>

          <p className="hero-lead reveal-item" style={{ "--st": "260ms" }}>
            {settings.heroLead}
          </p>

          <div className="hero-actions reveal-item" style={{ "--st": "330ms" }}>
            <button
              type="button"
              className="btn-2026 btn-solid"
              onClick={() => onNavigate("contacto", { tema: "equipo" })}
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              data-cursor="CONVERSAR"
            >
              <span>Sumar un equipo</span>
              <span className="btn-arrow">→</span>
            </button>

            <button
              type="button"
              className="btn-2026 btn-glass"
              onClick={() => onNavigate("servicios")}
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              data-cursor="EXPLORAR"
            >
              <span>Explorar servicios</span>
            </button>

            <button
              type="button"
              className="btn-text-trigger"
              onClick={onOpenMenu}
              data-cursor="MENÚ"
            >
              <span>Índice completo</span>
              <kbd>M</kbd>
            </button>
          </div>

          <div className="hero-proof-grid reveal-item" style={{ "--st": "400ms" }}>
            <div>
              <span className="proof-mark">✓</span>
              <span>Equipo senior directo</span>
            </div>
            <div>
              <span className="proof-mark">✓</span>
              <span>Demo cada dos semanas</span>
            </div>
            <div>
              <span className="proof-mark">✓</span>
              <span>100% código tuyo</span>
            </div>
          </div>

          <button
            type="button"
            className="mobile-stage-toggle"
            onClick={() => setMobileStageOpen((v) => !v)}
          >
            <span>{mobileStageOpen ? "Ocultar panel interactivo" : "Ver panel de operaciones en vivo"}</span>
            <span>{mobileStageOpen ? "−" : "+"}</span>
          </button>
        </div>

        <div className={`hero-stage-col reveal-item${mobileStageOpen ? " is-mobile-open" : ""}`} style={{ "--st": "220ms" }}>
          <div
            className="spatial-console"
            onMouseMove={(e) => handleTiltMove(e, 7)}
            onMouseLeave={handleTiltLeave}
            data-cursor-badge="PANEL 3D"
          >
            <div className="console-glow" aria-hidden="true" />
            <div className="console-frame">
              <div className="console-bar">
                <div className="console-dots" aria-hidden="true">
                  <i /><i /><i />
                </div>
                <span className="console-filename">{active.file}</span>
                <div className="console-tabs" role="tablist" aria-label="Vista del estudio">
                  {[
                    ["producto", "Producto"],
                    ["agilidad", "Agilidad"],
                    ["ia", "IA & Ops"],
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={mode === key}
                      className={mode === key ? "is-on" : ""}
                      onClick={() => setMode(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="console-body" key={mode}>
                <div className="console-kpis">
                  {active.kpis.map((kpi) => (
                    <div key={kpi.label} className="c-kpi">
                      <small>{kpi.label}</small>
                      <div className="c-kpi-val">
                        <strong>{kpi.value}</strong>
                        <span>{kpi.delta}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="console-chart">
                  <svg viewBox="0 0 320 110" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="hc-line" x1="0" x2="1">
                        <stop offset="0%" stopColor="#ff6b35" />
                        <stop offset="50%" stopColor="#d81159" />
                        <stop offset="100%" stopColor="#00b4d8" />
                      </linearGradient>
                      <linearGradient id="hc-fill" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#d81159" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#d81159" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <g stroke="var(--line)" strokeWidth="1">
                      <line x1="0" y1="28" x2="320" y2="28" />
                      <line x1="0" y1="58" x2="320" y2="58" />
                      <line x1="0" y1="88" x2="320" y2="88" />
                    </g>
                    <path className="c-area" d={active.area} fill="url(#hc-fill)" />
                    <path className="c-path" d={active.path} fill="none" stroke="url(#hc-line)" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                  <div className="c-selection-box" aria-hidden="true">
                    <span>LIVE TELEMETRY · 60FPS</span>
                  </div>
                </div>

                <div className="console-rows">
                  {active.rows.map((row) => (
                    <div key={row.title} className="c-row">
                      <span className="c-row-dot" />
                      <span className="c-row-title">{row.title}</span>
                      <div className="c-row-bar">
                        <i style={{ width: row.w }} />
                      </div>
                      <em className={`c-pill ${row.tone}`}>{row.status}</em>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="float-badge fb-sprint" aria-hidden="true">
              <div className="fb-head">
                <span className="fb-check">✓</span>
                <div>
                  <small>{active.sprint}</small>
                  <strong>Demo lista para revisar</strong>
                </div>
              </div>
              <div className="fb-meter">
                <i style={{ width: active.progress }} />
              </div>
            </div>

            <div className="float-badge fb-tokens" aria-hidden="true">
              <span className="tok"><i style={{ background: "#ff6b35" }} />UX/UI</span>
              <span className="tok"><i style={{ background: "#d81159" }} />React & APIs</span>
              <span className="tok"><i style={{ background: "#00b4d8" }} />SAFe / Cloud</span>
            </div>

            <div className="collab-cursor cc-design" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M3 2l7.5 19 2.6-7.9L21 10.5z" fill="#d81159" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
              <span>Diseño</span>
            </div>
            <div className="collab-cursor cc-dev" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M3 2l7.5 19 2.6-7.9L21 10.5z" fill="#00b4d8" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
              <span>Ingeniería</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-clients-strip reveal-item" style={{ "--st": "460ms" }}>
        <span className="mono clients-label">EXPERIENCIA EN</span>
        <div className="clients-pills">
          {CLIENTS.map((client) => (
            <button
              key={client}
              type="button"
              className="client-chip"
              onClick={() => onNavigate("proyectos")}
              data-cursor="CASOS"
            >
              {client}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
