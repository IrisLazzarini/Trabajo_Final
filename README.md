# 📝 Lista de Tareas Pro (To-Do List)

Una aplicación web **profesional y completa** para gestionar tareas, desarrollada con React y Node.js usando SQLite como base de datos. Incluye funcionalidades avanzadas como prioridades, etiquetas, fechas de vencimiento, búsqueda en tiempo real y animaciones profesionales con Framer Motion.

## 📋 Descripción del Proyecto

Esta aplicación permite a los usuarios gestionar sus tareas de manera eficiente con las siguientes funcionalidades:

### ✨ Funcionalidades Básicas
- ✅ Crear nuevas tareas con título y descripción
- 📝 Editar tareas con modal profesional
- ✓ Marcar tareas como completadas con animaciones
- 🗑️ Eliminar tareas con confirmación y feedback visual
- 💾 Persistencia de datos con SQLite

### 🚀 Funcionalidades Avanzadas (NUEVAS)
- 🎯 **Prioridades**: Alta (🔴), Media (🟡), Baja (🟢) con visualización por colores
- 🏷️ **Etiquetas**: Trabajo, Personal, Estudio, Hogar, Salud, Compras (multi-selección)
- 📅 **Fechas de Vencimiento**: Con alertas automáticas para tareas vencidas y urgentes
- 🔍 **Búsqueda en Tiempo Real**: Busca instantáneamente en títulos y descripciones
- 🔔 **Notificaciones Toast**: Feedback visual elegante para todas las acciones
- 📊 **Estadísticas Avanzadas**: Por estado, prioridad y vencimiento con animaciones
- 🎨 **Animaciones Profesionales**: Framer Motion en todas las interacciones
- 🎯 **Filtros Múltiples**: Por estado, prioridad y etiquetas (combinables entre sí)
- 📝 **Modal de Edición**: Interfaz profesional con blur effect y validación
- ⚡ **Custom Hooks**: Código limpio y mantenible con separación de lógica

## 🌟 ¿Por Qué Esta App Es Especial?

| Característica | Antes | Ahora Pro ✨ |
|---------------|-------|--------------|
| **Animaciones** | CSS básico | Framer Motion profesional |
| **Notificaciones** | Alert nativo | Toast elegantes y animados |
| **Edición** | Inline simple | Modal completo con blur |
| **Filtros** | 3 básicos | 9+ combinables |
| **Búsqueda** | ❌ No | ✅ Tiempo real |
| **Prioridades** | ❌ No | ✅ 3 niveles visuales |
| **Etiquetas** | ❌ No | ✅ 6 categorías |
| **Vencimientos** | ❌ No | ✅ Con alertas automáticas |
| **Estadísticas** | 3 básicas | 6+ avanzadas |
| **Código** | Monolítico | Custom hooks modulares |

## ⚡ Quick Start

```bash
# 1. Backend
cd server
npm install
npm start      # Corre en http://localhost:3000

# 2. Frontend (en otra terminal)
cd client
npm install
npm run dev    # Corre en http://localhost:5173
```

**¡Listo!** Abre `http://localhost:5173` en tu navegador 🚀

📖 Para instrucciones detalladas, consulta [COMO_EJECUTAR.md](./COMO_EJECUTAR.md)

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **SQLite3** - Base de datos relacional
- **CORS** - Manejo de peticiones cross-origin
- **dotenv** - Variables de entorno

### Frontend
- **React 18** - Biblioteca de interfaz de usuario
- **Vite** - Herramienta de construcción moderna
- **Framer Motion** - Animaciones fluidas y profesionales ✨ NUEVO
- **React Hot Toast** - Notificaciones elegantes ✨ NUEVO
- **CSS3** - Estilos modernos con glassmorphism y gradientes
- **Custom Hooks** - Separación de lógica (useTasks, useTaskFilters)

## 📁 Estructura del Proyecto

