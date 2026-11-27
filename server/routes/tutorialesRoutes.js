
import express from "express";
import { obtenerTutoriales } from "../controllers/tutorialesController.js";

// Creamos un router para organizar las rutas de tutoriales.
const router = express.Router();

// GET /api/tutoriales
// Cuando alguien visite esta dirección, ejecutamos el controlador.
router.get("/", obtenerTutoriales);

export default router;
