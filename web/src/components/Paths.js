import React from "react"

export function Paths() {
  return (
    <section className="section paths" aria-labelledby="paths-title">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Cómo contratar</span>
          <h2 id="paths-title">Dos puertas. <em>El mismo equipo.</em></h2>
        </div>
        <div className="paths-grid">
          <article data-reveal>
            <span className="num">01</span>
            <p className="paths-kicker">Consultora</p>
            <h3>Un equipo en tu organización</h3>
            <p>Diseño, desarrollo o agilidad dentro de tu empresa. Tus herramientas y tus ritmos. Una persona o un equipo dedicado. Quien entra a la reunión es quien hace el trabajo.</p>
            <a className="btn btn-primary" href="/contacto?tema=equipo">Sumar un equipo <span className="arrow">→</span></a>
          </article>
          <article data-reveal>
            <span className="num">02</span>
            <p className="paths-kicker">Sitios web</p>
            <h3>Un sitio, de punta a punta</h3>
            <p>Alcance, plazo y costo por escrito. Una demo funcionando cada dos semanas. El código y los diseños quedan en tu organización.</p>
            <a className="btn btn-ghost" href="/contacto?tema=sitio">Pedir un sitio <span className="arrow">→</span></a>
          </article>
        </div>
      </div>
    </section>
  )
}
