import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TAGS_OPTIONS = ['Trabajo', 'Personal', 'Estudio', 'Hogar', 'Salud', 'Compras'];

function TaskForm({ onSubmit }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('media');
  const [tags, setTags] = useState([]);
  const [dueDate, setDueDate] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (title.trim() === '') {
      alert('Por favor, ingresa un título para la tarea');
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      tags: tags.join(', '),
      due_date: dueDate || null,
    });

    // Limpiar formulario
    setTitle('');
    setDescription('');
    setPriority('media');
    setTags([]);
    setDueDate('');
    setIsExpanded(false);
  };

  const toggleTag = (tag) => {
    setTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  return (
    <motion.form 
      className="task-form" 
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="form-header">
        <input
          type="text"
          className="task-input"
          placeholder="✍️ ¿Qué necesitas hacer hoy?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setIsExpanded(true)}
        />
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            className="form-expanded"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <textarea
              className="task-textarea"
              placeholder="📝 Agrega una descripción detallada (opcional)..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="3"
            />

            {/* Prioridad */}
            <div className="form-field">
              <label className="form-label">Prioridad</label>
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
            <div className="form-field">
              <label className="form-label">Etiquetas</label>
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
            <div className="form-field">
              <label className="form-label" htmlFor="dueDate">📅 Fecha de vencimiento (opcional)</label>
              <input
                id="dueDate"
                type="date"
                className="task-input date-input"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="form-actions">
              <motion.button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => {
                  setIsExpanded(false);
                  setTitle('');
                  setDescription('');
                  setPriority('media');
                  setTags([]);
                  setDueDate('');
                }}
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
                ➕ Agregar Tarea
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.form>
  );
}

export default TaskForm;

