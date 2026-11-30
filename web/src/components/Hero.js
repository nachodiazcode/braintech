import React from "react"
import { Html } from "./Html"
import partials from "../partials/bundle.json"

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export function Hero({ settings }) {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <canvas id="neural" aria-hidden="true" />
      <div className="wrap">
        <div className="hero-grid">
          <span className="eyebrow fade-up">{settings.heroEyebrow}</span>
          <h1 id="hero-title">
            <span className="line"><span>{settings.heroTitleA}</span></span>
            <span className="line"><span>{settings.heroTitleB} <em className="grad-text">{settings.heroAccent}</em></span></span>
          </h1>
          <p className="lead fade-up d1">{settings.heroLead}</p>
          <div className="hero-ctas fade-up d2">
            <a className="btn btn-primary" data-magnetic href="/contacto?tema=equipo">Sumar un equipo <span className="arrow">→</span></a>
            <a className="btn btn-ghost" data-magnetic href="/contacto?tema=sitio">Pedir un sitio <span className="arrow">→</span></a>
          </div>
          <div className="hero-proof fade-up d3">
            <span><Check />Equipo senior en cada proyecto</span>
            <span><Check />Una demo funcionando cada dos semanas</span>
            <span><Check />El código y los diseños son tuyos</span>
          </div>
        </div>
        {/* hero-still omitido en versión anterior sin fotos editoriales */}
        <Html html={partials["home-stage"]} />
      </div>
    </section>
  )
}
