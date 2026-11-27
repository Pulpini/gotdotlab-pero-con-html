
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/database.js";

// Importamos las rutas de cada sección de la API.
import tutorialesRoutes from "./routes/tutorialesRoutes.js";
import contactoRoutes from "./routes/contactoRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware: permite peticiones desde React y procesa datos JSON.
app.use(cors());
app.use(express.json());

// Ruta principal de bienvenida.
app.get("/api", (req, res) => {
  res.json({
    mensaje: "Bienvenido a la API de GodotLab",
    estado: "Servidor funcionando correctamente"
  });
});

// Ruta para comprobar la conexión con MySQL.
app.get("/api/test-db", async (req, res) => {
  try {
    const [result] = await pool.query("SELECT NOW() AS fecha");

    res.json({
      estado: "Conectado correctamente a MySQL",
      fecha: result[0].fecha
    });
  } catch (error) {
    console.error("Error de conexión a MySQL:", error);

    res.status(500).json({
      estado: "Error de conexión a MySQL"
    });
  }
});

// Rutas de tutoriales.
app.use("/api/tutoriales", tutorialesRoutes);

// Rutas del formulario de contacto.
app.use("/api/contacto", contactoRoutes);

// Iniciamos el servidor.
app.listen(PORT, () => {
  console.log(`Servidor GodotLab funcionando en http://localhost:${PORT}`);
});
