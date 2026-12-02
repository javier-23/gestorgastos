import { useEffect, useState } from 'react'
import type { Categoria } from '../types'
import { CategoryForm } from '../components/CategoryForm'
import { fetchApi } from '../api'
import { CategoryIcon } from '../components/CategoryIcons'

export function CategoriesPage() {
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [editandoCat, setEditandoCat] = useState<Categoria | null>(null)
  const [errorCategoria, setErrorCategoria] = useState('')
  const [recarga, setRecarga] = useState(0)

  useEffect(() => {
    fetchApi('/categories').then(setCategorias)
  }, [recarga])

  async function borrarCategoria(id: number) {
    if (!window.confirm('¿Borrar esta categoría?')) return
    setErrorCategoria('')
    try {
      await fetchApi(`/categories/${id}`, { method: 'DELETE' })
      if (editandoCat?.id === id) setEditandoCat(null)
      setRecarga(r => r + 1)
    } catch (err) {
      setErrorCategoria(err instanceof Error ? err.message : 'Error')
    }
  }

  return (
    <div className="categories-page">
      <h2>Categorías</h2>

      {errorCategoria && <p className="bad">{errorCategoria}</p>}

      {categorias.length === 0 ? (
        <p className="muted">No tienes categorías todavía</p>
      ) : (
        <div className="categories-list">
          {categorias.map(c => (
            <article key={c.id} className="category-item card">
              <span className="pill">
                <span className="dot" style={{ backgroundColor: c.color }} />
                <span style={{ color: c.color }}>
                  <CategoryIcon name={c.icon} />
                </span>
                {c.name}
              </span>

              <div className="category-actions">
                <button
                  className="btn-secondary"
                  onClick={() => {
                    setErrorCategoria('')
                    setEditandoCat(c)
                  }}
                >
                  Editar
                </button>
                <button
                  className="btn-danger"
                  onClick={() => borrarCategoria(c.id)}
                >
                  Borrar
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <CategoryForm
        key={editandoCat?.id ?? 'nueva'}
        categoria={editandoCat}
        onSaved={() => {
          setEditandoCat(null)
          setRecarga(r => r + 1)
        }}
        onCancel={() => setEditandoCat(null)}
      />
    </div>
  )
}