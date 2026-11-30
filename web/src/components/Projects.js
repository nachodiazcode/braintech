import React from "react"

function Article({ project }) {
  const style = {}
  if (project.delay) style["--d"] = project.delay
  const visualStyle = {}
  if (project.visualStyle) {
    project.visualStyle.split(";").forEach((rule) => {
      const [key, value] = rule.split(":")
      if (key && value) visualStyle[key.trim()] = value.trim()
    })
  }
  return (
    <article className={`card proj${project.layout === "big" ? " big" : ""}`} data-reveal data-spot style={style}>
      <div className="proj-visual" aria-hidden="true" style={visualStyle} dangerouslySetInnerHTML={{ __html: project.visualHtml || "" }} />
      <div className="proj-body">
        <div className="proj-meta"><b>{project.client}</b><span>{project.category}</span></div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        {project.chips && project.chips.length > 0 && (
          <ul className="chips">{project.chips.map((chip) => <li key={chip}>{chip}</li>)}</ul>
        )}
      </div>
    </article>
  )
}

export function Projects({ projects, variant }) {
  const list = variant === "home" ? projects.filter((project) => project.home) : projects
  return (
    <section className="section" id={variant === "home" ? "proyectos" : undefined} style={variant === "home" ? { background: "var(--bg-2)" } : undefined}>
      <div className="wrap">
        {variant === "home" && (
          <div className="head-row" data-reveal>
            <div className="section-head">
              <span className="eyebrow">Trabajo reciente</span>
              <h2 id="proyectos-title">Proyectos que <em>hablan por nosotros.</em></h2>
            </div>
            <a className="link-arrow" href="/proyectos">Ver todos los proyectos <span>→</span></a>
          </div>
        )}
        <div className="work">
          {list.map((project) => <Article key={project.slug} project={project} />)}
          {variant === "page" && (
            <article className="card proj big" data-reveal data-spot style={{ "--d": ".1s", justifyContent: "center" }}>
              <div className="proj-body" style={{ justifyContent: "center" }}>
                <span className="eyebrow">Tu proyecto</span>
                <h3 style={{ fontSize: "clamp(1.6rem,2.6vw,2.2rem)", marginTop: 16 }}>¿Tienes un sistema que nadie quiere usar o una idea que no despega?</h3>
                <p style={{ marginTop: 6 }}>Ese suele ser el mejor punto de partida. Conversemos 30 minutos y te decimos con honestidad si podemos ayudar.</p>
                <div style={{ marginTop: 26 }}><a className="btn btn-primary" data-magnetic href="/contacto">Agendar conversación <span className="arrow">→</span></a></div>
              </div>
            </article>
          )}
        </div>
        {variant === "page" && (
          <p className="work-note">Algunos detalles se omiten por acuerdos de confidencialidad. Las imágenes son representaciones de cada solución, no capturas de los sistemas de nuestros clientes.</p>
        )}
      </div>
    </section>
  )
}
