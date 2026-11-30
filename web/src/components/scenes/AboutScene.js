import React, { useEffect, useState } from "react"
import { handleMagneticLeave, handleMagneticMove, handleSpotlightMove } from "../../lib/motion"

const PROMISES = [
  {
    n: "01",
    title: "Hablas con quien hace el trabajo",
    desc: "Sin intermediarios entre tu equipo y el nuestro. Quien diseña o programa participa en las reuniones y responde tus preguntas.",
  },
  {
    n: "02",
    title: "Avances que se pueden probar",
    desc: "Cada dos semanas mostramos algo funcionando: un prototipo navegable, una pantalla en producción o una integración operativa. No informes de avance.",
  },
  {
    n: "03",
    title: "Alcance y costo por escrito",
    desc: "Antes de empezar acordamos qué se entrega, cuándo y cuánto cuesta. Si algo cambia, lo conversamos antes de que aparezca en una factura.",
  },
  {
    n: "04",
    title: "Lo que construimos es tuyo",
    desc: "Código, archivos de diseño y documentación quedan en tus repositorios. Nuestro objetivo es que tu equipo siga sin depender de nosotros.",
  },
]

const METHOD_STEPS = [
  {
    n: "01",
    tag: "SEMANAS 1 Y 2",
    title: "Entender",
    desc: "Entrevistas con tu equipo y usuarios, revisión de lo que ya existe y una propuesta concreta de alcance. Si concluimos que no somos la mejor opción para tu problema, te lo decimos en esta etapa.",
    deliverable: "Diagnóstico + Alcance cerrado",
  },
  {
    n: "02",
    tag: "DISEÑO TEMPRANO",
    title: "Prototipar y validar",
    desc: "Prototipos navegables que se prueban con personas reales antes de programar. Es la etapa más barata para cambiar de opinión, y la aprovechamos al máximo.",
    deliverable: "Prototipo Figma + Pruebas reales",
  },
  {
    n: "03",
    tag: "ITERACIÓN CONTINUA",
    title: "Ciclos de dos semanas",
    desc: "Cada ciclo termina con una demo funcionando. Ves crecer el producto, ajustas prioridades con evidencia y sabes en todo momento qué está listo y qué falta.",
    deliverable: "Software en staging cada 14 días",
  },
  {
    n: "04",
    tag: "INDEPENDENCIA",
    title: "Lanzar, medir y traspasar",
    desc: "Salimos a producción, medimos el uso real y ajustamos. Dejamos documentación técnica clara y capacitamos a tu equipo para que el producto avance sin fricción.",
    deliverable: "Repositorios + Handover documentado",
  },
]

const FACTS = [
  { val: "2", unit: "semanas", label: "entre cada demo funcionando" },
  { val: "1", unit: "equipo", label: "del boceto a producción" },
  { val: "<24", unit: "h", label: "respuesta de una persona real" },
  { val: "100", unit: "%", label: "código y diseños en tus manos" },
]

