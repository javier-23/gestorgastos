import { NavLink, Outlet, Link } from 'react-router'
import { useState } from 'react'
import { cambiarMes, mesActual, mesAnio  } from '../format'

interface LayoutProps {
  onLogout: () => void
}

export interface LayoutContext {
  mes: string
}

export function Layout({ onLogout }: LayoutProps) {
  const [mes, setMes] = useState(mesActual) // Formato YYYY-MM (base de datos)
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
              <span>{mesAnio(mes)}</span>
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