const fs = require("fs")
const path = require("path")

// Gatsby inyecta .env.* en el bundle y en las functions, no en este proceso.
const envName = process.env.NODE_ENV || "development"
require("dotenv").config({ path: path.join(__dirname, `.env.${envName}`) })

const SEED_PATH = path.join(__dirname, "..", "content", "seed.json")

const CONTENT_QUERY = `
  query BraintechContent {
    braintechContent {
      settings {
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
      projects {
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
      }
      courses {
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
      faqs {
        question
        answer
        grupo
        position
      }
    }
  }
`

function readSeed() {
  return JSON.parse(fs.readFileSync(SEED_PATH, "utf8"))
}

function usable(content) {
  return content && Array.isArray(content.projects) && content.projects.length > 0 && content.settings
}

async function fetchJson(url, options) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(5000) })
  if (!response.ok) throw new Error(`${response.status} ${url}`)
  return response.json()
}

async function loadContent() {
  const seed = readSeed()
  const base = (process.env.WORDPRESS_URL || "").replace(/\/$/, "")
  if (!base) {
    console.log("[braintech] Sin WORDPRESS_URL. Se usa content/seed.json")
    return seed
  }

  try {
    const json = await fetchJson(`${base}/graphql`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ query: CONTENT_QUERY }),
    })
    const content = json.data && json.data.braintechContent
    if (usable(content)) {
      console.log("[braintech] Contenido desde WordPress GraphQL")
      return content
    }
    if (json.errors) {
      console.warn("[braintech] GraphQL respondió con errores. Se prueba REST.")
    }
  } catch (error) {
    console.warn(`[braintech] GraphQL no disponible (${error.message}). Se prueba REST.`)
  }

  try {
    const content = await fetchJson(`${base}/wp-json/braintech/v1/content`)
    if (usable(content)) {
      console.log("[braintech] Contenido desde WordPress REST")
      return content
    }
  } catch (error) {
    console.warn(`[braintech] REST no disponible (${error.message}).`)
  }

  console.warn("[braintech] WordPress no tenía contenido. Se usa content/seed.json")
  return seed
}

function visualFor(slug) {
  const file = path.join(__dirname, "src", "visuals", `${slug}.html`)
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : ""
}

exports.sourceNodes = async ({ actions, createNodeId, createContentDigest }) => {
  const { createNode } = actions
  const content = await loadContent()

  createNode({
    ...content.settings,
    id: createNodeId("braintech-settings"),
    parent: null,
    children: [],
    internal: {
      type: "BraintechSettings",
      contentDigest: createContentDigest(content.settings),
    },
  })

  content.projects.forEach((project) => {
    const node = {
      ...project,
      chips: project.chips || [],
      home: Boolean(project.home),
      position: Number(project.position) || 0,
      visualHtml: visualFor(project.slug),
    }
    createNode({
      ...node,
      id: createNodeId(`project-${project.slug}`),
      parent: null,
      children: [],
      internal: {
        type: "BraintechProject",
        contentDigest: createContentDigest(node),
      },
    })
  })

  content.courses.forEach((course) => {
    const node = {
      ...course,
      bullets: course.bullets || [],
      modules: course.modules || [],
      courseId: Number(course.courseId) || 0,
      position: Number(course.position) || 0,
    }
    createNode({
      ...node,
      id: createNodeId(`course-${node.courseId}-${course.title}`),
      parent: null,
      children: [],
      internal: {
        type: "BraintechCourse",
        contentDigest: createContentDigest(node),
      },
    })
  })

  content.faqs.forEach((faq, index) => {
    createNode({
      ...faq,
      position: Number(faq.position) || 0,
      id: createNodeId(`faq-${faq.grupo}-${index}`),
      parent: null,
      children: [],
      internal: {
        type: "BraintechFaq",
        contentDigest: createContentDigest(faq),
      },
    })
  })
}

exports.createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type BraintechSettings implements Node {
      email: String
      phoneDisplay: String
      whatsapp: String
      whatsappCursos: String
      city: String
      heroEyebrow: String
      heroTitleA: String
      heroTitleB: String
      heroAccent: String
      heroLead: String
      gatsbyUrl: String
    }
    type BraintechProject implements Node {
      slug: String
      title: String
      client: String
      category: String
      summary: String
      chips: [String]
      layout: String
      delay: String
      home: Boolean
      position: Int
      visualStyle: String
      visualHtml: String
    }
    type BraintechCourse implements Node {
      courseId: Int
      title: String
      category: String
      categoryKey: String
      label: String
      duration: String
      hours: String
      badge: String
      summary: String
      description: String
      bullets: [String]
      modules: [String]
      target: String
      prerequisites: String
      whatsappText: String
      keywords: String
      accent: String
      position: Int
    }
    type BraintechFaq implements Node {
      question: String
      answer: String
      grupo: String
      position: Int
    }
  `)
}
