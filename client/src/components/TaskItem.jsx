import { useState } from 'react';
import { motion } from 'framer-motion';
import TaskModal from './TaskModal';

function TaskItem({ task, onToggleComplete, onUpdate, onDelete }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSave = (updatedData) => {
    onUpdate(task.id, updatedData);
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
      onDelete(task.id);
    }
  };

  // Calcular si está vencida o próxima a vencer
  const getDueStatus = () => {
    if (!task.due_date || task.completed) return null;
    
    const now = new Date();
    const dueDate = new Date(task.due_date);
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (dueDate < now) return 'overdue';
    if (dueDate <= tomorrow) return 'due-soon';
    return null;
  };

  const dueStatus = getDueStatus();

  const getPriorityColor = () => {
    switch (task.priority) {
      case 'alta': return '#ef4444';
      case 'media': return '#f59e0b';
      case 'baja': return '#10b981';
      default: return '#6b7280';
    }
  };

  const formatDueDate = (date) => {
    if (!date) return null;
    return new Date(date).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
    });
  };

  return (
    <>
      <motion.div 
        className={`task-item ${task.completed ? 'completed' : ''} ${dueStatus || ''}`}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        transition={{ duration: 0.3 }}
        layout
        style={{ borderLeftColor: getPriorityColor(), borderLeftWidth: '4px', borderLeftStyle: 'solid' }}
      >
        {/* Checkbox */}
        <motion.div 
          className="task-checkbox"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggleComplete(task.id)}
            id={`task-${task.id}`}
          />
          <label htmlFor={`task-${task.id}`}></label>
        </motion.div>

        {/* Content */}
        <div className="task-content">
          <div className="task-header">
            <h3 className="task-title">{task.title}</h3>
            
            {/* Badges */}
            <div className="task-badges">
              {/* Prioridad */}
              <span className={`priority-badge priority-${task.priority}`}>
                {task.priority === 'alta' && '🔴'}
                {task.priority === 'media' && '🟡'}
                {task.priority === 'baja' && '🟢'}
              </span>

              {/* Estado de vencimiento */}
              {dueStatus === 'overdue' && (
                <motion.span 
                  className="due-badge overdue"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring" }}
                >
                  ⚠️ Vencida
                </motion.span>
              )}
              {dueStatus === 'due-soon' && (
                <motion.span 
                  className="due-badge due-soon"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring" }}
                >
                  ⏰ Urgente
                </motion.span>
              )}
            </div>
          </div>

          {task.description && (
            <p className="task-description">{task.description}</p>
          )}

          {/* Footer info */}
          <div className="task-footer">
            {/* Etiquetas */}
            {task.tags && (
              <div className="task-tags">
                {task.tags.split(',').map((tag, index) => (
                  <span key={index} className="task-tag">
                    {tag.trim()}
                  </span>
                ))}
              </div>
            )}

            <div className="task-meta">
              {/* Fecha de vencimiento */}
              {task.due_date && !task.completed && (
                <span className="task-due-date">
                  📅 {formatDueDate(task.due_date)}
                </span>
              )}
              
              {/* Fecha de creación */}
              <span className="task-date">
                {new Date(task.created_at).toLocaleDateString('es-ES', {
                  day: 'numeric',
                  month: 'short',
                })}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="task-actions">
          <motion.button
            className="btn-icon edit"
            onClick={() => setIsModalOpen(true)}
            title="Editar tarea"
            aria-label="Editar tarea"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            ✏️
          </motion.button>
          <motion.button
            className="btn-icon delete"
            onClick={handleDelete}
            title="Eliminar tarea"
            aria-label="Eliminar tarea"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            🗑️
          </motion.button>
        </div>
      </motion.div>

      {/* Modal de edición */}
      <TaskModal
        task={task}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
      />
    </>
  );
}

export default TaskItem;

