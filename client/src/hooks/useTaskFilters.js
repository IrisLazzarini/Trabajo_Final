import { useState, useMemo } from 'react';

export const useTaskFilters = (tasks) => {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [selectedTag, setSelectedTag] = useState('all');

  // Obtener todas las etiquetas únicas
  const allTags = useMemo(() => {
    const tagsSet = new Set();
    tasks.forEach(task => {
      if (task.tags) {
        task.tags.split(',').forEach(tag => {
          const trimmed = tag.trim();
          if (trimmed) tagsSet.add(trimmed);
        });
      }
    });
    return Array.from(tagsSet);
  }, [tasks]);

  // Filtrar tareas
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      // Filtro por estado (completado/pendiente)
      if (filter === 'completed' && !task.completed) return false;
      if (filter === 'pending' && task.completed) return false;

      // Filtro por búsqueda
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchTitle = task.title?.toLowerCase().includes(query);
        const matchDescription = task.description?.toLowerCase().includes(query);
        if (!matchTitle && !matchDescription) return false;
      }

      // Filtro por prioridad
      if (selectedPriority !== 'all' && task.priority !== selectedPriority) {
        return false;
      }

      // Filtro por etiqueta
      if (selectedTag !== 'all') {
        const taskTags = task.tags ? task.tags.split(',').map(t => t.trim()) : [];
        if (!taskTags.includes(selectedTag)) return false;
      }

      return true;
    });
  }, [tasks, filter, searchQuery, selectedPriority, selectedTag]);

  // Estadísticas
  const stats = useMemo(() => {
    const now = new Date();
    
    return {
      total: tasks.length,
      completed: tasks.filter(task => task.completed).length,
      pending: tasks.filter(task => !task.completed).length,
      high: tasks.filter(task => task.priority === 'alta' && !task.completed).length,
      medium: tasks.filter(task => task.priority === 'media' && !task.completed).length,
      low: tasks.filter(task => task.priority === 'baja' && !task.completed).length,
      overdue: tasks.filter(task => {
        if (task.completed || !task.due_date) return false;
        return new Date(task.due_date) < now;
      }).length,
      dueSoon: tasks.filter(task => {
        if (task.completed || !task.due_date) return false;
        const dueDate = new Date(task.due_date);
        const tomorrow = new Date(now);
        tomorrow.setDate(tomorrow.getDate() + 1);
        return dueDate <= tomorrow && dueDate >= now;
      }).length,
    };
  }, [tasks]);

  return {
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    selectedPriority,
    setSelectedPriority,
    selectedTag,
    setSelectedTag,
    filteredTasks,
    allTags,
    stats,
  };
};

