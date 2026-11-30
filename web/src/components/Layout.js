import React, { useEffect } from "react"
import { initSite } from "../effects/site"
import { waLink } from "../lib/contact"

const WA_TEXT = "Hola, me gustaría conversar sobre un proyecto con BrainTech."

function currentPath(path) {
  const clean = (path || "/").replace(/\/$/, "")
  return clean || "/"
}

export function Layout({ settings, path, children }) {
  const here = currentPath(path)
  const email = settings.email
  const whatsapp = waLink(settings.whatsapp, WA_TEXT)

  useEffect(() => initSite(), [path])

  const item = (href, label, extra) => {
    const on = here === href
    return (
      <a href={href} aria-current={on ? "page" : undefined}>
        {label}
        {extra}
      </a>
    )
  }

  return (
    <>
      <a className="skip" href="#main">Saltar al contenido</a>
      <div className="progress" aria-hidden="true" />
      <header>
        <nav className="nav" aria-label="Navegación principal">
          <a aria-label="BrainTech, ir al inicio" className="nav-logo" href="/">
            <img className="logo-img" src="/logo-bt-transparente.png" alt="BrainTech" width="157" height="51" />
          </a>
          <ul className="nav-links">
            <li>{item("/servicios", "Servicios")}</li>
            <li>{item("/proyectos", "Proyectos")}</li>
            <li>{item("/nosotros", "Nosotros")}</li>
            <li>{item("/cursos", "Cursos", <span className="tag">Nuevo</span>)}</li>
          </ul>
          <div className="nav-actions">
            <button className="icon-btn theme-btn" type="button" data-theme-toggle aria-label="Cambiar a modo claro">
              <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
              <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
            </button>
            <a className="btn btn-primary" data-magnetic href="/contacto">Conversemos <span className="arrow">→</span></a>
            <button className="icon-btn menu-btn" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobile-menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 8h16M4 16h16" /></svg>
            </button>
          </div>
        </nav>
        <div className="mobile-menu" id="mobile-menu" aria-hidden="true">
          {item("/servicios", "Servicios")}
          {item("/proyectos", "Proyectos")}
          {item("/nosotros", "Nosotros")}
          {item("/cursos", "Cursos")}
          <a href="/contacto#faq">Preguntas</a>
          <a className="btn btn-primary" href="/contacto">Conversemos <span className="arrow">→</span></a>
        </div>
      </header>
      {children}
      <footer>
        <div className="wrap">
          <div className="foot">
            <div>
              <img className="logo-img" src="/logo-bt-transparente.png" alt="BrainTech" width="157" height="51" />
              <p>Consultora de diseño de producto, desarrollo de software y agilidad. {settings.city}.</p>
            </div>
            <div>
              <h4>Sitio</h4>
              <ul>
                <li><a href="/servicios">Servicios</a></li>
                <li><a href="/proyectos">Proyectos</a></li>
                <li><a href="/nosotros">Nosotros</a></li>
                <li><a href="/cursos">Cursos</a></li>
                <li><a href="/contacto#faq">Preguntas frecuentes</a></li>
              </ul>
            </div>
            <div>
              <h4>Contacto</h4>
              <ul>
                <li><a href={`mailto:${email}`}>{email}</a></li>
                <li><a href={waLink(settings.whatsapp)} target="_blank" rel="noopener">WhatsApp</a></li>
                <li><a href="/contacto">Formulario</a></li>
              </ul>
            </div>
          </div>
          <div className="foot-big" aria-hidden="true">BrainTech</div>
          <div className="foot-bottom">
            <span>© {new Date().getFullYear()} BrainTech Consulting</span>
            <span>Diseñado y desarrollado por nuestro equipo.</span>
          </div>
        </div>
      </footer>
      <a className="wa" href={whatsapp} target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" /></svg>
      </a>
    </>
  )
}
