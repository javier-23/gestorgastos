import { useEffect, useState } from 'react'
import { fetchApi } from '../api'
import { rangoDelMes } from '../format'
import type { Ocurrencia } from '../types'

// Hook para obtener las ocurrencias de gastos de un mes determinado
export function useOcurrencias(mes: string, refrescar = 0) {
  const [ocurrencias, setOcurrencias] = useState<Ocurrencia[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true
    const { from, to } = rangoDelMes(mes)

    fetchApi(`/expenses/occurrences?from=${from}&to=${to}`)
      .then((datos: Ocurrencia[]) => {
        if (!activo) return
        setError('')
        setOcurrencias(datos)
      })
      .catch(err => {
        if (activo) setError(err.message)
      })

    return () => {
      activo = false
    }
  }, [mes, refrescar])

  return { ocurrencias, error }
}