```
iMwBI/
├── server/                      # Backend
│   ├── database/
│   │   └── db.js               # Configuración de SQLite
│   ├── models/
│   │   └── Task.js             # Modelo de datos (con prioridad, tags, due_date)
│   ├── routes/
│   │   └── tasks.js            # Rutas de la API REST
│   ├── index.js                # Servidor Express
│   ├── package.json
│   └── .env                    # Variables de entorno
│
└── client/                     # Frontend
    ├── src/
    │   ├── components/
    │   │   ├── TaskForm.jsx    # Formulario con prioridades, tags y fecha
    │   │   ├── TaskItem.jsx    # Item de tarea con badges y estados
    │   │   ├── TaskList.jsx    # Lista animada de tareas
    │   │   ├── TaskModal.jsx   # ✨ Modal profesional de edición
    │   │   └── SearchBar.jsx   # ✨ Buscador en tiempo real
    │   ├── hooks/
    │   │   ├── useTasks.js     # ✨ Hook para lógica de API y datos
    │   │   └── useTaskFilters.js # ✨ Hook para filtrado y estadísticas
    │   ├── App.jsx             # Componente principal mejorado
    │   ├── main.jsx
    │   └── styles.css          # Estilos premium con animaciones
    ├── index.html
    ├── vite.config.js
    └── package.json
```

**Archivos con ✨ son nuevos o significativamente mejorados**

## 🚀 Instalación y Configuración

### Requisitos Previos
- Node.js (versión 16 o superior)
- npm o yarn

### 1. Clonar el Repositorio
```bash
git clone <url-del-repositorio>
cd iMwBI
```

### 2. Configurar el Backend

```bash
# Navegar a la carpeta del servidor
cd server

# Instalar dependencias
npm install

# El archivo .env ya está configurado con:
# PORT=3000
# DATABASE_PATH=./database.sqlite

# Iniciar el servidor
npm start

# O en modo desarrollo con nodemon
npm run dev
```

El servidor estará corriendo en `http://localhost:3000`

### 3. Configurar el Frontend

```bash
# En otra terminal, navegar a la carpeta del cliente
cd client

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm run dev
```

El frontend estará disponible en `http://localhost:5173`

## 🔌 API Endpoints

### Tareas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/tasks` | Obtener todas las tareas |
| GET | `/api/tasks/:id` | Obtener una tarea específica |
| POST | `/api/tasks` | Crear una nueva tarea |
| PUT | `/api/tasks/:id` | Actualizar una tarea |
| DELETE | `/api/tasks/:id` | Eliminar una tarea |
| PATCH | `/api/tasks/:id/toggle` | Cambiar estado completado/pendiente |

### Ejemplo de Petición (Crear Tarea)

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Comprar leche",
    "description": "Ir al supermercado antes de las 6pm",
    "priority": "alta",
    "tags": "Hogar, Compras",
    "due_date": "2025-11-25"
  }'
