import React from "react"
import { graphql } from "gatsby"
import { BraintechExperience } from "../components/BraintechExperience"
import { Seo } from "../components/Seo"

export default function CursosPage({ data, location }) {
  return (
    <BraintechExperience
      settings={data.braintechSettings}
      projects={data.allBraintechProject.nodes}
      courses={data.allBraintechCourse.nodes}
      faqs={data.allBraintechFaq.nodes}
      initialScene="cursos"
      locationSearch={location.search}
    />
  )
}

export function Head() {
  return (
    <Seo
      title="Cursos y certificaciones TI y agilidad"
      description="Programas de Scrum, SAFe, Kanban, producto, DevOps, cloud e inteligencia artificial para equipos de tecnología."
    />
  )
}

export const query = graphql`
  query CursosExperiencePage {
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
