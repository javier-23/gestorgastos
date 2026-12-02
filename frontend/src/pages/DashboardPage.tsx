import { useEffect, useState } from 'react'
import { fetchApi } from '../api'
import type { Resumen } from '../types'
import { LinealChart } from '../components/LinealChart.tsx'
import { useHistorial } from '../hooks/useHistorial.ts'
import { Comparation } from '../components/Comparation.tsx'
import { CategoryDonut} from '../components/CategoryDonut.tsx'
import { TopExpenses } from '../components/TopExpenses.tsx';
import { cambiarMes, nombreMes } from '../format'
import { useOutletContext, Link } from 'react-router'
import type { LayoutContext } from '../components/Layout'

interface DashboardProps {
  name: string
}

export function DashboardPage({ name }: DashboardProps) {

  const {mes} = useOutletContext() as LayoutContext // Se obtiene el mes del contexto del Layout
  const [resumen, setResumen] = useState<Resumen | null>(null)
  const [error, setError] = useState('')
  const [refrescar, setRefrescar] = useState(0) 
  const { historial, errorHistorial } = useHistorial(mes)

  const mesAnterior = cambiarMes(mes, -1)

  // Calcular las diferencias de gasto y ahorro entre el mes actual y el anterior
  const actual = historial[5] // El mes actual es el último del historial
  const anterior = historial[4] // El mes anterior es el penúltimo del historial
  const difGasto = actual && anterior && anterior.gastos != 0 ? // Se pone anterior.gastos != 0 para evitar división por cero (no sale NaN ni Infinity)
                      (actual.gastos - anterior.gastos)/anterior.gastos * 100  
                      : null
  const difAhorro = actual?.ahorro != null && anterior?.ahorro != null && anterior?.ahorro != 0 ? // Se pone anterior.ahorro != 0 para evitar división por cero (no sale NaN ni Infinity)
                      (actual.ahorro - anterior.ahorro)/anterior.ahorro * 100 
                      : null
  
  useEffect(() => {
    let activo = true // Para que no haya errores en el cambio
    setError('')

    fetchApi(`/summary?month=${mes}`)
      .then(data => {
        if (activo) setResumen(data)
      })
      .catch(err => {
        if (activo) setError(err.message)
      })

      return () => {
        activo = false
      }
  }, [mes, refrescar])

  // Calcular el ahorro (presupuesto-gasto) y si se ha superado o no
  const restante = resumen?.remaining ?? 0
  const superado = restante < 0
  const porcentaje = resumen?.budget
    ? Math.min(100, (Math.abs(restante) / resumen.budget) * 100)
    : 0

  return (
    <div className="dashboard">
      <h1>¡Bienvenido/a {name}!</h1>
      {error && <p>{error}</p>}

      {resumen && (
        <>
        <section className="summary-section">
        
          <div className="summary-item">
            <h4>Total Gasto</h4>
            <p>{resumen.spent}€</p>
            {difGasto !== null && difGasto !== 0 && (
              <Comparation diff={difGasto} mes={nombreMes(mesAnterior)} subirEsBueno={false} />
            )}
          </div>
        
          <Link to="/expenses" className="summary-item">
            {resumen.budget === null ? (
              <p>No hay presupuesto para este mes</p>
            ) : (
              <>
                <h4>Presupuesto</h4>
                <p>{resumen.budget}€</p>
                <div className="progress-bar">
                  <div
                    style={{
                      width: `${porcentaje}%`,
                      height: '100%',
                      borderRadius: '14px',
                      background: superado ? '#942f27' : '#3d7a5a'
                    }}
                  />
                </div>
              </>
            )}
          </Link>
          
          <div className="summary-item">
            <h4>{superado ? 'Te has pasado en ' : 'Ahorro '}</h4>
            <p>{Math.abs(restante)}€</p>
            {difAhorro !== null && (
              <Comparation diff={difAhorro} mes={nombreMes(mesAnterior)} subirEsBueno={true} />
            )}
          </div>
        </section>

        <section className="charts-section">
          <LinealChart datos={historial} />
          <CategoryDonut datos={resumen.byCategory} totalGastos={resumen.spent} />
        </section>

        <TopExpenses mes={mes} refrescar={refrescar} />
        </>
      )}
    </div>
  )
}