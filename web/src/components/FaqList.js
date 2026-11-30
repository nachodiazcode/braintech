import React from "react"

export function FaqList({ faqs }) {
  return (
    <div className="faq-list" data-reveal style={{ "--d": ".1s" }}>
      {faqs.map((faq, index) => (
        <details key={faq.question} open={index === 0}>
          <summary>{faq.question}<i aria-hidden="true" /></summary>
          <div className="faq-a">{faq.answer}</div>
        </details>
      ))}
    </div>
  )
}
