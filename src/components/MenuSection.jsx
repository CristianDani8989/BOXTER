import SectionImage from './SectionImage'
import MenuItem from './MenuItem'

// Convierte un número en precio: 7000 → "$7.000"
// (Esta función también está en MenuItem.jsx; se repite para no crear archivos nuevos)
function formatPrice(price) {
  if (price === null || price === undefined) return 'Precio pendiente'
  return '$' + String(price).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

// Estilo compartido de las dos columnas de precio de la tabla de jugos
const priceCell =
  'w-20 py-2 text-right font-display text-2xl leading-none tracking-wide text-gold sm:w-24 print:w-16 print:py-0.5 print:text-[1.2rem]'

// Subtítulo dorado con línea (Jugos Boxter, Cócteles, Bebidas)
function SubTitle({ children, className = '' }) {
  return (
    <h3
      className={`mb-1 flex items-center gap-3 font-display text-3xl tracking-wider text-gold print:text-2xl ${className}`}
    >
      {children}
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
    </h3>
  )
}

// Tabla de jugos: Sabor / Leche / Agua
function JuiceTable({ flavors }) {
  return (
    <table className="w-full text-left">
      <caption className="sr-only">
        Precio de cada jugo preparado con leche o con agua
      </caption>
      <thead>
        <tr className="border-b border-gold/50 text-xs font-bold uppercase tracking-widest text-muted">
          <th scope="col" className="pb-2 text-left print:pb-1">
            Sabor
          </th>
          <th scope="col" className="pb-2 text-right print:pb-1">
            Leche
          </th>
          <th scope="col" className="pb-2 text-right print:pb-1">
            Agua
          </th>
        </tr>
      </thead>
      <tbody>
        {flavors.map((flavor) => (
          <tr
            key={flavor.name}
            className="break-inside-avoid border-b border-line"
          >
            <th
              scope="row"
              className="py-2 pr-3 text-left text-lg font-bold leading-snug text-paper print:py-0.5 print:text-[0.95rem] print:leading-tight"
            >
              {flavor.name}
            </th>
            <td className={priceCell}>{formatPrice(flavor.milk)}</td>
            <td className={priceCell}>
              {flavor.water === null ? (
                <>
                  <span aria-hidden="true">—</span>
                  <span className="sr-only">No disponible</span>
                </>
              ) : (
                formatPrice(flavor.water)
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

// Jugos y Bebidas en un solo bloque, en dos columnas
// Izquierda: jugos + cócteles. Derecha: bebidas.
function DrinksBlock({ category }) {
  return (
    <div className="menu-list drinks-grid grid gap-x-10 gap-y-8 p-5 pt-3 sm:p-8 sm:pt-4 md:grid-cols-2 print:grid-cols-2">
      <div>
        <SubTitle>Jugos Boxter</SubTitle>
        <JuiceTable flavors={category.flavors} />

        <SubTitle className="mt-6 print:mt-3">Cócteles</SubTitle>
        <ul>
          {category.cocktails.map((cocktail) => (
            <MenuItem
              key={cocktail.name}
              name={cocktail.name}
              ingredients={null}
              price={cocktail.price}
            />
          ))}
        </ul>
      </div>

      <div>
        <SubTitle>Bebidas</SubTitle>
        <ul>
          {category.products.map((p) => (
            <MenuItem
              key={p.name}
              name={p.name}
              ingredients={p.ingredients}
              price={p.price}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}

function MenuSection({ category }) {
  // true si la categoría tiene foto; false cuando image es null
  const hasImage = Boolean(category.image)

  return (
    <section
      id={category.id}
      aria-labelledby={`${category.id}-title`}
      className={`menu-section${hasImage ? '' : ' menu-section--no-image'} fade-in px-4 py-6`}
    >
      <div className="menu-card mx-auto w-full max-w-4xl rounded-2xl border border-line bg-surface">
        <div className="section-head p-5 pb-0 sm:p-8 sm:pb-0">
          <div className="section-title-row mb-4 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-9 w-1.5 rounded-full bg-gold"
            />
            <h2
              id={`${category.id}-title`}
              className="section-title font-display text-4xl tracking-wider text-paper sm:text-5xl"
            >
              {category.name}
            </h2>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
            {category.subtitle && (
              <span className="shrink-0 rounded-full border border-gold/60 px-3 py-1 text-xs font-bold uppercase tracking-widest text-gold">
                {category.subtitle}
              </span>
            )}
          </div>

          {hasImage && (
            <SectionImage
              src={category.image}
              alt={`Imagen representativa de ${category.name.toLowerCase()}`}
              label={category.name}
            />
          )}
        </div>

        {category.type === 'drinks' ? (
          <DrinksBlock category={category} />
        ) : (
          <ul className="menu-list grid gap-x-10 p-5 pt-3 sm:grid-cols-2 sm:p-8 sm:pt-4">
            {category.products.map((p) => (
              <MenuItem
                key={p.name}
                name={p.name}
                ingredients={p.ingredients}
                price={p.price}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default MenuSection