import React from "react"

export function Seo({ title, description }) {
  const full = title.includes("BrainTech") ? title : `${title} · BrainTech`
  return (
    <>
      <title>{full}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="es_CL" />
    </>
  )
}
