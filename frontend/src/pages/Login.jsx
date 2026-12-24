
import { useState } from 'react';
import API_URL from '../../config/api.js';

function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);

  // =========================
  // API REQUEST
  // =========================

  async function apiRequest(endpoint, data) {
    const url = `${API_URL}${endpoint}`;

    console.log('Enviando solicitud a:', url);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    const responseText = await response.text();

    let result;

    try {
      result = responseText ? JSON.parse(responseText) : {};
    } catch {
      result = { mensaje: responseText };
    }

    console.log('Respuesta del servidor:', response.status, result);

    if (!response.ok) {
      throw new Error(result.mensaje || 'Error en la solicitud.');
    }

    return result;
  }

  // =========================
  // EMAIL VALIDATION
  // =========================

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // =========================
  // LOGIN
  // =========================

  async function handleLogin(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const email = formData.get('email').trim();
    const password = formData.get('password').trim();

    if (!email || !password) {
      alert('Por favor, completa todos los campos.');
      return;
    }

    if (!isValidEmail(email)) {
      alert('Por favor, ingresa un correo válido.');
      return;
    }

    try {
      setLoading(true);

      const datos = await apiRequest('/api/auth/login', {
        email,
        contraseña: password
      });

      sessionStorage.setItem('movuToken', datos.token);
      sessionStorage.setItem(
        'movuUsuario',
        JSON.stringify(datos.usuario)
      );

      if (datos.usuario.rol === 'admin') {
        window.location.href = 'admin/admin.html';
      } else {
        window.location.href = 'dashboard.html';
      }

    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      alert(error.message || 'No se pudo conectar con el servidor.');
    } finally {
      setLoading(false);
    }
  }

  // =========================
  // SIGN UP
  // =========================

  async function handleSignup(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const nombre = formData.get('nombre').trim();
    const email = formData.get('email').trim();
    const contraseña = formData.get('password');

    if (!nombre || !email || !contraseña) {
      alert('Por favor, completa todos los campos.');
      return;
    }

    if (!isValidEmail(email)) {
      alert('Por favor, ingresa un correo válido.');
      return;
    }

    if (contraseña.length < 8) {
      alert('La contraseña debe tener al menos 8 caracteres.');
      return;
    }

    try {
      setLoading(true);

      const datos = await apiRequest('/api/auth/registro', {
        nombre,
        email,
        contraseña
      });

      sessionStorage.setItem('movuToken', datos.token);
      sessionStorage.setItem(
        'movuUsuario',
        JSON.stringify(datos.usuario)
      );

      window.location.href = 'dashboard.html';

    } catch (error) {
      console.error('Error al registrar:', error);
      alert(error.message || 'No se pudo conectar con el servidor.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={`container ${isSignup ? 'active' : ''}`} id="container">

      {/* LOGIN */}

      <section className="form-container login">

        <form id="login-form" onSubmit={handleLogin}>

          <h1>Iniciar Sesión</h1>

          <input
            type="email"
            name="email"
            id="login-email"
            placeholder="Ingrese su correo"
            autoComplete="email"
            required
          />

          <input
            type="password"
            name="password"
            id="login-password"
            placeholder="Ingrese su contraseña"
            autoComplete="current-password"
            required
          />

          <a href="forgot-password.html" id="forgot-password">
            ¿Olvidaste tu contraseña?
          </a>

          <button type="submit" disabled={loading}>
            {loading ? 'Ingresando...' : 'Iniciar Sesión'}
          </button>

        </form>

      </section>

      {/* SIGN UP */}

      <section className="form-container signup">

        <form id="signup-form" onSubmit={handleSignup}>

          <h1>Crear Cuenta</h1>

          <input
            type="text"
            name="nombre"
            id="name"
            placeholder="Ingrese su nombre"
            autoComplete="name"
            required
          />

          <input
            type="email"
            name="email"
            id="signup-email"
            placeholder="Ingrese su correo"
            autoComplete="email"
            required
          />

          <input
            type="password"
            name="password"
            id="signup-password"
            placeholder="Ingrese su contraseña"
            autoComplete="new-password"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
          </button>

        </form>

      </section>

      {/* TOGGLE */}

      <div className="toggle-container">

        <div className="toggle">

          {/* LOGIN PANEL */}

          <div className="toggle-panel toggle-left">

            <h1>¿Tienes una cuenta?</h1>

            <p>
              Inicia sesión en tu cuenta.
            </p>

            <button
              id="login"
              className="hidden"
              type="button"
              onClick={() => setIsSignup(false)}
            >
              Iniciar Sesión
            </button>

          </div>

          {/* SIGN UP PANEL */}

          <div className="toggle-panel toggle-right">

            <h1>¿No tienes una cuenta?</h1>

            <p>
              Crea una cuenta.
            </p>

            <button
              id="signup"
              className="hidden"
              type="button"
              onClick={() => setIsSignup(true)}
            >
              Crear Cuenta
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
