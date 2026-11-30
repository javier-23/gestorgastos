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

      <aside className="sidebar">
        <h2 className='title'>Gestor de gastos</h2>
        <strong style={{color:'grey', fontSize:'15px', marginTop:'20px'}}>MENÚ PRINCIPAL</strong>
        <nav>
          <NavLink className='navPage' to="/" end>Resumen</NavLink>
          <NavLink className='navPage' to="/expenses">Gastos</NavLink>
          <NavLink className='navPage' to="/categories">Categorías</NavLink>
        </nav>
        <button onClick={onLogout}>Cerrar sesión</button>
      </aside>

      <div className="content">
        <header className="pagehead">
          <div className="month">
            <button className="btn-secondary" onClick={() => setMes(cambiarMes(mes, -1))} aria-label="Mes anterior">‹</button>
              <span>{nombreMes(mes)}</span>
            <button className="btn-secondary" onClick={() => setMes(cambiarMes(mes, 1))} aria-label="Mes siguiente">›</button>
          </div>
        
          <Link to="/expenses" className="btnSpacer">+ Añadir gasto</Link>
        </header>

        <main className="page">
          <Outlet context={context}/>
        </main>

      </div>
    
    </div>
  )
}