import { useState } from 'react'
import type { Categoria, Gasto } from '../types'
import { fetchApi } from '../api'
import { FRECUENCIAS } from '../format'

interface ExpenseFormProps {
  categorias: Categoria[]
  gasto?: Gasto | null
  onSaved: () => void
  onCancel?: () => void
}

export function ExpenseForm({categorias, gasto, onSaved, onCancel }: ExpenseFormProps) {
  const [date, setDate] = useState(gasto?.date ?? '')
  const [total, setTotal] = useState(gasto?.total ?? '')
  const [concept, setConcept] = useState(gasto?.concept ?? '')
  const [categoryId, setCategoryId] = useState(gasto ? String(gasto.category_id) : '')
  const [frequency, setFrequency] = useState(gasto?.frequency ?? 'once')
  const [endDate, setEndDate] = useState(gasto?.end_date ?? '')
  const [error, setError] = useState('')

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')

    try {
        await fetchApi(gasto ? `/expenses/${gasto.id}` : '/expenses', {
            method: gasto ? 'PUT' : 'POST',
            body: JSON.stringify({
                date,
                total: Number(total),
                concept: concept || undefined,
                id_category: Number(categoryId),
                frequency,
                end_date: frequency === 'once' ? null : endDate || null
            })
        })
        setTotal('')
        setConcept('')
        onSaved()
    } catch (err) {
        setError(err instanceof Error ? err.message : 'Error')
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>{gasto ? 'Editar gasto' : 'Nuevo gasto'}</h3>

      <div className="form-row">
        <label className="field">
          <span>Fecha</span>
          <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
        </label>
        <label className="field">
          <span>Importe (€)</span>
          <input type="number" step="0.01" min="0.01" placeholder="0,00" value={total} onChange={e => setTotal(e.target.value)} required />
        </label>
      </div>

      <label className="field">
        <span>Concepto</span>
        <input placeholder="Descripción del gasto" value={concept} onChange={e => setConcept(e.target.value)} />
      </label>

      <div className="form-row">
        <label className="field">
          <span>Categoría</span>
          <select value={categoryId} onChange={e => setCategoryId(e.target.value)} required>
            <option value="">Elige categoría</option>
            {categorias.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Frecuencia</span>
          <select value={frequency} onChange={e => setFrequency(e.target.value as 'once' | 'weekly' | 'monthly' | 'yearly')}>
            <option value="once">Puntual</option>
            <option value="weekly">Semanal</option>
            <option value="monthly">Mensual</option>
            <option value="yearly">Anual</option>
          </select>
        </label>
      </div>

      {frequency !== 'once' && (
        <label className="field">
          <span>Fecha fin (opcional)</span>
          <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
        </label>
      )}

      {error && <p className="bad">{error}</p>}

      <div className="form-actions">
        <button type="submit">{gasto ? 'Guardar cambios' : 'Añadir gasto'}</button>
        {gasto && onCancel && <button type="button" className="btn-secondary" onClick={onCancel}>Cancelar</button>}
      </div>
    </form>
  )
}