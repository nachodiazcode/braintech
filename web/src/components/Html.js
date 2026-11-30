import React from "react"

export function Html({ html }) {
  return <div className="bt-partial" dangerouslySetInnerHTML={{ __html: html }} />
}
