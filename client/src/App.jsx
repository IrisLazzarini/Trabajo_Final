import { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import SearchBar from './components/SearchBar';
import { useTasks } from './hooks/useTasks';
import { useTaskFilters } from './hooks/useTaskFilters';

function App() {
  const { tasks, loading, addTask, updateTask, toggleComplete, deleteTask } = useTasks();
  const {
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
  } = useTaskFilters(tasks);


  if (loading) {
    return (
      <div className="app">
        <motion.div 
          className="loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div 
            className="spinner"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <p>Cargando tareas...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="app">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
            borderRadius: '10px',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />

      <div className="container">
        <motion.header 
          className="header"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>✨ Mi Lista de Tareas</h1>
          <p className="subtitle">Organiza tu día de manera eficiente y productiva</p>
        </motion.header>

        <TaskForm onSubmit={addTask} />

        {/* Buscador */}
        <SearchBar 
          value={searchQuery}
          onChange={setSearchQuery}
        />

        {/* Estadísticas Mejoradas */}
        <motion.div 
          className="stats"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div 
            className="stat-card"
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <span className="stat-value">{stats.total}</span>
            <span className="stat-label">Total</span>
          </motion.div>
          <motion.div 
            className="stat-card"
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <span className="stat-value">{stats.pending}</span>
            <span className="stat-label">Pendientes</span>
          </motion.div>
          <motion.div 
            className="stat-card"
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <span className="stat-value">{stats.completed}</span>
            <span className="stat-label">Completadas</span>
          </motion.div>
          <motion.div 
            className="stat-card stat-priority"
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <span className="stat-value">🔴 {stats.high}</span>
            <span className="stat-label">Alta Prioridad</span>
          </motion.div>
        </motion.div>

        {/* Filtros Mejorados */}
        <motion.div 
          className="filters-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {/* Filtros de estado */}
          <div className="filters">
            <motion.button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Todas ({tasks.length})
            </motion.button>
            <motion.button 
              className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
              onClick={() => setFilter('pending')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Pendientes ({stats.pending})
            </motion.button>
            <motion.button 
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Completadas ({stats.completed})
            </motion.button>
          </div>

          {/* Filtros de prioridad */}
          <div className="filters priority-filters">
            <span className="filter-label">Prioridad:</span>
            <motion.button 
              className={`filter-btn filter-small ${selectedPriority === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedPriority('all')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Todas
            </motion.button>
            <motion.button 
              className={`filter-btn filter-small priority-alta ${selectedPriority === 'alta' ? 'active' : ''}`}
              onClick={() => setSelectedPriority('alta')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🔴 Alta
            </motion.button>
            <motion.button 
              className={`filter-btn filter-small priority-media ${selectedPriority === 'media' ? 'active' : ''}`}
              onClick={() => setSelectedPriority('media')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🟡 Media
            </motion.button>
            <motion.button 
              className={`filter-btn filter-small priority-baja ${selectedPriority === 'baja' ? 'active' : ''}`}
              onClick={() => setSelectedPriority('baja')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🟢 Baja
            </motion.button>
          </div>

          {/* Filtros de etiquetas */}
          {allTags.length > 0 && (
            <div className="filters tag-filters">
              <span className="filter-label">Etiquetas:</span>
              <motion.button 
                className={`filter-btn filter-small ${selectedTag === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedTag('all')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Todas
              </motion.button>
              {allTags.map(tag => (
                <motion.button 
                  key={tag}
                  className={`filter-btn filter-small ${selectedTag === tag ? 'active' : ''}`}
                  onClick={() => setSelectedTag(tag)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tag}
                </motion.button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Alertas de vencimiento */}
        {stats.overdue > 0 && (
          <motion.div 
            className="alert alert-danger"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            ⚠️ Tienes {stats.overdue} tarea{stats.overdue > 1 ? 's' : ''} vencida{stats.overdue > 1 ? 's' : ''}
          </motion.div>
        )}
        {stats.dueSoon > 0 && (
          <motion.div 
            className="alert alert-warning"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            ⏰ Tienes {stats.dueSoon} tarea{stats.dueSoon > 1 ? 's' : ''} que vence{stats.dueSoon > 1 ? 'n' : ''} pronto
          </motion.div>
        )}

        <TaskList
          tasks={filteredTasks}
          onToggleComplete={toggleComplete}
          onUpdate={updateTask}
          onDelete={deleteTask}
        />
      </div>
    </div>
  );
}

export default App;

