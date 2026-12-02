export function formatDate(iso: string) {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('es-ES')
}

export const FRECUENCIAS = {
  once: 'Puntual',
  weekly: 'Semanal',
  monthly: 'Mensual',
  yearly: 'Anual'
}

// Función para cambiar el mes actual en la vista según el delta (1 para siguiente mes, -1 para mes anterior). 
// Usada en dashboard y useHistorial
export function cambiarMes(mes: string, delta: number) {
  const [year, month] = mes.split('-').map(Number)
  const fecha = new Date(year, month - 1 + delta, 1)
  return `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}`
}

// Función para obtener el nombre del mes en formato largo a partir del formato YYYY-MM
export function nombreMes(mes: string) {
  const [year, month] = mes.split('-').map(Number)
  const date = new Date(year, month - 1, 1)
  const nombre = date.toLocaleString('es-ES', { month: 'long' })
  return nombre.charAt(0).toUpperCase() + nombre.slice(1)
}

// Función para obtener el mes actual en formato YYYY-MM (base de datos)
export function mesActual() {
  const hoy = new Date()
  return `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}`
}

export function mesAnio(mes: string) {
  const [year, month] = mes.split('-').map(Number)
  const date = new Date(year, month - 1)
  return `${date.toLocaleString('es-ES', { month: 'long' })}, ${year}`
}

// del 1 al último día del mes; new Date(year, month, 0) es el día 0 del mes siguiente, o sea, el último de este
export function rangoDelMes(mes: string) {
  const [year, month] = mes.split('-').map(Number)
  const ultimoDia = new Date(year, month, 0).getDate()
  return { from: `${mes}-01`, to: `${mes}-${String(ultimoDia).padStart(2, '0')}` }
}