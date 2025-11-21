import express from 'express';
import Task from '../models/Task.js';

const router = express.Router();

// Obtener todas las tareas
router.get('/', (req, res) => {
  Task.getAll((err, tasks) => {
    if (err) {
      res.status(500).json({ error: 'Error al obtener las tareas' });
    } else {
      res.json(tasks);
    }
  });
});

// Obtener una tarea por ID
router.get('/:id', (req, res) => {
  const { id } = req.params;
  
  Task.getById(id, (err, task) => {
    if (err) {
      res.status(500).json({ error: 'Error al obtener la tarea' });
    } else if (!task) {
      res.status(404).json({ error: 'Tarea no encontrada' });
    } else {
      res.json(task);
    }
  });
});

// Crear una nueva tarea
router.post('/', (req, res) => {
  const { title, description, priority, tags, due_date } = req.body;
  
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'El título es requerido' });
  }
  
  const taskData = { 
    title: title.trim(), 
    description: description || '',
    priority: priority || 'media',
    tags: tags || '',
    due_date: due_date || null
  };
  
  Task.create(taskData, (err, task) => {
    if (err) {
      res.status(500).json({ error: 'Error al crear la tarea' });
    } else {
      res.status(201).json(task);
    }
  });
});

// Actualizar una tarea
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, completed, priority, tags, due_date } = req.body;
  
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'El título es requerido' });
  }
  
  const taskData = {
    title: title.trim(),
    description: description || '',
    completed: completed || false,
    priority: priority || 'media',
    tags: tags || '',
    due_date: due_date || null
  };
  
  Task.update(id, taskData, (err, task) => {
    if (err) {
      res.status(500).json({ error: 'Error al actualizar la tarea' });
    } else {
      res.json(task);
    }
  });
});

// Eliminar una tarea
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  
  Task.delete(id, (err, result) => {
    if (err) {
      res.status(500).json({ error: 'Error al eliminar la tarea' });
    } else if (result.changes === 0) {
      res.status(404).json({ error: 'Tarea no encontrada' });
    } else {
      res.json({ message: 'Tarea eliminada exitosamente', id: result.deletedID });
    }
  });
});

// Marcar tarea como completada/pendiente
router.patch('/:id/toggle', (req, res) => {
  const { id } = req.params;
  
  Task.toggleComplete(id, (err, task) => {
    if (err) {
      res.status(500).json({ error: 'Error al actualizar el estado de la tarea' });
    } else if (!task) {
      res.status(404).json({ error: 'Tarea no encontrada' });
    } else {
      res.json(task);
    }
  });
});

export default router;

