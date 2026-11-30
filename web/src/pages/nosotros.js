import React from "react"
import { graphql } from "gatsby"
import { BraintechExperience } from "../components/BraintechExperience"
import { Seo } from "../components/Seo"

export default function NosotrosPage({ data, location }) {
  return (
    <BraintechExperience
      settings={data.braintechSettings}
      projects={data.allBraintechProject.nodes}
      courses={data.allBraintechCourse.nodes}
      faqs={data.allBraintechFaq.nodes}
      initialScene="nosotros"
      locationSearch={location.search}
    />
  )
}

export function Head() {
  return (
    <Seo
      title="Nosotros | Una consultora nueva con oficio"
      description="BrainTech es una consultora joven de diseño y tecnología. El equipo ya trabajó en seguros, banca, retail y educación."
    />
  )
}

export const query = graphql`
  query NosotrosExperiencePage {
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
