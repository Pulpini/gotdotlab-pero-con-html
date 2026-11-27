
import pool from "../config/database.js";

// POST: recibe los datos del formulario y los guarda en MySQL.
export const guardarConsulta = async (req, res) => {
  try {
    // req.body contiene los datos JSON enviados por React.
    const { nombre, correo, mensaje } = req.body;

    // Validamos que todos los campos estén completos.
    if (!nombre || !correo || !mensaje) {
      return res.status(400).json({
        mensaje: "Todos los campos son obligatorios"
      });
    }

    // Validamos el formato básico del correo electrónico.
    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoCorreo.test(correo)) {
      return res.status(400).json({
        mensaje: "El correo electrónico no tiene un formato válido"
      });
    }

    // Insertamos los datos en la tabla consultas.
    // Los signos ? evitan insertar directamente datos sin parametrizar.
    const sql = `
      INSERT INTO consultas (nombre, correo, mensaje)
      VALUES (?, ?, ?)
    `;

    const [resultado] = await pool.query(sql, [
      nombre.trim(),
      correo.trim(),
      mensaje.trim()
    ]);

    // Respondemos indicando que la consulta se guardó correctamente.
    res.status(201).json({
      mensaje: "Tu consulta fue enviada correctamente",
      id: resultado.insertId
    });

  } catch (error) {
    console.error("Error al guardar la consulta:", error);

    res.status(500).json({
      mensaje: "No fue posible guardar tu consulta"
    });
  }
};
