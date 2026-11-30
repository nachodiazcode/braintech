import React from "react"
import { graphql } from "gatsby"
import { BraintechExperience } from "../components/BraintechExperience"
import { Seo } from "../components/Seo"

export default function HomePage({ data, location }) {
  return (
    <BraintechExperience
      settings={data.braintechSettings}
      projects={data.allBraintechProject.nodes}
      courses={data.allBraintechCourse.nodes}
      faqs={data.allBraintechFaq.nodes}
      initialScene="inicio"
      locationSearch={location.search}
    />
  )
}

export function Head() {
  return (
    <Seo
      title="BrainTech | Consultoría TI, Diseño de Producto, Software y Agilidad"
      description="Consultora de diseño de producto UX/UI, desarrollo de software SaaS, agilidad y talento TI en Santiago de Chile. Experiencia interactiva sin scroll."
    />
  )
}

export const query = graphql`
  query HomeExperiencePage {
    braintechSettings { ...BtSettings }
    allBraintechProject(sort: { position: ASC }) {
      nodes { ...BtProject }
    }
    allBraintechCourse(sort: { position: ASC }) {
      nodes { ...BtCourse }
    }
    allBraintechFaq(sort: { position: ASC }) {
      nodes { ...BtFaq }
    }
  }
`
