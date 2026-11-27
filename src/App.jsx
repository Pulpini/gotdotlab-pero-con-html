
import { useEffect, useState } from "react";
import "./App.css";

// Dirección de nuestra API desarrollada con Express.
const API_URL = "http://localhost:3000/api";

function App() {
  // -----------------------------
  // ESTADOS DE LOS TUTORIALES
  // -----------------------------

  // Guarda los tutoriales recibidos desde MySQL.
  const [tutoriales, setTutoriales] = useState([]);

  // Controla el estado de carga y los posibles errores.
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Estados para la búsqueda y los filtros.
  const [buscar, setBuscar] = useState("");
  const [nivel, setNivel] = useState("");
  const [categoria, setCategoria] = useState("");

  // -----------------------------
  // ESTADOS DEL FORMULARIO
  // -----------------------------

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [enviando, setEnviando] = useState(false);
  const [respuestaContacto, setRespuestaContacto] = useState("");

  // -----------------------------
  // GET: CONSULTAR TUTORIALES
  // -----------------------------

  useEffect(() => {
    // Esta función consulta nuestra API y recibe los tutoriales.
    const obtenerTutoriales = async () => {
      try {
        setCargando(true);
        setError("");

        // URLSearchParams prepara los filtros para enviarlos por URL.
        const parametros = new URLSearchParams();

        if (buscar) parametros.append("buscar", buscar);
        if (nivel) parametros.append("nivel", nivel);
        if (categoria) parametros.append("categoria", categoria);

        // fetch realiza una petición GET al backend.
        const respuesta = await fetch(
          `${API_URL}/tutoriales?${parametros.toString()}`
        );

        // Si el servidor responde con un error, lo notificamos.
        if (!respuesta.ok) {
          throw new Error("No se pudieron cargar los tutoriales.");
        }

        // Convertimos la respuesta JSON en datos que React puede utilizar.
        const datos = await respuesta.json();

        // Guardamos los tutoriales recibidos en el estado.
        setTutoriales(datos);
      } catch (error) {
        console.error("Error al consultar tutoriales:", error);
        setError("No fue posible conectar con el servidor.");
      } finally {
        setCargando(false);
      }
    };

    obtenerTutoriales();
  }, [buscar, nivel, categoria]);

  // -----------------------------
  // POST: ENVIAR FORMULARIO
  // -----------------------------

  const enviarContacto = async (evento) => {
    // Evita que el navegador recargue la página al enviar el formulario.
    evento.preventDefault();

    try {
      setEnviando(true);
      setRespuestaContacto("");

      // fetch envía una petición POST con los datos del formulario.
      const respuesta = await fetch(`${API_URL}/contacto`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre,
          correo,
          mensaje,
        }),
      });

      // El backend devuelve un mensaje en formato JSON.
      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || "No se pudo enviar la consulta.");
      }

      setRespuestaContacto(datos.mensaje);

      // Limpiamos los campos después de un envío exitoso.
      setNombre("");
      setCorreo("");
      setMensaje("");
    } catch (error) {
      console.error("Error al enviar contacto:", error);
      setRespuestaContacto(error.message);
    } finally {
      setEnviando(false);
    }
  };

  // -----------------------------
  // INTERFAZ PRINCIPAL
  // -----------------------------

  return (
    <>
      {/* ENCABEZADO Y NAVEGACIÓN */}
      <header className="header">
        <div className="container header-content">
          <a href="#inicio" className="logo">
            <span className="logo-icon">G</span>
            Godot<span>Lab</span>
          </a>

          <nav className="navigation">
            <a href="#inicio">Inicio</a>
            <a href="#tutoriales">Tutoriales</a>
            <a href="#recursos">Recursos</a>
            <a href="#contacto">Contacto</a>
          </nav>

          <a
            href="#tutoriales"
            className="button button-small"
          >
            Explorar
          </a>
        </div>
      </header>

      <main>
        {/* SECCIÓN PRINCIPAL */}
        <section className="hero-section" id="inicio">
          <div className="container hero-content">
            <div className="hero-text">
              <span className="eyebrow">
                APRENDE · CREA · EXPERIMENTA
              </span>

              <h1>
                Tu espacio para
                <span> aprender Godot</span>
              </h1>

              <p>
                Descubre tutoriales, recursos y conocimientos para
                desarrollar tus propios videojuegos con Godot Engine.
              </p>

              <div className="hero-buttons">
                <a href="#tutoriales" className="button">
                  Explorar tutoriales
                </a>

                <a href="#recursos" className="button button-outline">
                  Ver recursos
                </a>
              </div>
            </div>

            <div className="hero-decoration">
              <div className="hero-card">
                <span className="hero-card-icon">⌘</span>
                <h2>GodotLab</h2>
                <p>Aprende desarrollando</p>
                <div className="hero-line"></div>
                <div className="hero-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN DE TUTORIALES */}
        <section className="section" id="tutoriales">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">BIBLIOTECA DE APRENDIZAJE</span>
              <h2>Explora los tutoriales</h2>
              <p>
                Aprende desde los fundamentos hasta técnicas más avanzadas.
              </p>
            </div>

            {/* BÚSQUEDA Y FILTROS */}
            <div className="filters">
              <input
                type="text"
                placeholder="Buscar tutorial..."
                value={buscar}
                onChange={(evento) => setBuscar(evento.target.value)}
              />

              <select
                value={nivel}
                onChange={(evento) => setNivel(evento.target.value)}
              >
                <option value="">Todos los niveles</option>
                <option value="Principiante">Principiante</option>
                <option value="Intermedio">Intermedio</option>
                <option value="Avanzado">Avanzado</option>
              </select>

              <select
                value={categoria}
                onChange={(evento) => setCategoria(evento.target.value)}
              >
                <option value="">Todas las categorías</option>
                <option value="Fundamentos">Fundamentos</option>
                <option value="Programación 2D">Programación 2D</option>
                <option value="Física">Física</option>
                <option value="Inteligencia artificial">
                  Inteligencia artificial
                </option>
                <option value="Programación">Programación</option>
                <option value="Generación procedural">
                  Generación procedural
                </option>
              </select>
            </div>

            {/* RESULTADOS DE LA API */}
            {cargando && (
              <p className="status-message">Cargando tutoriales...</p>
            )}

            {error && (
              <p className="status-message error-message">{error}</p>
            )}

            {!cargando && !error && tutoriales.length === 0 && (
              <p className="status-message">
                No se encontraron tutoriales.
              </p>
            )}

            <div className="tutorial-grid">
              {tutoriales.map((tutorial) => (
                <article className="tutorial-card" key={tutorial.id}>
                  <div className="tutorial-card-top">
                    <span className="tutorial-category">
                      {tutorial.categoria}
                    </span>

                    <span className="tutorial-level">
                      {tutorial.nivel}
                    </span>
                  </div>

                  <h3>{tutorial.titulo}</h3>

                  <p>{tutorial.descripcion}</p>

                  <a
                    href={tutorial.enlace}
                    target="_blank"
                    rel="noreferrer"
                    className="tutorial-link"
                  >
                    Ver tutorial <span>→</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECCIÓN DE RECURSOS */}
        <section className="section resources-section" id="recursos">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">HERRAMIENTAS ÚTILES</span>
              <h2>Recursos para desarrollar</h2>
              <p>
                Encuentra herramientas y documentación para tus proyectos.
              </p>
            </div>

            <div className="resource-grid">
              <article className="resource-card">
                <div className="resource-icon">📘</div>
                <h3>Documentación oficial</h3>
                <p>
                  Consulta la documentación de Godot y aprende sobre
                  sus funciones y herramientas.
                </p>
                <a
                  href="https://docs.godotengine.org/es/stable/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Consultar documentación →
                </a>
              </article>

              <article className="resource-card">
                <div className="resource-icon">🎮</div>
                <h3>Comunidad Godot</h3>
                <p>
                  Descubre proyectos, comparte conocimientos y aprende
                  de otros desarrolladores.
                </p>
                <a
                  href="https://godotengine.org/community/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Explorar comunidad →
                </a>
              </article>

              <article className="resource-card">
                <div className="resource-icon">🧩</div>
                <h3>Asset Library</h3>
                <p>
                  Explora complementos, herramientas y recursos para
                  ampliar tus proyectos.
                </p>
                <a
                  href="https://godotengine.org/asset-library/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver recursos →
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* FORMULARIO DE CONTACTO */}
        <section className="section contact-section" id="contacto">
          <div className="container contact-content">
            <div className="contact-text">
              <span className="eyebrow">HABLEMOS</span>
              <h2>¿Tienes alguna consulta?</h2>
              <p>
                Envíanos un mensaje si tienes dudas, sugerencias o
                comentarios sobre GodotLab.
              </p>
            </div>

            <form className="contact-form" onSubmit={enviarContacto}>
              <label htmlFor="nombre">Nombre</label>
              <input
                id="nombre"
                type="text"
                placeholder="Tu nombre"
                value={nombre}
                onChange={(evento) => setNombre(evento.target.value)}
                required
              />

              <label htmlFor="correo">Correo electrónico</label>
              <input
                id="correo"
                type="email"
                placeholder="correo@ejemplo.com"
                value={correo}
                onChange={(evento) => setCorreo(evento.target.value)}
                required
              />

              <label htmlFor="mensaje">Mensaje</label>
              <textarea
                id="mensaje"
                placeholder="Escribe tu consulta..."
                rows="5"
                value={mensaje}
                onChange={(evento) => setMensaje(evento.target.value)}
                required
              />

              <button
                type="submit"
                className="button"
                disabled={enviando}
              >
                {enviando ? "Enviando..." : "Enviar consulta"}
              </button>

              {respuestaContacto && (
                <p className="contact-response">
                  {respuestaContacto}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* PIE DE PÁGINA */}
      <footer className="footer">
        <div className="container footer-content">
          <a href="#inicio" className="logo">
            <span className="logo-icon">G</span>
            Godot<span>Lab</span>
          </a>

          <p>
            Aprende, experimenta y desarrolla tus propios videojuegos.
          </p>

          <span>© 2026 GodotLab. Todos los derechos reservados.</span>
        </div>
      </footer>
    </>
  );
}

export default App;
