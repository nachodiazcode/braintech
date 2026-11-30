import React, { useId } from "react"

export function BrandLogo({ compact = false }) {
  const uid = useId().replace(/:/g, "")
  const gradId = `bt-grad-${uid}`

  return (
    <span className="bt-brand">
      <svg className="bt-brand-mark" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff6b35" />
            <stop offset="48%" stopColor="#d81159" />
            <stop offset="100%" stopColor="#00b4d8" />
          </linearGradient>
        </defs>
        <g stroke={`url(#${gradId})`} strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.92">
          <path d="M16 22L28 14L42 20" />
          <path d="M16 22L22 36L28 14" />
          <path d="M22 36L37 32L42 20" />
          <path d="M37 32L48 26" />
          <path d="M37 32L46 46" />
          <path d="M22 36L18 49" />
          <path d="M37 32L31 50" />
          <path d="M11 33L16 22" />
        </g>
        <g fill={`url(#${gradId})`}>
          <circle cx="16" cy="22" r="4.3" />
          <circle cx="28" cy="14" r="3.8" />
          <circle cx="42" cy="20" r="4.6" />
          <circle cx="22" cy="36" r="5.2" />
          <circle cx="37" cy="32" r="4.2" />
          <circle cx="48" cy="26" r="3.3" />
          <circle cx="46" cy="46" r="3.4" />
          <circle cx="18" cy="49" r="3.4" />
          <circle cx="31" cy="50" r="3" />
          <circle cx="11" cy="33" r="3" />
        </g>
        <circle className="bt-brand-pulse" cx="22" cy="36" r="5.2" fill="none" stroke="#ff6b35" strokeWidth="1.5" />
      </svg>
      {!compact && (
        <span className="bt-brand-text">
          <strong>BRAINTECH</strong>
          <small>CONSULTING</small>
        </span>
      )}
    </span>
  )
}
