import { useState } from 'react'

function Header() {
  const [logoFailed, setLogoFailed] = useState(false)

  return (
    <header className="site-header relative bg-ink px-5 pb-8 pt-10 text-center">
      {/* Franja dorada superior */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1.5 bg-gold"
      />

      {logoFailed ? (
        <div
          aria-hidden="true"
          className="header-logo mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full border-2 border-gold bg-paper font-display text-5xl text-ink"
        >
        </div>
      ) : (
        <img
          src="/images/logo.png"
          alt="Logo de Fast Food El Boxte"
          onError={() => setLogoFailed(true)}
          className="header-logo mx-auto mb-4 h-24 w-24 rounded-full border-2 border-gold bg-paper object-contain p-1"
        />
      )}

      <h1 className="font-display leading-none">
        <span className="block text-xl tracking-[0.5em] text-muted sm:text-2xl">
          FAST FOOD
        </span>
        <span className="hero-title block text-7xl tracking-wide text-paper sm:text-9xl">
          EL <span className="text-gold">BOXTER</span>
        </span>
      </h1>

      <div className="hero-menu mt-4 flex items-center justify-center gap-4">
        <span aria-hidden="true" className="h-px w-12 bg-gold" />
        <p className="text-sm font-bold uppercase tracking-[0.4em] text-paper">
          Menú
        </p>
        <span aria-hidden="true" className="h-px w-12 bg-gold" />
      </div>
    </header>
  )
}

export default Header