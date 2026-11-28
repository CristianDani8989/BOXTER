import { useState } from 'react'

function SectionImage({ src, alt, label }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className="section-image relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border border-gold/25 bg-surface sm:h-96">
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full items-center justify-center font-display text-3xl tracking-[0.3em] text-muted/60"
        >
          {label}
        </div>
      </div>
    )
  }

  return (
    <div className="section-image relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border border-gold/25 bg-surface sm:h-96">
      {/* Fondo difuminado con la misma imagen */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-md"
      />

      {/* Imagen principal más ancha de los lados sin cortarse */}
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className="relative z-10 h-full w-11/12 max-w-3xl rounded-lg object-contain drop-shadow-lg sm:w-4/5"
      />
    </div>
  )
}

export default SectionImage