```

**Campos disponibles:**
- `title` (requerido): Título de la tarea
- `description` (opcional): Descripción detallada
- `priority` (opcional): "alta", "media" o "baja" (default: "media")
- `tags` (opcional): Etiquetas separadas por comas
- `due_date` (opcional): Fecha de vencimiento en formato ISO (YYYY-MM-DD)

## 📊 Modelo de Datos

### Tabla: tasks

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | INTEGER | ID único (auto-incremental) |
| title | TEXT | Título de la tarea (requerido) |
| description | TEXT | Descripción detallada (opcional) |
| completed | INTEGER | Estado: 0 = pendiente, 1 = completada |
| **priority** ✨ | TEXT | Prioridad: "alta", "media", "baja" (default: "media") |
| **tags** ✨ | TEXT | Etiquetas separadas por comas (opcional) |
| **due_date** ✨ | DATETIME | Fecha de vencimiento (opcional) |
| created_at | DATETIME | Fecha de creación |
| updated_at | DATETIME | Fecha de última actualización |

**Campos con ✨ son nuevos**

## ✨ Características de la Interfaz

### 🎯 Gestión Avanzada de Tareas

#### Prioridades
- **3 Niveles**: Alta 🔴, Media 🟡, Baja 🟢
- **Visualización**: Borde de color en cada tarea según prioridad
- **Filtrado**: Filtra tareas por nivel de prioridad
- **Estadísticas**: Contador de tareas de alta prioridad

#### Etiquetas
- **6 Categorías Predefinidas**: Trabajo, Personal, Estudio, Hogar, Salud, Compras
- **Multi-Selección**: Asigna múltiples etiquetas a una tarea
- **Badges Visuales**: Visualización elegante en cada tarea
- **Filtrado Dinámico**: Filtra por cualquier etiqueta

#### Fechas de Vencimiento
- **Date Picker Integrado**: Selección fácil de fechas
- **Alertas Automáticas**: 
  - ⚠️ Badge "Vencida" para tareas pasadas
  - ⏰ Badge "Urgente" para tareas de hoy/mañana
- **Notificaciones Globales**: Contador de tareas vencidas y urgentes
- **Animación de Pulso**: En tareas vencidas para llamar la atención

#### Búsqueda Inteligente
- **Tiempo Real**: Resultados instantáneos mientras escribes
- **Multi-Campo**: Busca en títulos y descripciones
- **Case-Insensitive**: No importan mayúsculas/minúsculas
- **Limpieza Rápida**: Botón X animado para limpiar búsqueda

### 🎨 Diseño Profesional Premium
- **Glassmorphism**: Efectos de vidrio esmerilado con backdrop-filter
- **Gradientes Modernos**: Paleta de colores vibrante y profesional
- **Tipografía Premium**: Fuente Poppins de Google Fonts
- **Sistema de Sombras**: 5 niveles de profundidad para elementos
- **Animaciones con Framer Motion**: 
  - Entrada suave de elementos
  - Hover y tap effects
  - Transiciones entre estados
  - Animaciones de lista (stagger)

### 🚀 Experiencia de Usuario

#### Notificaciones Toast
- ✅ Tarea creada exitosamente
- ✅ Tarea actualizada
- 🎉 Tarea completada
- 🔄 Tarea reactivada
- 🗑️ Tarea eliminada
- ❌ Mensajes de error claros

#### Modal de Edición Profesional
- Overlay con blur effect
- Formulario completo con todos los campos
- Animaciones de entrada/salida
- Click fuera para cerrar
- Validación en tiempo real

#### Estados Visuales Mejorados
- **Hover**: Elevación y cambio de escala
- **Active**: Feedback inmediato al presionar
- **Focus**: Outline personalizado con colores del tema
- **Disabled**: Estados claros y accesibles

### 📊 Estadísticas Avanzadas
- **Básicas**: Total, Pendientes, Completadas
- **Por Prioridad**: Contador de tareas de alta prioridad
- **Por Vencimiento**: Vencidas y urgentes
- **Animadas**: Hover effects en cada tarjeta

### 🎯 Sistema de Filtros Múltiples

#### Filtros por Estado
- Todas las tareas
- Solo pendientes
- Solo completadas

#### Filtros por Prioridad
- Todas las prioridades
- Alta prioridad
- Media prioridad
- Baja prioridad

#### Filtros por Etiqueta
- Todas las etiquetas
- Filtrado individual por cada etiqueta
- **Combinables**: Aplica múltiples filtros simultáneamente

### 🛠️ Características Técnicas
- **Custom Hooks**: Separación de lógica (useTasks, useTaskFilters)
- **Animaciones GPU**: Uso de transform y opacity para performance
- **Optimización con useMemo/useCallback**: Cálculos eficientes
- **Mobile First**: Diseño optimizado para móviles primero
- **3 Breakpoints Responsive**: 768px, 640px, 480px
- **Scrollbar Personalizado**: Diseño coherente con la aplicación
- **Accesibilidad**: ARIA labels, focus visible, alto contraste

### 📱 Responsive y Adaptable
- **Desktop**: Layout completo con todas las funcionalidades
- **Tablet**: Optimización de espacios y botones
- **Mobile**: Layout vertical, botones táctiles grandes
- **Touch-Friendly**: Mínimo 44px en elementos interactivos

📄 **Documentación completa:**
- [DESIGN_IMPROVEMENTS.md](./DESIGN_IMPROVEMENTS.md) - Detalles de diseño
- [MEJORAS_IMPLEMENTADAS.md](./MEJORAS_IMPLEMENTADAS.md) - Todas las mejoras funcionales

## 🎨 Personalización

### Colores

Los colores principales se pueden modificar en `client/src/styles.css`:

```css
:root {
  --primary: #6366f1;
  --primary-dark: #4f46e5;
  --success: #10b981;
  --danger: #ef4444;
  /* ... más variables */
}
```

## 🧪 Pruebas y Uso

Para probar la aplicación:

1. Inicia el servidor backend (`cd server && npm start`)
2. Inicia el cliente frontend (`cd client && npm run dev`)
3. Abre `http://localhost:5173` en tu navegador

