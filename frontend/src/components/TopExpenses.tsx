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
        <div className="top-expenses">
            <h4>Últimos gastos del mes</h4>
            {error && <p>{error}</p>}
            {!error && gastos.length === 0 && <p>Sin gastos este mes</p>}

            {gastos.length > 0 && (
            <table className="expenses-table">
                <thead>
                    <tr>
                        <th>Concepto</th>
                        <th>Categoría</th>
                        <th>Frecuencia</th>
                        <th>Fecha</th>
                        <th className="expenses-table__amount">Importe</th>
                    </tr>
                </thead>
                <tbody>
                    {gastos.map(g => (
                        <tr key={`${g.id}-${g.date}`}>
                            <td>{g.concept ?? 'Sin concepto'}</td>
                            <td>
                                <span className="expenses-table__category" style={{ backgroundColor: g.category_color }}>
                                {g.category_name}
                                </span>
                            </td>
                            <td>{FRECUENCIAS[g.frequency]}</td>
                            <td>{formatDate(g.date)}</td>
                            <td className="expenses-table__amount">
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