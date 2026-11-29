import { useState } from 'react'
import logoImg from '../assets/logo/LOGO.png'

function Footer() {
  const [logoFailed, setLogoFailed] = useState(false)

  return (
    <footer className="border-t border-gold/25 bg-surface px-4 py-10 text-center">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-3">
        {logoFailed ? (
          <div
            aria-hidden="true"
            className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-paper font-display text-3xl text-ink"
          >
            B
          </div>
        ) : (
          <img
            src={logoImg}
            alt="Logo de Comidas Rápidas El Boxter"
            onError={() => setLogoFailed(true)}
            className="h-20 w-20 rounded-full border-2 border-gold bg-white object-cover p-0.5"
          />
        )}

        <p className="font-display text-2xl tracking-wide text-paper sm:text-3xl">
          COMIDAS RÁPIDAS <span className="text-gold">EL BOXTER</span>
        </p>

        <p className="text-sm text-muted">
          <strong className="font-semibold text-paper">Dirección:</strong> Bulevar de Costa Hermosa
        </p>
      </div>
    </footer>
  )
}

export default Footer