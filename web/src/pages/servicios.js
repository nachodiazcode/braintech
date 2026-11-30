import React from "react"
import { graphql } from "gatsby"
import { BraintechExperience } from "../components/BraintechExperience"
import { Seo } from "../components/Seo"

export default function ServiciosPage({ data, location }) {
  return (
    <BraintechExperience
      settings={data.braintechSettings}
      projects={data.allBraintechProject.nodes}
      courses={data.allBraintechCourse.nodes}
      faqs={data.allBraintechFaq.nodes}
      initialScene="servicios"
      locationSearch={location.search}
    />
  )
}

export function Head() {
  return (
    <Seo
      title="Servicios | Diseño UX/UI, desarrollo de software y agilidad"
      description="Diseño de producto y UX/UI, desarrollo de software web y SaaS, agilidad y talento TI en Santiago de Chile."
    />
  )
}

export const query = graphql`
  query ServiciosExperiencePage {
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
