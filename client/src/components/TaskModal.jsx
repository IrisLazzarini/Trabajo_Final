import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TAGS_OPTIONS = ['Trabajo', 'Personal', 'Estudio', 'Hogar', 'Salud', 'Compras'];

function TaskModal({ task, isOpen, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('media');
  const [tags, setTags] = useState([]);
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    if (task) {
      setTitle(task.title || '');
      setDescription(task.description || '');
      setPriority(task.priority || 'media');
      setTags(task.tags ? task.tags.split(',').map(t => t.trim()).filter(Boolean) : []);
      setDueDate(task.due_date ? task.due_date.split('T')[0] : '');
    }
  }, [task]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('El título es requerido');
      return;
    }

    onSave({
      title: title.trim(),
      description: description.trim(),
      priority,
      tags: tags.join(', '),
      due_date: dueDate || null,
      completed: task?.completed || false,
    });
  };

  const toggleTag = (tag) => {
    setTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-content"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: "spring", duration: 0.5 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-header">
            <h2>✏️ Editar Tarea</h2>
            <button className="modal-close" onClick={onClose}>✕</button>
          </div>

          <form onSubmit={handleSubmit} className="modal-form">
            {/* Título */}
            <div className="form-group">
              <label htmlFor="title">Título *</label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="¿Qué necesitas hacer?"
                autoFocus
                required
              />
            </div>

            {/* Descripción */}
            <div className="form-group">
              <label htmlFor="description">Descripción</label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Agrega detalles..."
                rows="3"
              />
            </div>

            {/* Prioridad */}
            <div className="form-group">
              <label>Prioridad</label>
              <div className="priority-buttons">
                {['alta', 'media', 'baja'].map(p => (
                  <motion.button
                    key={p}
                    type="button"
                    className={`priority-btn priority-${p} ${priority === p ? 'active' : ''}`}
                    onClick={() => setPriority(p)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {p === 'alta' && '🔴'}
                    {p === 'media' && '🟡'}
                    {p === 'baja' && '🟢'}
                    <span>{p.charAt(0).toUpperCase() + p.slice(1)}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Etiquetas */}
            <div className="form-group">
              <label>Etiquetas</label>
              <div className="tags-container">
                {TAGS_OPTIONS.map(tag => (
                  <motion.button
                    key={tag}
                    type="button"
                    className={`tag-btn ${tags.includes(tag) ? 'active' : ''}`}
                    onClick={() => toggleTag(tag)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {tags.includes(tag) ? '✓ ' : ''}{tag}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Fecha de vencimiento */}
            <div className="form-group">
              <label htmlFor="dueDate">Fecha de vencimiento</label>
              <input
                id="dueDate"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            {/* Botones */}
            <div className="modal-actions">
              <motion.button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Cancelar
              </motion.button>
              <motion.button
                type="submit"
                className="btn btn-primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Guardar Cambios
              </motion.button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default TaskModal;

