// Componente para mostrar cuanto ha cambiado un valor, y si es positivo y negativo
export function Comparation({ diff, mes, subirEsBueno }: { diff: number, mes: string, subirEsBueno: boolean }) {

    const verde = '#3d7a5a'
    const rojo = '#942f27'
    const color = (subirEsBueno ? ( diff > 0 ? verde : rojo) : ( diff < 0 ? verde : rojo))
    const icono = (subirEsBueno ? ( diff > 0 ? '▲' : '▼') : ( diff < 0 ? '▼' : '▲'))

    return(
        <div className="comparison" style={{ background: color}}>
            <span>{icono} {Math.round(diff)}% vs {mes}</span>
        </div>
    )
}