import { useEffect, useState } from 'react'
import type { Categoria, Gasto } from '../types'
import { ExpenseForm } from '../components/ExpenseForm.tsx'
import { FRECUENCIAS, formatDate, mesActual } from '../format'
import { fetchApi } from '../api'
import { Budget } from '../components/Budget.tsx'
import type { LayoutContext } from '../components/Layout'
import { useOutletContext } from 'react-router'
import { useOcurrencias } from '../hooks/useOcurrencias'
import { Pencil, Trash2 } from 'lucide-react'

export function ExpensesPage() {
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [editando, setEditando] = useState<Gasto | null>(null)
  const [recarga, setRecarga] = useState(0)
  const [errorGasto, setErrorGasto] = useState('')
  const {mes} = useOutletContext() as LayoutContext
  const { ocurrencias, error } = useOcurrencias(mes, recarga)

  useEffect(() => {
    fetchApi('/categories',).then(setCategorias)
  }, [])

  // La ocurrencia no trae la definición completa (end_date, fecha de inicio):
  // se busca en /expenses solo cuando el usuario pulsa Editar
  async function editar(id: number) {
    setErrorGasto('')
    setEditando(null)
    try {
      const gasto = await fetchApi(`/expenses/${String(id)}`)
      if (gasto) setEditando(gasto)
        if (window.innerWidth < 1024) window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      setErrorGasto(err instanceof Error ? err.message : 'Error')
    }
  }

  async function borrarGasto(id: number) {
    if (!window.confirm('¿Borrar este gasto? Si es recurrente, se borran todas sus repeticiones.')) return
    setErrorGasto('')
    try {
      await fetchApi(`/expenses/${id}`, { method: 'DELETE' })
      if (editando?.id === id) setEditando(null)
      setRecarga(r => r + 1)
    } catch (err) {
      setErrorGasto(err instanceof Error ? err.message : 'Error')
    }
  }

  return (
    <div className="split">
      <div className="side">
        <section className="card">
          <ExpenseForm
            key={editando?.id ?? 'nuevo'}
            categorias={categorias}
            gasto={editando}
            onSaved={() => {
              setEditando(null)
              setRecarga(r => r + 1)
            }}
            onCancel={() => setEditando(null)}
          />
        </section>

        <section className="card">
          <Budget mes={mes} />
        </section>
      </div>

      <section className="card">
        <h3>Gastos del mes</h3>
        {(error || errorGasto) && <p className="bad">{error || errorGasto}</p>}
        {!error && ocurrencias.length === 0 && <p className="muted">No hay gastos este mes</p>}

        {ocurrencias.length > 0 && (
          <div className="table-wrap">
            <table className="expenses-table">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Concepto</th>
                  <th>Categoría</th>
                  <th>Frecuencia</th>
                  <th className="expenses-table__amount">Importe</th>
                  <th aria-label="Acciones"></th>
                </tr>
              </thead>
              <tbody>
                {ocurrencias.map(g => (
                  <tr key={`${g.id}-${g.date}`} className={editando?.id === g.id ? 'editing' : undefined}>
                    <td>{formatDate(g.date)}</td>
                    <td>{g.concept ?? 'Sin concepto'}</td>
                    <td>
                      <span className="expenses-table__category" style={{ backgroundColor: g.category_color }}>
                        {g.category_name}
                      </span>
                    </td>
                    <td>
                      {FRECUENCIAS[g.frequency]}
                      {g.end_date && <div className="muted small">Hasta {formatDate(g.end_date)}</div>}
                    </td>
                    <td className="expenses-table__amount amount">{Number(g.total).toFixed(2)} €</td>
                    <td className="num">
                      <div className="actions">
                        <button className="btn-icon btn-secondary" onClick={() => editar(g.id)} aria-label="Editar gasto">
                          <Pencil size={16} />
                        </button>
                        <button className="btn-icon btn-danger" onClick={() => borrarGasto(g.id)} aria-label="Borrar gasto">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}