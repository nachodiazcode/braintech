import React, { useState } from "react"
import { sendContact } from "../lib/contact"

const TOPICS = ["Sumar un equipo", "Un sitio web", "Diseño UX/UI", "Desarrollo de software", "Agilidad", "Talento TI", "Cursos"]

const PRESET = {
  equipo: "Sumar un equipo",
  sitio: "Un sitio web",
}

export function ContactForm({ source = "contacto", tema = "" }) {
  const preset = PRESET[tema] || ""
  const [status, setStatus] = useState({ type: "", text: "" })
  const [pending, setPending] = useState(false)

  async function onSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus({ type: "", text: "" })
    if (!form.checkValidity()) {
      setStatus({ type: "err", text: "Revisa que hayas completado tu nombre, un correo válido y el mensaje." })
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
        topic: data.getAll("topic"),
        source,
        botField: data.get("bot-field"),
      })
      setStatus({ type: "ok", text: json.message })
      form.reset()
    } catch (error) {
      setStatus({ type: "err", text: error.message })
    } finally {
      setPending(false)
    }
  }

  return (
    <form className="card form" id="contact-form" key={preset || "general"} method="post" action="/api/contacto" noValidate onSubmit={onSubmit} data-reveal style={{ "--d": ".1s" }}>
      <p hidden><label>No completar: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <fieldset>
        <legend>¿En qué podemos ayudarte?</legend>
        <div className="topics">
          {TOPICS.map((topic) => (
            <label key={topic}><input type="checkbox" name="topic" value={topic} defaultChecked={topic === preset} /><span>{topic === "Desarrollo de software" ? "Desarrollo" : topic}</span></label>
          ))}
        </div>
      </fieldset>
      <div className="two">
        <div className="field"><input type="text" name="name" id="name" required autoComplete="name" placeholder=" " /><label htmlFor="name">Nombre y apellido</label></div>
        <div className="field"><input type="text" name="company" id="company" autoComplete="organization" placeholder=" " /><label htmlFor="company">Empresa (opcional)</label></div>
      </div>
      <div className="field"><input type="email" name="email" id="email" required autoComplete="email" placeholder=" " /><label htmlFor="email">Correo de trabajo</label></div>
      <div className="field"><textarea name="message" id="message" required rows="4" placeholder=" " /><label htmlFor="message">¿Qué necesitas resolver?</label></div>
      <button type="submit" className="btn btn-primary" disabled={pending}>{pending ? "Enviando…" : "Enviar mensaje"} <span className="arrow">→</span></button>
      <p className="form-note">Respondemos en menos de un día hábil. Tus datos se usan solo para contactarte.</p>
      <div className={`alert ok${status.type === "ok" ? " show" : ""}`} role="status">{status.type === "ok" ? status.text : ""}</div>
      <div className={`alert err${status.type === "err" ? " show" : ""}`} role="alert">{status.type === "err" ? status.text : ""}</div>
    </form>
  )
}
