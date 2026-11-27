# GodotLab

**Plataforma educativa para aprender desarrollo de videojuegos con Godot Engine.**

## 1. Descripción del proyecto

GodotLab es una aplicación web que permite consultar tutoriales, explorar recursos y enviar consultas relacionadas con el desarrollo de videojuegos utilizando Godot Engine.

El proyecto utiliza React para la interfaz visual, Node.js y Express para el servidor y MySQL para almacenar la información.

**Repositorio de GitHub:**

[https://github.com/Pulpini/gotdotlab-pero-con-html.git](https://github.com/Pulpini/gotdotlab-pero-con-html.git)

## 2. Tecnologías utilizadas

| Tecnología | ¿Para qué se utiliza? |
|---|---|
| HTML | Estructura de la página web. |
| CSS | Diseño, colores y distribución de los elementos. |
| JavaScript | Lógica y funcionamiento de la aplicación. |
| React | Construcción de la interfaz mediante componentes. |
| Vite | Herramienta para ejecutar y desarrollar React. |
| Node.js | Entorno que permite ejecutar JavaScript en el servidor. |
| Express | Creación de las rutas y la API. |
| MySQL | Almacenamiento de tutoriales y consultas. |
| mysql2 | Conexión entre Node.js y MySQL. |
| dotenv | Lectura de las variables de configuración. |
| CORS | Permite la comunicación entre el frontend y el backend. |

## 3. Estructura del proyecto

Las carpetas principales están organizadas de la siguiente manera:

```text
godotlab/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── server/
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   ├── tutorialesController.js
│   │   └── contactoController.js
│   │
│   ├── routes/
│   │   ├── tutorialesRoutes.js
│   │   └── contactoRoutes.js
│   │
│   └── index.js
│
├── .env
├── .gitignore
├── index.html
├── package.json
└── README.md
```

### ¿Dónde encontrar cada cosa?

**Carpeta `src/` — Frontend**

Contiene los archivos que construyen la parte visual de GodotLab.

- `App.jsx`: componente principal. Actualmente reúne las secciones de la página y contiene la lógica para consultar tutoriales y enviar el formulario.
- `App.css`: estilos específicos de las secciones de la aplicación.
- `index.css`: estilos generales, colores, tipografía y configuración inicial.
- `main.jsx`: punto de entrada de React. Se encarga de iniciar la aplicación y mostrar el componente principal.
- `assets/`: imágenes y otros recursos gráficos.

**Carpeta `server/` — Backend**

Contiene el código encargado de recibir solicitudes, comunicarse con la base de datos y devolver respuestas al frontend.

- `index.js`: archivo principal del servidor Express. Configura el servidor, habilita CORS, recibe datos JSON y registra las rutas de la API.
- `config/database.js`: establece la conexión con MySQL mediante un pool de conexiones.
- `controllers/`: contiene las funciones que ejecutan las operaciones de la aplicación.
- `routes/`: define las direcciones de la API y conecta cada dirección con su controlador.

**Archivo `.env`**

Guarda la configuración privada del proyecto, como los datos de acceso a MySQL y el puerto del servidor.

Este archivo no debe publicarse en GitHub porque contiene información sensible.

**Archivo `package.json`**

Contiene las dependencias instaladas y los comandos necesarios para ejecutar, comprobar y construir el proyecto.

**Archivo `index.html`**

Es el documento HTML inicial donde React monta la aplicación.

**Archivo `README.md`**

Es este documento. Explica el funcionamiento y la organización del proyecto.

## 4. Funcionamiento del frontend

El frontend es la parte que ve y utiliza el visitante.

Está desarrollado con React y contiene las siguientes secciones:

1. **Inicio:** presenta GodotLab y permite acceder a las demás secciones.
2. **Tutoriales:** muestra los tutoriales almacenados en MySQL.
3. **Búsqueda:** permite encontrar tutoriales por título o descripción.
4. **Filtros:** permite filtrar tutoriales por nivel y categoría.
5. **Recursos:** contiene enlaces a documentación y herramientas externas.
6. **Contacto:** permite enviar consultas mediante un formulario.

### Conceptos importantes de React

- `useState`: permite guardar información que puede cambiar, como los tutoriales, los filtros o los datos del formulario.
- `useEffect`: permite ejecutar operaciones cuando se carga la aplicación o cambian determinados estados.
- `fetch()`: permite realizar solicitudes HTTP para comunicarse con la API.
- `map()`: permite recorrer una lista y generar elementos visuales para cada tutorial.

## 5. Funcionamiento del backend

El backend utiliza Node.js y Express para crear una API que comunica React con MySQL.

Una API permite que dos partes de una aplicación intercambien información.

### Rutas disponibles

| Método | Dirección | Función |
|---|---|---|
| GET | `/api` | Comprueba que el servidor funciona. |
| GET | `/api/test-db` | Comprueba la conexión con MySQL. |
| GET | `/api/tutoriales` | Obtiene los tutoriales. |
| POST | `/api/contacto` | Guarda una consulta en MySQL. |

### GET: obtener tutoriales

La dirección:

`/api/tutoriales`

permite consultar los tutoriales almacenados en la base de datos.

También acepta parámetros para buscar y filtrar información:

- `buscar`: busca coincidencias en el título o la descripción.
- `nivel`: filtra por nivel de dificultad.
- `categoria`: filtra por categoría.

Ejemplo:

`/api/tutoriales?nivel=Principiante`

El servidor consulta MySQL y devuelve los resultados en formato JSON.

### POST: enviar una consulta

La dirección:

`/api/contacto`

recibe los datos del formulario mediante el método POST.

Los datos enviados son:

- Nombre.
- Correo electrónico.
- Mensaje.

El controlador valida la información y, si es correcta, la guarda en la tabla `consultas`.

### ¿Qué significan req y res?

En Express:

- `req` significa request (solicitud). Contiene la información que recibe el servidor.
- `res` significa response (respuesta). Permite enviar una respuesta al cliente.

### ¿Qué significa async y await?

Se utilizan para trabajar con operaciones que pueden tardar, como consultar MySQL.

`async` permite declarar una función asíncrona y `await` permite esperar el resultado de una operación antes de continuar.

## 6. Base de datos MySQL

La base de datos utilizada se llama:

`godotlab_db`

Contiene dos tablas principales:

### Tabla `tutoriales`

Almacena la información de los tutoriales.

| Campo | Descripción |
|---|---|
| id | Identificador único. |
| titulo | Nombre del tutorial. |
| descripcion | Explicación del contenido. |
| categoria | Categoría del tutorial. |
| nivel | Dificultad del tutorial. |
| enlace | Dirección externa del tutorial. |

### Tabla `consultas`

Almacena los mensajes enviados desde el formulario de contacto.

| Campo | Descripción |
|---|---|
| id | Identificador único. |
| nombre | Nombre de la persona. |
| correo | Correo electrónico. |
| mensaje | Contenido de la consulta. |

## 7. Configuración del proyecto

### Requisitos

Para ejecutar el proyecto se necesita:

- Node.js y npm.
- MySQL.
- Un editor de código, como Visual Studio Code.

### Instalación

Primero, clonar el repositorio:

```bash
git clone https://github.com/Pulpini/gotdotlab-pero-con-html.git
```

Entrar a la carpeta:

```bash
cd gotdotlab-pero-con-html
```

Instalar las dependencias:

```bash
npm install
```

### Configurar las variables de entorno

Crear un archivo `.env` en la carpeta principal:

```env
PORT=3000
DB_HOST=localhost
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
DB_NAME=godotlab_db
DB_PORT=3306
```

Los valores deben corresponder a la configuración local de MySQL.

### Crear la base de datos

Desde MySQL ejecutar:

```sql
CREATE DATABASE godotlab_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

Después, crear las tablas:

```sql
USE godotlab_db;

CREATE TABLE tutoriales (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    descripcion TEXT NOT NULL,
    categoria VARCHAR(80) NOT NULL,
    nivel VARCHAR(30) NOT NULL,
    enlace VARCHAR(255) NOT NULL
);

CREATE TABLE consultas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100) NOT NULL,
    mensaje TEXT NOT NULL
);
```

Para visualizar tutoriales en la aplicación, también es necesario cargar los registros correspondientes en la tabla `tutoriales`.

## 8. Ejecutar el proyecto

Desde la carpeta principal ejecutar:

```bash
npm run dev:full
```

Este comando inicia simultáneamente el frontend y el backend.

Direcciones locales:

- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- Prueba de conexión con MySQL: http://localhost:3000/api/test-db

Para detener los servidores, utilizar `Ctrl + C` en la Terminal.

### Otros comandos disponibles

```bash
npm run dev
```

Inicia solamente el frontend.

```bash
npm run server
```

Inicia solamente el backend.

```bash
npm run build
```

Genera la versión de producción del frontend.

```bash
npm run lint
```

Revisa el código en busca de problemas detectables por ESLint.

## 9. Seguridad y buenas prácticas

- No publicar el archivo `.env`.
- No compartir contraseñas de MySQL.
- Utilizar consultas SQL parametrizadas para evitar insertar directamente datos del usuario en las consultas.
- Validar los datos recibidos desde los formularios.
- Mantener separado el frontend del backend.
- Organizar la interfaz mediante componentes de React para facilitar su mantenimiento.

## 10. Autor y repositorio

**Proyecto:** GodotLab

**Repositorio:**  
https://github.com/Pulpini/gotdotlab-pero-con-html.git

**Objetivo:** ofrecer un espacio de aprendizaje con tutoriales y recursos para personas interesadas en desarrollar videojuegos utilizando Godot Engine.