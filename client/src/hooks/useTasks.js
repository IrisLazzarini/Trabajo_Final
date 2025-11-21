import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

const API_URL = 'http://localhost:3000/api/tasks';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Obtener todas las tareas
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Error al cargar las tareas');
      const data = await response.json();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError('No se pudieron cargar las tareas');
      toast.error('Error al cargar las tareas');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Cargar tareas al iniciar
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Crear nueva tarea
  const addTask = useCallback(async (taskData) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
      });
      
      if (!response.ok) throw new Error('Error al crear la tarea');
      const newTask = await response.json();
      setTasks(prev => [newTask, ...prev]);
      toast.success('✅ Tarea creada exitosamente');
      return newTask;
    } catch (err) {
      toast.error('❌ Error al crear la tarea');
      console.error('Error:', err);
      throw err;
    }
  }, []);

  // Actualizar tarea
  const updateTask = useCallback(async (id, taskData) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
      });
      
      if (!response.ok) throw new Error('Error al actualizar la tarea');
      const updatedTask = await response.json();
      setTasks(prev => prev.map(task => task.id === id ? { ...task, ...updatedTask } : task));
      toast.success('✅ Tarea actualizada');
      return updatedTask;
    } catch (err) {
      toast.error('❌ Error al actualizar la tarea');
      console.error('Error:', err);
      throw err;
    }
  }, []);

  // Cambiar estado de completado
  const toggleComplete = useCallback(async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}/toggle`, {
        method: 'PATCH',
      });
      
      if (!response.ok) throw new Error('Error al actualizar el estado');
      const updatedTask = await response.json();
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task));
      
      if (updatedTask.completed) {
        toast.success('🎉 Tarea completada');
      } else {
        toast('🔄 Tarea reactivada');
      }
      
      return updatedTask;
    } catch (err) {
      toast.error('❌ Error al actualizar el estado');
      console.error('Error:', err);
      throw err;
    }
  }, []);

  // Eliminar tarea
  const deleteTask = useCallback(async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) throw new Error('Error al eliminar la tarea');
      setTasks(prev => prev.filter(task => task.id !== id));
      toast.success('🗑️ Tarea eliminada');
    } catch (err) {
      toast.error('❌ Error al eliminar la tarea');
      console.error('Error:', err);
      throw err;
    }
  }, []);

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    addTask,
    updateTask,
    toggleComplete,
    deleteTask,
  };
};

