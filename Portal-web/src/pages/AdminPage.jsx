function AdminPage() {
  return (
    <div className="grid">
      <div className="card">
        <h1>Vista Admin</h1>
        <p>Administra usuarios, políticas y supervisión del portal CRM.</p>
      </div>
      <div className="card">
        <h3>Resumen</h3>
        <ul>
          <li>Roles configurados: comercial, presales, admin</li>
          <li>Acceso por políticas en Supabase</li>
          <li>Storage privado para archivos</li>
        </ul>
      </div>
    </div>
  );
}

export default AdminPage;
