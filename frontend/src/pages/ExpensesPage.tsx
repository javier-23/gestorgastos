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
    <div>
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

      <Budget mes={mesActual()} />

      <h2>Gastos del mes</h2>
      {errorGasto && <p>{errorGasto}</p>}
      {!error && ocurrencias.length === 0 && <p className="muted">No hay gastos este mes</p>}
      {ocurrencias.map(g => (
        <div key={g.id}>
          <span style={{ background: g.category_color, color: 'white', padding: '2px 8px', marginRight: 8 }}>
            {g.category_name}
          </span>
          <p>{formatDate(g.date)} {g.id} · {g.concept ?? 'Sin concepto'} · {g.total} € · {FRECUENCIAS[g.frequency]} · {g.end_date && `Hasta ${formatDate(g.end_date)}`}</p>
          <button onClick={() => editar(g.id)}>
            <Pencil size={16} style={{ marginLeft: 4 }} />
          </button>
          <button onClick={() => borrarGasto(g.id)}>
            <Trash2 size={16} style={{ marginLeft: 4 }} />
          </button>
        </div>
      ))}
    </div>
  )
}