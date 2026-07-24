const opportunities = [
  { id: 1, name: 'Nueva oportunidad Noroeste', stage: 'Discovery', owner: 'Comercial A' },
  { id: 2, name: 'Expansión regional', stage: 'Proposal', owner: 'Comercial A' },
];

function CommercialPage() {
  return (
    <div className="grid">
      <div className="card">
        <h1>Vista Comercial</h1>
        <p>Gestiona tus oportunidades y realiza seguimiento de avance.</p>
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

export default CommercialPage;
