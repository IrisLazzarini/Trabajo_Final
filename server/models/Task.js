import db from '../database/db.js';

class Task {
  // Obtener todas las tareas
  static getAll(callback) {
    const sql = 'SELECT * FROM tasks ORDER BY created_at DESC';
    db.all(sql, [], (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, rows);
      }
    });
  }

  // Obtener una tarea por ID
  static getById(id, callback) {
    const sql = 'SELECT * FROM tasks WHERE id = ?';
    db.get(sql, [id], (err, row) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, row);
      }
    });
  }

  // Crear una nueva tarea
  static create(taskData, callback) {
    const { title, description, priority, tags, due_date } = taskData;
    const sql = 'INSERT INTO tasks (title, description, priority, tags, due_date) VALUES (?, ?, ?, ?, ?)';
    
    db.run(sql, [
      title, 
      description || '', 
      priority || 'media', 
      tags || '', 
      due_date || null
    ], function(err) {
      if (err) {
        callback(err, null);
      } else {
        // Obtener la tarea recién creada con todos sus campos
        Task.getById(this.lastID, callback);
      }
    });
  }

  // Actualizar una tarea
  static update(id, taskData, callback) {
    const { title, description, completed, priority, tags, due_date } = taskData;
    const sql = `
      UPDATE tasks 
      SET title = ?, description = ?, completed = ?, priority = ?, tags = ?, due_date = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    
    db.run(sql, [
      title, 
      description || '', 
      completed ? 1 : 0, 
      priority || 'media', 
      tags || '', 
      due_date || null, 
      id
    ], function(err) {
      if (err) {
        callback(err, null);
      } else {
        // Obtener la tarea actualizada con todos sus campos
        Task.getById(id, callback);
      }
    });
  }

  // Eliminar una tarea
  static delete(id, callback) {
    const sql = 'DELETE FROM tasks WHERE id = ?';
    
    db.run(sql, [id], function(err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { deletedID: id, changes: this.changes });
      }
    });
  }

  // Marcar tarea como completada/pendiente
  static toggleComplete(id, callback) {
    const sql = `
      UPDATE tasks 
      SET completed = NOT completed, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    
    db.run(sql, [id], function(err) {
      if (err) {
        callback(err, null);
      } else {
        Task.getById(id, callback);
      }
    });
  }
}

export default Task;

