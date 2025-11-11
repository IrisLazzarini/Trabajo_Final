# Aplicación Lista de Tareas (To-Do)

Proyecto simple con frontend en HTML/CSS/JS (sin frameworks) y backend en Node.js + Express + MongoDB.

Características:
- Agregar tareas
- Editar tareas
- Marcar como completadas / desmarcar
- Eliminar tareas
- Búsqueda por texto y filtro por estado (pendientes/completadas)

## Estructura

- `server/` - Backend (Express + Mongoose)
- `client/` - Frontend estático (HTML, CSS, JS)

## Requisitos

- Node.js (v14+)
- MongoDB (local o Atlas)

## Configuración y ejecución

1. Backend

	- Ir a la carpeta `server`:

```powershell
cd server
```

	- Instalar dependencias:

```powershell
npm install
```

	- Crear un archivo `.env` o usar variables de entorno. Puedes copiar `.env.example` y modificarlo:

```powershell
copy .env.example .env
```

	- Iniciar el servidor (modo desarrollo con nodemon):

```powershell
npm run dev
```

	El servidor escuchará por defecto en `http://localhost:4000`.

2. Frontend

	- Abrir el archivo `client/index.html` en el navegador. (Puedes servirlo con un servidor estático si prefieres.)

	- Por ejemplo, con VSCode Live Server o simplemente arrastrando el archivo al navegador.

## API (endpoints)

- `GET /tasks` - Obtener todas las tareas. Soporta query params: `search` y `status` (`all|pending|completed`).
- `GET /tasks/:id` - Obtener tarea por id.
- `POST /tasks` - Crear tarea. Body JSON: `{ title, description }`.
- `PUT /tasks/:id` - Actualizar título y descripción.
- `PATCH /tasks/:id/toggle` - Alternar estado `completed`.
- `DELETE /tasks/:id` - Eliminar tarea.

## Notas

- Validación básica: `title` es obligatorio.
- Para entorno de producción usa MongoDB Atlas y configura `MONGODB_URI`.

---

Si querés, puedo añadir etiquetas/categorías, autenticación básica o tests automatizados.