### 🎯 Funcionalidades para Probar

#### Creación de Tareas Completas
1. Click en el input principal
2. Escribe un título (el formulario se expande con animación)
3. (Opcional) Agrega descripción
4. Selecciona prioridad: 🔴 Alta, 🟡 Media o 🟢 Baja
5. Selecciona una o más etiquetas
6. (Opcional) Elige fecha de vencimiento
7. Click "Agregar Tarea" → ¡Toast de confirmación! 🎉

#### Búsqueda en Tiempo Real
1. Usa el buscador con icono 🔍
2. Escribe cualquier palabra
3. Los resultados se filtran instantáneamente
4. Click en X para limpiar

#### Filtrado Múltiple
1. Filtra por estado: Todas / Pendientes / Completadas
2. Filtra por prioridad: 🔴 Alta / 🟡 Media / 🟢 Baja
3. Filtra por etiquetas disponibles
4. **Combina filtros** para resultados precisos

#### Edición Profesional
1. Click en ✏️ de cualquier tarea
2. Se abre modal animado
3. Edita todos los campos
4. Guarda → ¡Toast de confirmación! ✅

#### Gestión de Estado
1. Click en checkbox para completar
2. Animación de rotación + checkmark
3. Toast de confirmación
4. La tarea se marca visualmente

#### Eliminar con Feedback
1. Click en 🗑️ 
2. Confirmación de seguridad
3. Animación de salida
4. Toast de confirmación

#### Alertas de Vencimiento
1. Crea tarea con fecha de hoy → Badge "⏰ Urgente"
2. Crea tarea con fecha pasada → Badge "⚠️ Vencida" (con pulso)
3. Observa alertas globales arriba

#### Estadísticas Dinámicas
1. Observa contadores que se actualizan en tiempo real
2. Hover sobre tarjetas para ver animación
3. Contador de alta prioridad destacado

## 📝 Scripts Disponibles

### Backend (server/)
```bash
npm start       # Iniciar servidor
npm run dev     # Iniciar con nodemon (auto-reload)
```

### Frontend (client/)
```bash
npm run dev     # Iniciar servidor de desarrollo
npm run build   # Construir para producción
npm run preview # Vista previa de la build
```

## 🔧 Solución de Problemas

### El servidor no inicia
- Verifica que el puerto 3000 no esté en uso
- Asegúrate de haber instalado todas las dependencias

### La base de datos no se crea
- Verifica los permisos de escritura en la carpeta `server/`
- La base de datos se crea automáticamente al iniciar el servidor

### Error de CORS
- Asegúrate de que el backend esté configurado con CORS habilitado
- Verifica que las URLs en `App.jsx` coincidan con tu servidor

