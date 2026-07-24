const opportunities = [
  { id: 3, name: 'Solicitud de arquitectura', stage: 'Validation', owner: 'Presales B' },
  { id: 4, name: 'Integración con ERP', stage: 'Technical Review', owner: 'Presales B' },
];

function PresalesPage() {
  return (
    <div className="grid">
      <div className="card">
        <h1>Vista Presales</h1>
        <p>Revisa las oportunidades asignadas y prepara la propuesta técnica.</p>
      </div>
      <div className="grid">
        {opportunities.map((opportunity) => (
          <div key={opportunity.id} className="list-item">
            <strong>{opportunity.name}</strong>
            <span>Etapa: {opportunity.stage}</span>
            <span>Responsable: {opportunity.owner}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PresalesPage;
