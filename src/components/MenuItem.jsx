// Convierte un número en precio: 7000 → "$7.000", 12500 → "$12.500"
function formatPrice(price) {
  if (price === null || price === undefined) return 'Precio pendiente'
  return '$' + String(price).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

function MenuItem({ name, ingredients, price }) {
  return (
    <li className="menu-item border-b border-line py-3">
      <div className="flex items-end gap-3">
        <h3 className="item-name min-w-0 text-lg font-bold leading-snug text-paper">
          {name}
        </h3>
        <span
          aria-hidden="true"
          className="mb-1.5 min-w-3 flex-1 border-b border-dotted border-muted/50"
        />
        <p className="item-price shrink-0 font-display text-2xl leading-none tracking-wide text-gold">
          {formatPrice(price)}
        </p>
      </div>
      {ingredients && (
        <p className="item-ingredients mt-1 text-sm leading-relaxed text-muted">
          {ingredients}
        </p>
      )}
    </li>
  )
}

export default MenuItem