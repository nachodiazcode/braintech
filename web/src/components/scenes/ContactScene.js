import React, { useEffect, useState } from "react"
import { sendContact, waLink } from "../../lib/contact"
import { handleMagneticLeave, handleMagneticMove, handleSpotlightMove } from "../../lib/motion"

const TOPICS = [
  "Sumar un equipo",
  "Un sitio web",
  "Diseño UX/UI",
  "Desarrollo de software",
  "Agilidad",
  "Talento TI",
  "Cursos",
]

const TEMA_PRESETS = {
  equipo: "Sumar un equipo",
  sitio: "Un sitio web",
}

const TEMA_NOTES = {
  equipo: "Estás consultando para sumar un equipo senior dentro de tu organización.",
  sitio: "Estás consultando para construir un sitio o producto con alcance y plazo por escrito.",
}

export function ContactScene({ settings, faqs, initialTema, initialSub, onCopyEmail }) {
  const mappedPreset = TEMA_PRESETS[initialTema] || (TOPICS.includes(initialTema) ? initialTema : "")
  const [leftTab, setLeftTab] = useState("channels")
  const [faqGroup, setFaqGroup] = useState("contacto")
  const [openFaqIdx, setOpenFaqIdx] = useState(0)
  const [mobilePanel, setMobilePanel] = useState("form")

  const [selectedTopics, setSelectedTopics] = useState(mappedPreset ? [mappedPreset] : [])
  const [status, setStatus] = useState({ type: "", text: "" })
  const [pending, setPending] = useState(false)

  useEffect(() => {
    if (initialSub === "faq") setLeftTab("faq")
    else if (initialSub === "form") {
      setLeftTab("channels")
      setMobilePanel("form")
    }
  }, [initialSub])

  useEffect(() => {
    if (mappedPreset) {
      setSelectedTopics((prev) => (prev.includes(mappedPreset) ? prev : [mappedPreset]))
      setMobilePanel("form")
    }
  }, [mappedPreset])

  const filteredFaqs = (faqs || []).filter((f) => f.grupo === faqGroup)

  const toggleTopic = (topic) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic]
    )
  }

  async function onSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus({ type: "", text: "" })
    if (!form.checkValidity()) {
      setStatus({ type: "err", text: "Completa tu nombre, un correo válido y tu mensaje." })
      const invalid = form.querySelector(":invalid")
      if (invalid) invalid.focus()
      return
    }
    const data = new FormData(form)
    setPending(true)
    try {
      const json = await sendContact({
        name: data.get("name"),
        email: data.get("email"),
        company: data.get("company"),
        message: data.get("message"),
        topic: selectedTopics,
        source: "contacto",
        botField: data.get("bot-field"),
      })
      setStatus({ type: "ok", text: json.message })
      form.reset()
      setSelectedTopics([])
    } catch (error) {
      setStatus({ type: "err", text: error.message })
    } finally {
      setPending(false)
    }
  }

  const note = TEMA_NOTES[initialTema] || ""

  return (
    <section className="scene scene-contact" aria-labelledby="contact-title">
      <div className="scene-header-row">
        <div>
          <span className="scene-eyebrow">06 · CONVERSEMOS</span>
          <h2 id="contact-title" className="scene-title">
            Cuéntanos qué tienes <em className="serif-italic">entre manos.</em>
          </h2>
        </div>

        <div className="contact-header-controls">
          <div className="segmented-tabs mobile-only-tabs" role="tablist" aria-label="Panel móvil">
            <button
              type="button"
              role="tab"
              aria-selected={mobilePanel === "form"}
              className={mobilePanel === "form" ? "is-on" : ""}
              onClick={() => setMobilePanel("form")}
            >
              Formulario
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobilePanel === "info"}
              className={mobilePanel === "info" ? "is-on" : ""}
              onClick={() => setMobilePanel("info")}
            >
              Canales &amp; FAQ
            </button>
          </div>

          <div className="segmented-tabs desktop-faq-tabs" role="tablist" aria-label="Información o preguntas">
            <button
              type="button"
              role="tab"
              aria-selected={leftTab === "channels"}
              className={leftTab === "channels" ? "is-on" : ""}
              onClick={() => {
                setLeftTab("channels")
                setMobilePanel("info")
              }}
            >
              Canales directos
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={leftTab === "faq"}
              className={leftTab === "faq" ? "is-on" : ""}
              onClick={() => {
                setLeftTab("faq")
                setMobilePanel("info")
              }}
            >
              FAQ ({(faqs || []).length})
            </button>
          </div>
        </div>
      </div>

      <div className="contact-split">
        <div className={`contact-left${mobilePanel === "info" ? " is-mobile-show" : ""}`}>
          <div className="mobile-sub-faq-switch">
            <button
              type="button"
              className={leftTab === "channels" ? "is-on" : ""}
              onClick={() => setLeftTab("channels")}
            >
              Canales directos
            </button>
            <button
              type="button"
              className={leftTab === "faq" ? "is-on" : ""}
              onClick={() => setLeftTab("faq")}
            >
              FAQ ({(faqs || []).length})
            </button>
          </div>
          {leftTab === "channels" ? (
            <div className="channels-panel" key="channels">
              <p className="contact-lead">
                {note || "No necesitas un brief formal. Con unas líneas sobre el problema y el plazo nos basta para preparar una conversación de 30 minutos realmente útil."}
              </p>

              <div className="channel-cards">
                <button
                  type="button"
                  className="channel-item"
                  onClick={onCopyEmail}
                  data-cursor="COPIAR"
                >
                  <span className="mono ch-tag">CORREO DIRECTO · CLICK PARA COPIAR</span>
                  <strong>{settings.email}</strong>
                  <span className="ch-action">Copiar ⎘</span>
                </button>

                <a
                  href={waLink(settings.whatsapp, "Hola, quiero conversar sobre un proyecto con BrainTech.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-item"
                  data-cursor="WHATSAPP"
                >
                  <span className="mono ch-tag">WHATSAPP DIRECTO</span>
                  <strong>{settings.phoneDisplay}</strong>
                  <span className="ch-action">Abrir chat ↗</span>
                </a>

                <div className="channel-item is-static">
                  <span className="mono ch-tag">UBICACIÓN &amp; MODALIDAD</span>
                  <strong>{settings.city} · Remoto y presencial</strong>
                  <span className="ch-action">GMT-3</span>
                </div>
              </div>

              <div className="sla-strip">
                <span className="dot-live" />
                <span>Respondemos en menos de un día hábil. Siempre con una persona real.</span>
              </div>
            </div>
          ) : (
            <div className="faq-panel" key="faq">
              <div className="faq-group-pills">
                <button
                  type="button"
                  className={faqGroup === "contacto" ? "is-on" : ""}
                  onClick={() => {
                    setFaqGroup("contacto")
                    setOpenFaqIdx(0)
                  }}
                >
                  Consultoría &amp; Proyectos
                </button>
                <button
                  type="button"
                  className={faqGroup === "cursos" ? "is-on" : ""}
                  onClick={() => {
                    setFaqGroup("cursos")
                    setOpenFaqIdx(0)
                  }}
                >
                  Cursos &amp; SENCE
                </button>
              </div>

              <div className="faq-accordion">
                {filteredFaqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx
                  return (
                    <div key={faq.question} className={`faq-item${isOpen ? " is-open" : ""}`}>
                      <button
                        type="button"
                        className="faq-q"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      >
                        <span>{faq.question}</span>
                        <i>{isOpen ? "−" : "+"}</i>
                      </button>
                      {isOpen ? <p className="faq-ans">{faq.answer}</p> : null}
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        <form
          className={`contact-form-2026${mobilePanel === "form" ? " is-mobile-show" : ""}`}
          method="post"
          action="/api/contacto"
          noValidate
          onSubmit={onSubmit}
          onMouseMove={handleSpotlightMove}
        >
          <p hidden>
            <label>No completar: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
          </p>

          <div className="cf-topics">
            <span className="mono cf-label">¿EN QUÉ PODEMOS AYUDARTE?</span>
            <div className="cf-topic-pills">
              {TOPICS.map((topic) => {
                const checked = selectedTopics.includes(topic)
                return (
                  <button
                    key={topic}
                    type="button"
                    aria-pressed={checked}
                    className={`cf-pill${checked ? " is-on" : ""}`}
                    onClick={() => toggleTopic(topic)}
                  >
                    <span>{checked ? "✓" : "+"}</span>
                    <span>{topic === "Desarrollo de software" ? "Desarrollo" : topic}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="cf-two">
            <div className="cf-field">
              <label htmlFor="cf-name">Nombre y apellido</label>
              <input id="cf-name" type="text" name="name" required autoComplete="name" placeholder="Ej. Camila Rojas" />
            </div>
            <div className="cf-field">
              <label htmlFor="cf-company">Empresa (opcional)</label>
              <input id="cf-company" type="text" name="company" autoComplete="organization" placeholder="Ej. Banco / SaaS" />
            </div>
          </div>

          <div className="cf-field">
            <label htmlFor="cf-email">Correo de trabajo</label>
            <input id="cf-email" type="email" name="email" required autoComplete="email" placeholder="nombre@empresa.cl" />
          </div>

          <div className="cf-field">
            <label htmlFor="cf-msg">¿Qué necesitas resolver?</label>
            <textarea
              id="cf-msg"
              name="message"
              required
              rows="3"
              placeholder="Cuéntanos brevemente el contexto, objetivos o plazo ideal…"
            />
          </div>

          <div className="cf-submit-row">
            <button
              type="submit"
              className="btn-2026 btn-solid"
              disabled={pending}
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              data-cursor="ENVIAR"
            >
              <span>{pending ? "Enviando…" : "Enviar mensaje"}</span>
              <span className="btn-arrow">→</span>
            </button>
            <span className="cf-note">Sin spam · Respuesta en &lt;24h</span>
          </div>

          {status.text ? (
            <div
              className={`cf-alert ${status.type === "ok" ? "is-ok" : "is-err"}`}
              role={status.type === "ok" ? "status" : "alert"}
            >
              {status.text}
            </div>
          ) : null}
        </form>
      </div>
    </section>
  )
}
