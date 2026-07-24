import { useState } from 'react';
import { supabase } from '../lib/supabase';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!supabase) {
      setMessage('Supabase no está configurado. Revisa las variables de entorno.');
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setMessage(error ? error.message : 'Signing in...');
  };

  return (
    <div className="app-shell">
      <div className="card" style={{ maxWidth: '420px', margin: '0 auto' }}>
        <h1>Portal Web CRM</h1>
        <p>Inicia sesión para acceder al portal interno.</p>
        <form onSubmit={handleSubmit} className="form-grid">
          <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Correo" />
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Contraseña" />
          <button className="button" type="submit">Entrar</button>
        </form>
        {message ? <p>{message}</p> : null}
      </div>
    </div>
  );
}

export default LoginPage;
