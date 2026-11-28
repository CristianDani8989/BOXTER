import { useState } from 'react'

// ============================================================
// DATOS DEL LOCAL: escribe entre las comillas.
// Lo que dejes vacío ('') NO aparece en el menú.
// ============================================================
const restaurant = {
  address: 'Bulevar de Costa Hermosa', // Dirección
  schedule: '', // Horario, como quieras que se lea
  phone: '', // Teléfono (si es fijo, incluye el indicativo)
  whatsapp: '', // Número de WhatsApp (se agrega el 57 de Colombia solo)
  instagram: '', // Solo el usuario, con o sin @
  facebook: '', // Nombre de la página, tal como aparece en su enlace
  tiktok: '', // Solo el usuario, con o sin @
}

// Deja solo los números: "300 000 0000" → "3000000000"
const onlyDigits = (value) => value.replace(/\D/g, '')

// Agrega el indicativo de Colombia (57) si el número no lo trae
function withCountryCode(value) {
  const digits = onlyDigits(value)
  return digits.startsWith('57') && digits.length > 10 ? digits : '57' + digits
}

// Quita el @ del inicio y los espacios: " @usuario " → "usuario"
const handle = (value) => value.trim().replace(/^@/, '')

// Cada dato solo se agrega si tiene contenido. filter(Boolean) quita los vacíos.
const contactItems = [
  restaurant.address && { label: 'Dirección', text: restaurant.address },
  restaurant.schedule && { label: 'Horario', text: restaurant.schedule },
  restaurant.phone && {
    label: 'Teléfono',
    text: restaurant.phone,
    href: `tel:+${withCountryCode(restaurant.phone)}`,
  },
  restaurant.whatsapp && {
    label: 'WhatsApp',
    text: restaurant.whatsapp,
    href: `https://wa.me/${withCountryCode(restaurant.whatsapp)}`,
  },
].filter(Boolean)

const socialItems = [
  restaurant.instagram && {
    label: 'Instagram',
    text: `@${handle(restaurant.instagram)}`,
    href: `https://instagram.com/${handle(restaurant.instagram)}`,
  },
  restaurant.facebook && {
    label: 'Facebook',
    text: handle(restaurant.facebook),
    href: `https://facebook.com/${handle(restaurant.facebook)}`,
  },
  restaurant.tiktok && {
    label: 'TikTok',
    text: `@${handle(restaurant.tiktok)}`,
    href: `https://www.tiktok.com/@${handle(restaurant.tiktok)}`,
  },
].filter(Boolean)

function Footer() {
  const [logoFailed, setLogoFailed] = useState(false)

  return (
    <footer className="site-footer mt-4 border-t-2 border-gold bg-ink px-5 py-10 text-center text-sm text-muted">
      {/* Logo: usa public/images/logo.png. Si no existe, muestra una "B" */}
      {logoFailed ? (
        <div
          aria-hidden="true"
          className="footer-logo mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-paper font-display text-4xl text-ink"
        >
          B
        </div>
      ) : (
        <img
          src="/images/logo.png"
          alt="Logo de Fast Food El Boxter"
          onError={() => setLogoFailed(true)}
          className="footer-logo mx-auto mb-3 h-16 w-16 rounded-full border-2 border-gold bg-paper object-contain p-1"
        />
      )}

      <p className="footer-name font-display text-3xl tracking-widest text-paper">
        FAST FOOD <span className="text-gold">EL BOXTER</span>
      </p>

      {contactItems.length > 0 && (
        <ul className="mt-4 space-y-1">
          {contactItems.map((item) => (
            <li key={item.label}>
              <span className="font-bold text-paper">{item.label}: </span>
              {item.href ? (
                <a
                  href={item.href}
                  className="inline-block py-1 underline-offset-4 hover:underline"
                >
                  {item.text}
                </a>
              ) : (
                item.text
              )}
            </li>
          ))}
        </ul>
      )}

      {socialItems.length > 0 && (
        <ul className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-1">
          {socialItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1 text-gold underline-offset-4 hover:underline"
              >
                {item.label}: {item.text}
              </a>
            </li>
          ))}
        </ul>
      )}
    </footer>
  )
}

export default Footer