export function AboutScene({ onNavigate, initialSub }) {
  const [tab, setTab] = useState("compromisos")
  const [stepIdx, setStepIdx] = useState(0)
  const [mobileFocus, setMobileFocus] = useState("ethos")

  useEffect(() => {
    if (initialSub === "metodo") {
      setTab("metodo")
      setMobileFocus("panel")
    } else if (initialSub === "compromisos") {
      setTab("compromisos")
      setMobileFocus("panel")
    }
  }, [initialSub])

  const activeStep = METHOD_STEPS[stepIdx]

  return (
    <section className="scene scene-about" aria-labelledby="about-title">
      <div className="scene-header-row">
        <div>
          <span className="scene-eyebrow">05 · NOSOTROS &amp; MÉTODO</span>
          <h2 id="about-title" className="scene-title">
            Somos nuevos. <em className="serif-italic">Preferimos decirlo primero.</em>
          </h2>
        </div>

        <div className="segmented-tabs" role="tablist" aria-label="Vista sobre BrainTech">
          <button
            type="button"
            role="tab"
            aria-selected={mobileFocus === "ethos"}
            className={`mobile-ethos-tab${mobileFocus === "ethos" ? " is-on" : ""}`}
            onClick={() => setMobileFocus("ethos")}
          >
            Manifiesto
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "compromisos" && mobileFocus === "panel"}
            className={tab === "compromisos" && mobileFocus === "panel" ? "is-on" : tab === "compromisos" ? "is-desktop-on" : ""}
            onClick={() => {
              setTab("compromisos")
              setMobileFocus("panel")
            }}
          >
            4 Compromisos
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "metodo" && mobileFocus === "panel"}
            className={tab === "metodo" && mobileFocus === "panel" ? "is-on" : tab === "metodo" ? "is-desktop-on" : ""}
            onClick={() => {
              setTab("metodo")
              setMobileFocus("panel")
            }}
          >
            Método (01→04)
          </button>
        </div>
      </div>

      <div className="about-split">
        <div className={`about-left${mobileFocus === "ethos" ? " is-mobile-show" : ""}`}>
          <p className="about-lead">
            BrainTech nació de una incomodidad compartida: ver proyectos digitales que se aprobaban con una presentación impecable y terminaban entregándose tarde, más caros y difíciles de usar.
          </p>
          <p className="about-sub">
            No tenemos décadas de historia como marca. Lo que sí tenemos es oficio: <strong>diseñadores, desarrolladores y facilitadores que ya han trabajado en seguros, banca, retail y educación</strong>, y que responden directamente por lo que entregan.
          </p>
          <blockquote className="about-quote">
            “Armamos la consultora que nos habría gustado contratar.”
          </blockquote>

          <div className="facts-grid-2026">
            {FACTS.map((fact) => (
              <div key={fact.label} className="fact-box">
                <strong>
                  {fact.val} <em>{fact.unit}</em>
                </strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={`about-right${mobileFocus === "panel" ? " is-mobile-show" : ""}`}>
          {tab === "compromisos" ? (
            <div className="promises-grid-2026" key="promises">
              {PROMISES.map((p, idx) => (
                <article
                  key={p.n}
                  className="promise-card-2026"
                  style={{ "--st": `${idx * 55}ms` }}
                  onMouseMove={handleSpotlightMove}
                >
                  <span className="mono p-num">{p.n}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="method-panel" key="method">
              <div className="method-stepper" role="tablist" aria-label="Etapas del método">
                <div
                  className="method-progress-line"
                  style={{ "--prog": `${((stepIdx + 1) / METHOD_STEPS.length) * 100}%` }}
                  aria-hidden="true"
                />
                {METHOD_STEPS.map((st, idx) => (
                  <button
                    key={st.n}
                    type="button"
                    role="tab"
                    aria-selected={stepIdx === idx}
                    className={`method-node${stepIdx === idx ? " is-on" : ""}${idx <= stepIdx ? " is-passed" : ""}`}
                    onClick={() => setStepIdx(idx)}
                    data-cursor={`PASO ${st.n}`}
                  >
                    <span className="mono m-idx">{st.n}</span>
                    <strong>{st.title}</strong>
                  </button>
                ))}
              </div>

              <article key={activeStep.n} className="method-card" onMouseMove={handleSpotlightMove}>
                <div className="method-card-top">
                  <span className="mono">{activeStep.n} · {activeStep.tag}</span>
                  <span className="method-deliverable">{activeStep.deliverable}</span>
                </div>
                <h3>{activeStep.title}</h3>
                <p>{activeStep.desc}</p>
                <div className="method-card-foot">
                  <button
                    type="button"
                    className="btn-2026 btn-solid btn-sm"
                    onClick={() => onNavigate("contacto", { tema: "equipo" })}
                    onMouseMove={handleMagneticMove}
                    onMouseLeave={handleMagneticLeave}
                  >
                    <span>Empezar por el paso 01</span>
                    <span className="btn-arrow">→</span>
                  </button>
                  <div className="method-nav-btns">
                    <button
                      type="button"
                      className="pager-btn"
                      onClick={() => setStepIdx((i) => (i - 1 + METHOD_STEPS.length) % METHOD_STEPS.length)}
                      aria-label="Paso anterior"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      className="pager-btn"
                      onClick={() => setStepIdx((i) => (i + 1) % METHOD_STEPS.length)}
                      aria-label="Siguiente paso"
                    >
                      →
                    </button>
                  </div>
                </div>
              </article>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
