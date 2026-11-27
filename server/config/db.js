
// ==========================================
// CONEXIÓN A LA BASE DE DATOS GODOTLAB
// Archivo: server/config/db.js
// ==========================================

// Importamos mysql2 para trabajar con MySQL.
const mysql = require("mysql2/promise");

// Importamos dotenv para leer las variables del archivo .env.
require("dotenv").config();

// Creamos un grupo de conexiones (pool).
// Esto permite reutilizar conexiones a MySQL sin abrir una nueva
// cada vez que alguien realiza una solicitud a nuestra API.
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Exportamos la conexión para que los controladores puedan utilizarla.
// Por ejemplo: tutorialesController.js importará este archivo.
module.exports = db;
