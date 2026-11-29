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
    <div style={{ border: '1px solid #e5e7eb', padding: 12, marginBottom: 12 }}>
      <h4>Ingresos vs gastos (últimos 6 meses)</h4>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={datos}>
          <XAxis dataKey="mes" />
          <Tooltip />
          <Line strokeWidth={2} type="monotone" dataKey="ingresos" name="Ingresos" stroke="#038934" dot={false} />
          <Line strokeWidth={2} type="monotone" dataKey="gastos" name="Gastos" stroke="#921c1c" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}