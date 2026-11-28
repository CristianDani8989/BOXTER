import { categories } from './data/menu'
import Cover from './components/Cover'
import MenuSection from './components/MenuSection'
import Footer from './components/Footer'

// Cuántas categorías caben en cada hoja del PDF
const CATEGORIES_PER_PAGE = 2

// Divide la lista en grupos. Ejemplo: [1,2,3,4,5] → [[1,2],[3,4],[5]]
function chunk(list, size) {
  const groups = []
  for (let i = 0; i < list.length; i += size) {
    groups.push(list.slice(i, i + size))
  }
  return groups
}

function App() {
  const pages = chunk(categories, CATEGORIES_PER_PAGE)

  return (
    <main className="app-root min-h-screen bg-ink text-paper">
      {/* Hoja 1: portada */}
      <div className="print-page cover-page">
        <Cover />
      </div>

      {/* Hojas siguientes: 2 categorías por hoja.
          La última hoja lleva además el pie de página. */}
      {pages.map((group, index) => {
        const isLast = index === pages.length - 1

        return (
          <div
            key={group[0].id}
            className={`print-page${isLast ? ' print-page--last' : ''}`}
          >
            <div className="page-body">
              {group.map((category) => (
                <MenuSection key={category.id} category={category} />
              ))}
            </div>

            {isLast && <Footer />}
          </div>
        )
      })}
    </main>
  )
}

export default App