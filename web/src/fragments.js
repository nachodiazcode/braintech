import { graphql } from "gatsby"

export const fragments = graphql`
  fragment BtSettings on BraintechSettings {
    email
    phoneDisplay
    whatsapp
    whatsappCursos
    city
    heroEyebrow
    heroTitleA
    heroTitleB
    heroAccent
    heroLead
    gatsbyUrl
  }
  fragment BtProject on BraintechProject {
    slug
    title
    client
    category
    summary
    chips
    layout
    delay
    home
    position
    visualStyle
    visualHtml
  }
  fragment BtCourse on BraintechCourse {
    courseId
    title
    category
    categoryKey
    label
    duration
    hours
    badge
    summary
    description
    bullets
    modules
    target
    prerequisites
    whatsappText
    keywords
    accent
    position
  }
  fragment BtFaq on BraintechFaq {
    question
    answer
    grupo
    position
  }
`
