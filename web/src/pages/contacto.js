import React from "react"
import { graphql } from "gatsby"
import { BraintechExperience } from "../components/BraintechExperience"
import { Seo } from "../components/Seo"

export default function ContactoPage({ data, location }) {
  return (
    <BraintechExperience
      settings={data.braintechSettings}
      projects={data.allBraintechProject.nodes}
      courses={data.allBraintechCourse.nodes}
      faqs={data.allBraintechFaq.nodes}
      initialScene="contacto"
      locationSearch={location.search}
    />
  )
}

export function Head() {
  return (
    <Seo
      title="Contacto | Conversemos sobre tu proyecto"
      description="Escríbenos para conversar sobre diseño UX/UI, desarrollo de software, agilidad o talento TI. Santiago de Chile."
    />
  )
}

export const query = graphql`
  query ContactoExperiencePage {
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
