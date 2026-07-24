import { Link, useParams } from 'react-router-dom';

function OpportunityDetailPage() {
  const { id } = useParams();

  return (
    <div className="grid">
      <div className="card">
        <h1>Detalle de oportunidad</h1>
        <p>Detalle para la oportunidad #{id}</p>
        <Link className="button secondary" to="/dashboard">Volver</Link>
      </div>
      <div className="card">
        <h3>Notas</h3>
        <p>Se integrará la sección de notas por oportunidad.</p>
      </div>
      <div className="card">
        <h3>Archivos</h3>
        <p>Se integrará la carga de archivos a Supabase Storage.</p>
      </div>
    </div>
  );
}

export default OpportunityDetailPage;
