import { NavLink, Outlet } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/commercial', label: 'Comercial' },
  { to: '/presales', label: 'Presales' },
  { to: '/admin', label: 'Admin' },
];

function Layout() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>Portal CRM</h2>
        <nav>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div style={{ marginTop: '1.5rem' }}>
          <button
            className="button secondary"
            onClick={() => {
              if (supabase) {
                supabase.auth.signOut();
              }
            }}
            type="button"
          >
            Cerrar sesión
          </button>
        </div>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
