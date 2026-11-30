export function digits(value) {
  return String(value || "").replace(/\D/g, "")
}

export function waLink(number, text) {
  const base = `https://wa.me/${digits(number)}`
  if (!text) return base
  return `${base}?text=${encodeURIComponent(text)}`
}

export async function sendContact(payload) {
  const response = await fetch("/api/contacto", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  })
  let json = {}
  try {
    json = await response.json()
  } catch (error) {
    json = {}
  }
  if (!response.ok || !json.success) {
    throw new Error(json.message || "No pudimos enviar el mensaje. Intenta otra vez en unos minutos.")
  }
  return json
}