## 🎯 Mejoras Implementadas (Versión Pro)

Esta aplicación ha sido mejorada significativamente para convertirla en una **herramienta profesional** de gestión de tareas:

### 📦 Nuevas Dependencias
```json
{
  "framer-motion": "^10.x",    // Animaciones profesionales
  "react-hot-toast": "^2.x"    // Notificaciones elegantes
}
```

### 🗄️ Base de Datos Extendida
3 nuevas columnas agregadas:
- `priority` (TEXT) - Nivel de prioridad
- `tags` (TEXT) - Etiquetas separadas por comas
- `due_date` (DATETIME) - Fecha de vencimiento

### 📁 Nuevos Archivos
- `hooks/useTasks.js` - Lógica de datos y API
- `hooks/useTaskFilters.js` - Filtrado y estadísticas
- `components/SearchBar.jsx` - Búsqueda en tiempo real
- `components/TaskModal.jsx` - Modal profesional de edición

### 🔄 Archivos Mejorados
- `App.jsx` - Código más limpio con hooks
- `TaskForm.jsx` - Formulario expandido con nuevos campos
- `TaskItem.jsx` - Visualización mejorada con badges
- `TaskList.jsx` - Animaciones de entrada/salida
- `styles.css` - +600 líneas de estilos nuevos

### 📊 Estadísticas de Mejoras
- **Animaciones**: 15+ micro-animaciones con Framer Motion
- **Filtros**: De 3 a 9+ filtros combinables
- **Notificaciones**: 7 tipos de toast messages
- **Componentes**: 2 nuevos + 4 mejorados
- **Hooks personalizados**: 2 para separación de lógica
- **Líneas de código**: ~1000 líneas nuevas/mejoradas

## 👥 Desarrollo en Grupo

Este proyecto fue desarrollado como trabajo final. Los miembros del equipo pueden trabajar en diferentes características:

- **Backend**: Mejoras en la API, validaciones, nuevos endpoints
- **Frontend**: Mejoras en la UI/UX, nuevos componentes, animaciones
- **Base de Datos**: Optimizaciones, nuevas tablas, relaciones
- **Diseño**: Personalización de colores, tipografías, layouts
- **Funcionalidades**: Recordatorios, categorías personalizadas, exportar tareas

## 📄 Licencia

Este proyecto es para fines educativos.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 🎉 Características Destacadas

✨ **Animaciones Profesionales** - Framer Motion en cada interacción  
🎯 **Gestión Avanzada** - Prioridades, etiquetas y fechas de vencimiento  
🔍 **Búsqueda Inteligente** - Encuentra tareas al instante  
🔔 **Notificaciones Elegantes** - Feedback visual para cada acción  
📊 **Estadísticas en Tiempo Real** - Visualiza tu productividad  
🎨 **Diseño Premium** - Glassmorphism y gradientes modernos  
📱 **Totalmente Responsive** - Perfecto en cualquier dispositivo  
⚡ **Alto Performance** - Optimizado con custom hooks y memoization  
♿ **Accesible** - ARIA labels y navegación por teclado  
🧹 **Código Limpio** - Separación de lógica y componentes modulares  

## 📚 Documentación Adicional

- 📄 [COMO_EJECUTAR.md](./COMO_EJECUTAR.md) - Guía paso a paso para ejecutar la app
- 🎨 [DESIGN_IMPROVEMENTS.md](./DESIGN_IMPROVEMENTS.md) - Detalles del diseño profesional
- 🚀 [MEJORAS_IMPLEMENTADAS.md](./MEJORAS_IMPLEMENTADAS.md) - Todas las mejoras funcionales

## 🌟 Versión

**Versión 2.0 Pro** - Noviembre 2025

Desarrollado con ❤️ para el curso de Desarrollo Web  
**De una simple To-Do List a una herramienta profesional de gestión de tareas** 🚀

