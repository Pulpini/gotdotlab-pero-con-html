
import express from "express";
import { guardarConsulta } from "../controllers/contactoController.js";

// Router encargado de las operaciones del formulario de contacto.
const router = express.Router();

// POST /api/contacto
// Recibe los datos y los envía al controlador para guardarlos.
router.post("/", guardarConsulta);

export default router;
