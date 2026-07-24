import { Link } from 'react-router-dom';
import { useAuth } from '../lib/supabase';

const cards = [
  { title: 'Comercial', path: '/commercial', description: 'Gestiona oportunidades y seguimiento del pipeline.' },
  { title: 'Presales', path: '/presales', description: 'Revisa oportunidades asignadas y avanza la propuesta.' },
  { title: 'Admin', path: '/admin', description: 'Controla acceso, configuración y supervisión del portal.' },
];

function DashboardPage() {
  const { session } = useAuth();
  const role = session?.user?.user_metadata?.role || 'commercial';

  return (
    <div className="grid">
      <div className="card">
        <h1>Dashboard general</h1>
        <p>Bienvenido al portal CRM. Tu rol actual es <strong>{role}</strong>.</p>
      </div>
      <div className="grid">
        {cards.map((card) => (
          <div key={card.title} className="card">
            <h3>{card.title}</h3>
            <p>{card.description}</p>
            <Link className="button" to={card.path}>Abrir vista</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardPage;
