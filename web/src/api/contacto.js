function text(value, max) {
  return String(value || "").replace(/\s+/g, " ").trim().slice(0, max)
}

export default async function contacto(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ success: false, message: "Método no permitido." })
    return
  }

  const body = req.body || {}
  if (text(body.botField || body["bot-field"], 200)) {
    res.json({ success: true, message: "Recibido." })
    return
  }

  const name = text(body.name, 160)
  const email = text(body.email, 180)
  const message = String(body.message || "").trim().slice(0, 5000)
  const company = text(body.company, 180)
  const source = text(body.source, 40) || "contacto"
  const topics = Array.isArray(body.topic) ? body.topic.map((item) => text(item, 80)).filter(Boolean) : []

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 4) {
    res.status(400).json({
      success: false,
      message: "Revisa que hayas completado tu nombre, un correo válido y el mensaje.",
    })
    return
  }

  const wordpress = (process.env.WORDPRESS_URL || "").replace(/\/$/, "")
  if (wordpress) {
    try {
      const response = await fetch(`${wordpress}/wp-json/braintech/v1/contacto`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message, company, topic: topics, source }),
      })
      const json = await response.json()
      res.status(response.ok ? 200 : 502).json(json)
      return
    } catch (error) {
      res.status(502).json({
        success: false,
        message: "No pudimos conectar con WordPress. Escríbenos a contacto@braintech.lat o por WhatsApp.",
      })
      return
    }
  }

  res.json({
    success: true,
    message: "Recibimos tu mensaje. Te escribiremos dentro del próximo día hábil.",
  })
}
