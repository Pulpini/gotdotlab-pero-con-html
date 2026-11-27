
// ============================================
// GODOTLAB - CONEXIÓN A MYSQL
// ============================================

// Importamos mysql2 para trabajar con MySQL.
import mysql from "mysql2/promise";

// Importamos dotenv para acceder a las variables del archivo .env.
import dotenv from "dotenv";

// Cargamos las variables de entorno.
dotenv.config();

// ============================================
// CONFIGURACIÓN DE LA CONEXIÓN
// ============================================

// Creamos un pool de conexiones.
// Un pool permite reutilizar conexiones a MySQL sin abrir
// una conexión nueva para cada solicitud de la API.
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT) || 3306,

    // Configuraciones para administrar las conexiones.
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// ============================================
// EXPORTAR LA CONEXIÓN
// ============================================

// Exportamos el pool para que los controladores
// puedan realizar consultas SQL.
export default pool;
