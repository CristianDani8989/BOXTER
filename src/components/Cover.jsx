import { useState } from 'react'
import logoImg from '../assets/logo/LOGO.png'

// Una hoja dibujada solo con líneas (contorno + nervaduras)
function Leaf({ x, y, angle, scale }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <path d="M0 0 C16 -12 16 -38 0 -58 C-16 -38 -16 -12 0 0 Z" />
      <path d="M0 -4 L0 -50" />
      <path d="M0 -17 L8 -25 M0 -17 L-8 -25 M0 -29 L8 -37 M0 -29 L-8 -37" />
    </g>
  )
}

// Posición de cada hoja a lo largo de la rama
const leaves = [
  { x: 40, y: 176, angle: -30, scale: 1 },
  { x: 40, y: 176, angle: 75, scale: 0.9 },
  { x: 62, y: 130, angle: -20, scale: 1 },
  { x: 62, y: 130, angle: 85, scale: 0.95 },
  { x: 92, y: 88, angle: -8, scale: 0.9 },
  { x: 92, y: 88, angle: 90, scale: 0.85 },
  { x: 129, y: 48, angle: 5, scale: 0.75 },
  { x: 129, y: 48, angle: 100, scale: 0.7 },
  { x: 150, y: 30, angle: 50, scale: 0.7 },
]

// Rama con hojas. "className" controla tamaño y posición
function LeafBranch({ className = '' }) {
  return (
    <svg
      viewBox="0 0 200 260"
      aria-hidden="true"
      className={`pointer-events-none absolute text-gold ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 250 Q40 120 150 30" />
      {leaves.map((leaf, i) => (
        <Leaf key={i} {...leaf} />
      ))}
    </svg>
  )
}

// Líneas diagonales doradas en dos esquinas
function CornerLines() {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full text-gold"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
    >
      {/* Arriba a la derecha */}
      <line x1="60" y1="0" x2="100" y2="25" vectorEffect="non-scaling-stroke" />
      <line x1="69" y1="0" x2="100" y2="19" vectorEffect="non-scaling-stroke" />
      {/* Abajo a la izquierda */}
      <line x1="0" y1="75" x2="40" y2="100" vectorEffect="non-scaling-stroke" />
      <line x1="0" y1="81" x2="31" y2="100" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

function Cover() {
  const [logoFailed, setLogoFailed] = useState(false)

  return (
    <section aria-label="Portada" className="cover-wrap px-4 py-6">
      <div
        className="cover relative mx-auto flex min-h-[calc(100svh-3rem)] w-full max-w-4xl flex-col items-center justify-center overflow-hidden rounded-2xl border border-gold/40 px-6 py-16 text-center"
        style={{
          background: 'radial-gradient(ellipse at center, #1d1d1d 0%, #0a0a0a 75%)',
        }}
      >
        {/* ---- Decoración ---- */}
        <CornerLines />
        <LeafBranch className="-left-3 top-6 w-36 sm:w-56" />
        <LeafBranch className="-right-3 bottom-6 w-36 rotate-180 sm:w-56" />
        <LeafBranch className="-right-4 top-[42%] hidden w-24 -scale-x-100 opacity-80 sm:block sm:w-28" />
        <LeafBranch className="-left-4 top-[50%] hidden w-24 opacity-80 sm:block sm:w-28" />

        {/* ---- Contenido ---- */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Logo: usa src/assets/logo/LOGO.png. Si falla, muestra una "B" */}
          {logoFailed ? (
            <div
              aria-hidden="true"
              className="cover-logo flex h-28 w-28 items-center justify-center rounded-full border-2 border-gold bg-paper font-display text-6xl text-ink"
            >
              B
            </div>
          ) : (
            <img
              src={logoImg}
              alt="Logo de Comidas Rápidas El Boxter"
              onError={() => setLogoFailed(true)}
              className="cover-logo h-32 w-32 rounded-full border-2 border-gold bg-white object-cover p-0.5"
            />
          )}

          <p
            aria-hidden="true"
            className="cover-title mt-8 font-display text-8xl leading-none tracking-[0.18em] text-gold sm:text-[10rem]"
          >
            MENÚ
          </p>

          {/* Línea con rombo */}
          <div
            aria-hidden="true"
            className="my-6 flex w-full max-w-xs items-center gap-3"
          >
            <span className="h-px flex-1 bg-gold/70" />
            <span className="h-2 w-2 rotate-45 bg-gold" />
            <span className="h-px flex-1 bg-gold/70" />
          </div>

          <h1 className="font-display leading-none">
            <span className="sr-only">Menú de </span>
            <span className="block text-base tracking-[0.35em] text-muted sm:text-xl sm:tracking-[0.45em]">
              COMIDAS RÁPIDAS
            </span>
            <span className="mt-1 block text-5xl tracking-wide text-paper sm:text-7xl">
              EL <span className="text-gold">BOXTER</span>
            </span>
          </h1>
        </div>
      </div>
    </section>
  )
}

export default Cover