import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from 'recharts'

export interface PuntoHistorial {
  mes: string
  ingresos: number
  gastos: number
  ahorro: number | null
}

interface HistoryChartProps {
  datos: PuntoHistorial[]
}

export function LinealChart({ datos }: HistoryChartProps) {
  if (datos.length === 0) return null

  return (
    <div style={{
      backgroundColor: 'var(--white)',
      borderRadius: 'var(--radius)',
      padding: 12,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <h4>Ingresos vs gastos (últimos 6 meses)</h4>
      <div style={{
        margin: 'auto 0',
        width: '95%'
      }}>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={datos}>
            <XAxis dataKey="mes" />
            <Tooltip />
            <Line strokeWidth={2} type="monotone" dataKey="ingresos" name="Ingresos" stroke="#038934" dot={false} />
            <Line strokeWidth={2} type="monotone" dataKey="gastos" name="Gastos" stroke="#921c1c" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}