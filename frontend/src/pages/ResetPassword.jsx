
import { useState } from 'react';
import API_URL from '../../config/api';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const token = new URLSearchParams(window.location.search).get('token');

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage('');
    setError('');

    if (!token) {
      setError('El enlace de recuperación no es válido.');
      return;
    }

    if (password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          token,
          contraseña: password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.mensaje || 'No se pudo actualizar la contraseña.');
      }

      setMessage(data.mensaje);
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err.message || 'Ocurrió un error. Inténtalo nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-container">
      <section className="login-form-container">
        <h1>Crear nueva contraseña</h1>

        <p>Ingresa tu nueva contraseña para recuperar el acceso a Movu.</p>

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            placeholder="Nueva contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />

          <input
            type="password"
            placeholder="Confirmar contraseña"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            minLength={8}
            required
          />

          <button type="submit" disabled={loading || !token}>
            {loading ? 'Actualizando...' : 'Cambiar contraseña'}
          </button>
        </form>

        {message && (
          <p role="status">
            {message}
            <br />
            <a href="login.html">Ir al inicio de sesión</a>
          </p>
        )}

        {error && <p role="alert">{error}</p>}
      </section>
    </main>
  );
}
