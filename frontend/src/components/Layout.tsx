import { NavLink, Outlet, Link } from 'react-router'
import { useState } from 'react'
import { cambiarMes, nombreMes } from '../format'

interface LayoutProps {
  onLogout: () => void
}

export interface LayoutContext {
  mes: string
}

// Función para obtener el mes actual en formato YYYY-MM (base de datos)
function mesActual() {
  const hoy = new Date()
  return `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}`
}

export function Layout({ onLogout }: LayoutProps) {
  const [mes, setMes] = useState(mesActual)
  const context: LayoutContext = { mes }

  return (
    <div className="layout">

      <div className="content">
        <header className="pagehead">
          <div className="month">
            <button className="btn-secondary" onClick={() => setMes(cambiarMes(mes, -1))} aria-label="Mes anterior">‹</button>
            <span>{nombreMes(mes)}</span>
            <button className="btn-secondary" onClick={() => setMes(cambiarMes(mes, 1))} aria-label="Mes siguiente">›</button>
          </div>
        
          <Link to="/expenses" className="btn spacer">+ Añadir gasto</Link>
        </header>

        <main className="page">
          <Outlet context={context}/>
        </main>

      </div>

      <aside className="sidebar">
        <strong>Gestor de gastos</strong>
        <nav style={{ display: 'flex', gap: 12 }}>
          <NavLink to="/" end>Resumen</NavLink>
          <NavLink to="/expenses">Gastos</NavLink>
          <NavLink to="/categories">Categorías</NavLink>
        </nav>
        <button onClick={onLogout}>Cerrar sesión</button>
      </aside>
    
    </div>
  )
}