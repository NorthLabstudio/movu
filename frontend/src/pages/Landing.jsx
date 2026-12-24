
import logo from '../assets/img/logomovu.png';
import heroImage from '../assets/img/heroimg.png';
import routeIcon from '../assets/img/ruta.png';
import problemImage from '../assets/img/problemimg.png';
import planningIcon from '../assets/img/planificacion.png';
import notificationIcon from '../assets/img/notificacion.png';
import assistantIcon from '../assets/img/asistente.png';
import cityImage from '../assets/img/img.png';
import interfaceImage from '../assets/img/imgsec.png';
import emailjs from '@emailjs/browser';
import { useState } from 'react';

function Landing() {
  const [sending, setSending] = useState(false);
  const [formMessage, setFormMessage] = useState('');

  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const handleContactSubmit = async (event) => {
    event.preventDefault();

    setSending(true);
    setFormMessage('');

    const form = event.currentTarget;

    const templateParams = {
      nombre: form.nombre.value.trim(),
      email: form.email.value.trim(),
      mensaje: form.mensaje.value.trim()
    };

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );

      setFormMessage('¡Tu mensaje fue enviado correctamente!');
      form.reset();

    } catch (error) {
      console.error('Error enviando el mensaje:', error);
      setFormMessage('No pudimos enviar tu mensaje. Inténtalo nuevamente.');
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* NAV */}
      <header id="nav-bar">
        <nav className="navbar">

          <a href="index.html" id="logo-container" aria-label="Movu, inicio">
            <div id="logo-image">
              <img id="logo" src={logo} alt="Logo de Movu" />
            </div>
            <span className="brand-name">Movu</span>
          </a>

          <div id="nav-links">
            <a href="#features" className="link">Explorar</a>
            <a href="#mission" className="link">Nosotros</a>
            <a href="#contact" className="link">Contacto</a>
          </div>

          <div id="auth-buttons">
            <a href="login.html" className="nav-register">
              Iniciar sesión <span>↗</span>
            </a>
          </div>

        </nav>
      </header>

      <main>

        {/* HERO */}
        <section id="hero" className="hero-section">

          <div className="hero-content">

            <span className="section-tag">
              <span className="status-dot"></span>
              MOVILIDAD URBANA · BARRANQUILLA
            </span>

            <h1>
              Tu ciudad.
              <span>Tus rutas.</span>
              Tu tiempo.
            </h1>

            <p>
              Moverte por Barranquilla debería ser más sencillo.
              Encuentra información sobre transporte público,
              conoce las novedades de movilidad y planifica
              tus recorridos con Movu.
            </p>

            <div className="button-container">
              <a href="login.html" className="btn-primary">
                Comienza con Movu <span>↗</span>
              </a>

              <a href="#features" className="btn-secondary">
                Descubre cómo funciona
              </a>
            </div>

            <div className="hero-note">
              <span>01</span>
              <p>Una nueva forma de entender la movilidad de tu ciudad.</p>
            </div>

          </div>

          <div className="hero-visual">

            <div className="hero-image-main">
              <img
                src={heroImage}
                alt="Entorno urbano y transporte público de Barranquilla"
              />
            </div>

            <div className="hero-floating-card">
              <div className="floating-icon">
                <img src={routeIcon} alt="" />
              </div>

              <div>
                <span>MUÉVETE INFORMADO</span>
                <strong>Tu próximo recorrido empieza aquí.</strong>
              </div>
            </div>

            <span className="hero-decoration">MOVU / BAQ</span>

          </div>

        </section>

        {/* INTRO / PROBLEMA */}
        <section id="problema" className="problem-section">

          <div className="problem-heading">

            <span className="section-tag">01 — EL PUNTO DE PARTIDA</span>

            <h2>
              La ciudad se mueve.
              <span>Tu información también debería hacerlo.</span>
            </h2>

          </div>

          <div className="problema-container">

            <div className="problema-content">

              <p className="problem-highlight">
                ¿Cuántas veces has salido de casa sin saber
                si tu ruta habitual tendrá algún cambio?
              </p>

              <p>
                Para muchos estudiantes universitarios, el transporte
                público hace parte de todos los días. Sin embargo,
                conocer los recorridos, las novedades y los cambios
                que afectan un trayecto no siempre es sencillo.
              </p>

              <p>
                Esa falta de información puede convertirse en tiempo
                perdido, estrés e incertidumbre. Movu nace para
                ayudarte a tomar decisiones mejor informadas durante
                tus desplazamientos.
              </p>

              <a href="#features" className="text-link">
                Conoce lo que estamos construyendo <span>↗</span>
              </a>

            </div>

            <div className="problema-image">
              <div className="image-card">
                <img
                  src={problemImage}
                  alt="Persona esperando transporte público"
                />
              </div>

              <span className="image-caption">
                LA MOVILIDAD TAMBIÉN ES PARTE DE TU DÍA.
              </span>
            </div>

          </div>

        </section>

        {/* FUNCIONES */}
        <section id="features" className="features-section">

          <div className="section-heading">

            <div>
              <span className="section-tag">02 — EXPLORA MOVU</span>
              <h2>Todo empieza con <span>mejor información.</span></h2>
            </div>

            <p>
              Herramientas para conocer tus opciones,
              mantenerte informado y organizar tus recorridos.
            </p>

          </div>

          <div className="features-grid">

            <article className="feature-card feature-large" id="card1">

              <div className="feature-top">
                <span className="feature-number">01 / RUTAS</span>

                <div className="feature-icon">
                  <img src={planningIcon} alt="" />
                </div>
              </div>

              <div className="feature-content">
                <h3>Encuentra tu camino.</h3>

                <p>
                  Explora recorridos de transporte público,
                  identifica sus paradas y conoce las opciones
                  disponibles para llegar a tu destino.
                </p>
              </div>

              <span className="feature-decoration">01</span>

            </article>

            <article className="feature-card" id="card2">

              <span className="feature-number">02 / INFORMACIÓN</span>

              <span className="feature-small-icon">
                <img src={routeIcon} alt="" />
              </span>

              <div className="feature-content">
                <h3>Conoce tus rutas.</h3>

                <p>
                  Consulta información de empresas y recorridos
                  como Transmetro y las rutas tradicionales.
                </p>
              </div>

            </article>

            <article className="feature-card" id="card3">

              <span className="feature-number">03 / NOVEDADES</span>

              <span className="feature-small-icon">
                <img src={notificationIcon} alt="" />
              </span>

              <div className="feature-content">
                <h3>Entérate de los cambios.</h3>

                <p>
                  Consulta cierres, desvíos, paradas suspendidas
                  y otras novedades que pueden afectar tus recorridos.
                </p>
              </div>

            </article>

            <article className="feature-card feature-large" id="card4">

              <div className="feature-top">
                <span className="feature-number">04 / ASISTENTE</span>

                <span className="feature-small-icon">
                  <img src={assistantIcon} alt="" />
                </span>
              </div>

              <div className="feature-content">
                <h3>Conversa con Movu.</h3>

                <p>
                  Un asistente inteligente para resolver dudas
                  sobre movilidad y ayudarte a encontrar información
                  relacionada con tus recorridos.
                </p>
              </div>

              <span className="feature-decoration">04</span>

            </article>

          </div>

        </section>

        {/* BENEFICIOS */}
        <section id="benefits" className="benefits-section">

          <div className="benefits-intro">

            <span className="section-tag">03 — ¿POR QUÉ MOVU?</span>

            <h2>
              Más información.
              <span>Menos incertidumbre.</span>
            </h2>

            <p>
              No se trata solamente de encontrar una ruta.
              Se trata de tener más herramientas para decidir
              cómo moverte por la ciudad.
            </p>

          </div>

          <div className="benefits-grid">

            <article className="benefit-card">
              <span className="benefit-index">01</span>
              <h3>Tu tiempo importa.</h3>
              <p>
                Consulta información que te ayude a organizar
                tus desplazamientos y anticiparte a los cambios.
              </p>
            </article>

            <article className="benefit-card">
              <span className="benefit-index">02</span>
              <h3>Una ciudad, diferentes recorridos.</h3>
              <p>
                Reúne información de distintas alternativas
                de transporte público en un mismo lugar.
              </p>
            </article>

            <article className="benefit-card">
              <span className="benefit-index">03</span>
              <h3>Construido desde la experiencia.</h3>
              <p>
                Movu parte de una necesidad cotidiana:
                hacer más accesible y comprensible la información
                sobre movilidad urbana.
              </p>
            </article>

          </div>

        </section>

        {/* MISIÓN */}
        <section id="mission" className="mission-section">

          <div className="mision-grid">

            <div className="mision-images">

              <div className="mision-gallery">

                <img
                  src={cityImage}
                  alt="Personas desplazándose por Barranquilla"
                />

                <img
                  src={interfaceImage}
                  alt="Interfaz de la plataforma Movu"
                />

              </div>

              <span className="image-caption">
                HECHO DESDE Y PARA NUESTRA CIUDAD.
              </span>

            </div>

            <div className="mision-content">

              <span className="section-tag">04 — NUESTRA MISIÓN</span>

              <h2>
                Barranquilla es nuestra ciudad.
                <span>
                  Mejorar cómo nos movemos es nuestro punto de partida.
                </span>
              </h2>

              <p>
                Movu nace de una experiencia cotidiana y de una pregunta:
                ¿por qué desplazarse por la ciudad tiene que implicar
                tanta incertidumbre?
              </p>

              <p>
                Estamos construyendo una plataforma de movilidad urbana
                que conecta información sobre transporte público con
                las necesidades de las personas que utilizan sus rutas
                todos los días.
              </p>

              <p>
                Comenzamos con los estudiantes universitarios de
                Barranquilla, con la intención de seguir construyendo
                soluciones que respondan a la realidad de nuestra ciudad.
              </p>

            </div>

          </div>

        </section>

        {/* CONTACTO */}
        <section id="contact" className="contact-section">

          <div className="contact-container">

            <div className="info">

              <span className="section-tag">05 — HABLEMOS</span>

              <h2>
                La movilidad también se construye escuchando.
              </h2>

              <p>
                ¿Tienes una experiencia, una idea o una sugerencia
                sobre el transporte público de Barranquilla?
                Queremos conocerla.
              </p>

              <span className="contact-decoration">MOVU / BAQ</span>

            </div>

            <div className="form">

              <h3>Cuéntanos qué piensas.</h3>

              <form id="contact-form" onSubmit={handleContactSubmit}>

                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  placeholder="Nombre"
                  required
                />

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Correo electrónico"
                  required
                />

                <textarea
                  id="mensaje"
                  name="mensaje"
                  placeholder="Escribe tu mensaje"
                  required
                />

                <button type="submit" disabled={sending}>
                  {sending ? 'Enviando...' : 'Enviar mensaje'}
                </button>

                {formMessage && (
                  <p role="status">{formMessage}</p>
                )}

              </form>

            </div>

          </div>

        </section>

        {/* CALL TO ACTION */}
        <section id="calltoaction" className="cta-section">

          <span className="section-tag">TU CIUDAD TE ESPERA</span>

          <h2>
            Muévete por Barranquilla.
            <span>Muévete con Movu.</span>
          </h2>

          <p>
            Explora las rutas, conoce las novedades
            y empieza a planificar tus recorridos.
          </p>

          <a href="login.html" className="btn-cta">
            Comienza ahora <span>↗</span>
          </a>

          <span className="cta-decoration">M / 2026</span>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-main">

          <a href="index.html" className="footer-logo">
            <img src={logo} alt="Movu" />
            <span>Movu</span>
          </a>

          <p>
            Movilidad urbana pensada desde Barranquilla.
          </p>

          <div className="footer-nav">
            <a href="#features" className="link">Explorar</a>
            <a href="#mission" className="link">Nosotros</a>
            <a href="#contact" className="link">Contacto</a>
            <a href="login.html" className="link">Iniciar sesión</a>
          </div>

        </div>

        <div className="footer-bottom">

          <p id="rights">
            © 2026 Movu. Todos los derechos reservados.
          </p>

          <span>HECHO EN BARRANQUILLA, COLOMBIA.</span>

        </div>

      </footer>
    </>
  );
}

export default Landing;
