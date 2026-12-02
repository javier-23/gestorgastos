import { FRECUENCIAS, formatDate } from '../format'
import { useOcurrencias } from '../hooks/useOcurrencias'


const MAX_GASTOS = 6

interface TopExpensesProps {
  mes: string
  refrescar: number
}

export function TopExpenses({mes, refrescar}: TopExpensesProps){

    const { ocurrencias, error } = useOcurrencias(mes, refrescar)

    const gastos = [...ocurrencias].slice(0, MAX_GASTOS)

    return(
        <div style={{ backgroundColor: 'var(--white)', borderRadius: 'var(--radius)', padding: 12 }}>
            <h4>Últimos gastos del mes</h4>
            {error && <p>{error}</p>}
            {!error && gastos.length === 0 && <p>Sin gastos este mes</p>}

            {gastos.length > 0 && (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '2px solid #e5e7eb' }}>
                        <th style={{ padding: '8px 4px' }}>Concepto</th>
                        <th style={{ padding: '8px 4px' }}>Categoría</th>
                        <th style={{ padding: '8px 4px' }}>Frecuencia</th>
                        <th style={{ padding: '8px 4px' }}>Fecha</th>
                        <th style={{ padding: '8px 4px', textAlign: 'right' }}>Importe</th>
                    </tr>
                </thead>
                <tbody>
                    {gastos.map(g => (
                        <tr key={`${g.id}-${g.date}`} style={{ textAlign: 'left',borderBottom: '1px solid #f3f4f6' }}>
                            <td style={{ padding: '12px 4px' }}>{g.concept ?? 'Sin concepto'}</td>
                            <td style={{ padding: '12px 4px' }}>
                                <span style={{ background: g.category_color, color: 'white', padding: '2px 8px', borderRadius: 4 }}>
                                {g.category_name}
                                </span>
                            </td>
                            <td style={{ padding: '12px 4px' }}>{FRECUENCIAS[g.frequency]}</td>
                            <td style={{ padding: '12px 4px' }}>{formatDate(g.date)}</td>
                            <td style={{ padding: '12px 4px', textAlign: 'right' }}>
                                <strong>{Number(g.total).toFixed(2)} €</strong>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            )}

        </div>
    )
}