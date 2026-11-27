
import pool from "../config/database.js";

// GET: obtiene los tutoriales almacenados en MySQL.
// También permite buscar y filtrar por nivel o categoría.
export const obtenerTutoriales = async (req, res) => {
  try {
    // req.query recibe los filtros enviados desde la URL.
    // Ejemplo: /api/tutoriales?nivel=Principiante
    const { buscar, nivel, categoria } = req.query;

    // Consulta SQL inicial. WHERE 1=1 permite agregar filtros opcionales.
    let sql = "SELECT * FROM tutoriales WHERE 1=1";
    const parametros = [];

    // Si se envía una búsqueda, buscamos coincidencias en título o descripción.
    if (buscar) {
      sql += " AND (titulo LIKE ? OR descripcion LIKE ?)";
      parametros.push(`%${buscar}%`, `%${buscar}%`);
    }

    // Filtro opcional por nivel.
    if (nivel) {
      sql += " AND nivel = ?";
      parametros.push(nivel);
    }

    // Filtro opcional por categoría.
    if (categoria) {
      sql += " AND categoria = ?";
      parametros.push(categoria);
    }

    // Ordenamos los resultados por su identificador.
    sql += " ORDER BY id ASC";

    // pool.query ejecuta la consulta y devuelve los registros.
    // Los signos ? se reemplazan de forma segura con los parámetros.
    const [tutoriales] = await pool.query(sql, parametros);

    // res.json envía los tutoriales al cliente en formato JSON.
    res.json(tutoriales);

  } catch (error) {
    console.error("Error al obtener tutoriales:", error);

    // Código HTTP 500 indica que ocurrió un error en el servidor.
    res.status(500).json({
      mensaje: "Error al obtener los tutoriales"
    });
  }
};
