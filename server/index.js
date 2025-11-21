import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import taskRoutes from './routes/tasks.js';
import db from './database/db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/tasks', taskRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ 
    message: '✅ API de Lista de Tareas funcionando correctamente',
    endpoints: {
      'GET /api/tasks': 'Obtener todas las tareas',
      'GET /api/tasks/:id': 'Obtener una tarea por ID',
      'POST /api/tasks': 'Crear una nueva tarea',
      'PUT /api/tasks/:id': 'Actualizar una tarea',
      'DELETE /api/tasks/:id': 'Eliminar una tarea',
      'PATCH /api/tasks/:id/toggle': 'Cambiar estado completado/pendiente'
    }
  });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Algo salió mal en el servidor' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

// Manejo de cierre graceful
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Error al cerrar la base de datos:', err.message);
    } else {
      console.log('Base de datos cerrada correctamente');
    }
    process.exit(0);
  });
});

