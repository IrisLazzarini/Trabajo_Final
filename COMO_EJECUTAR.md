# 🚀 Guía de Ejecución - Lista de Tareas

Esta guía te explica paso a paso cómo ejecutar la aplicación de Lista de Tareas.

---

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 16 o superior)
- **npm** (viene incluido con Node.js)
- Una **terminal** (Terminal en Mac, CMD/PowerShell en Windows, o cualquier terminal en Linux)

### Verificar Instalación

Abre una terminal y ejecuta:

```bash
node --version
npm --version
```

Si ves las versiones instaladas, estás listo para continuar. Si no, descarga Node.js desde [nodejs.org](https://nodejs.org)

---

## 📁 Estructura del Proyecto

```
iMwBI/
├── server/          # Backend (Node.js + Express + SQLite)
│   ├── database/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
│
└── client/          # Frontend (React + Vite)
    ├── src/
    ├── index.html
    └── package.json
```

---

## 🎯 Pasos para Ejecutar la Aplicación

### PASO 1: Abrir una Terminal

1. **En Mac**: 
   - Presiona `Cmd + Espacio`
   - Escribe "Terminal"
   - Presiona Enter

2. **En Windows**: 
   - Presiona `Win + R`
   - Escribe "cmd" o "powershell"
   - Presiona Enter

3. **En Linux**: 
   - Presiona `Ctrl + Alt + T`

### PASO 2: Navegar al Proyecto

```bash
cd /Users/matiassantacruz/.cursor/worktrees/Trabajo_Final/iMwBI
```

💡 **Tip**: Puedes arrastrar la carpeta del proyecto a la terminal para obtener la ruta automáticamente.

---

## 🔧 PARTE 1: Ejecutar el Backend (Servidor)

### PASO 3: Instalar Dependencias del Backend

```bash
# Navegar a la carpeta del servidor
cd server

# Instalar todas las dependencias necesarias
npm install
```

**¿Qué hace esto?**
- Descarga e instala todas las librerías necesarias (Express, SQLite, CORS, etc.)
- Crea una carpeta `node_modules` con todas las dependencias
- Esto solo se hace **una vez** (o cuando cambien las dependencias)

**Tiempo estimado**: 30-60 segundos

### PASO 4: Iniciar el Servidor

```bash
# Iniciar el servidor backend
npm start
```

**¿Qué verás?**
```
✅ Conectado a la base de datos SQLite
✅ Tabla de tareas lista
🚀 Servidor corriendo en http://localhost:3000
```

**¡Perfecto!** El backend ya está corriendo. ✅

**Importante**: 
- ⚠️ **NO CIERRES esta terminal** - el servidor debe seguir corriendo
- La base de datos SQLite se crea automáticamente la primera vez

---

## 🎨 PARTE 2: Ejecutar el Frontend (Interfaz)

### PASO 5: Abrir una NUEVA Terminal

🔴 **MUY IMPORTANTE**: Necesitas abrir **OTRA terminal** (la primera debe seguir abierta con el servidor corriendo)

1. Abre una **segunda terminal** (repite el PASO 1)
2. Navega nuevamente al proyecto:

```bash
cd /Users/matiassantacruz/.cursor/worktrees/Trabajo_Final/iMwBI
```

### PASO 6: Instalar Dependencias del Frontend

```bash
# Navegar a la carpeta del cliente
cd client

# Instalar todas las dependencias necesarias
npm install
```

**¿Qué hace esto?**
- Descarga e instala React, Vite y todas las librerías del frontend
- Esto también se hace **una vez**

**Tiempo estimado**: 30-60 segundos

### PASO 7: Iniciar el Frontend

```bash
# Iniciar el servidor de desarrollo
npm run dev
```

**¿Qué verás?**
```
VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

**¡Listo!** El frontend ya está corriendo. ✅

---

## 🌐 PASO 8: Abrir la Aplicación

Abre tu navegador favorito (Chrome, Firefox, Safari, Edge) y ve a:

```
http://localhost:5173
```

**¡Deberías ver la aplicación funcionando!** 🎉

---

## 📊 Verificación

Ahora deberías tener:

✅ **Terminal 1**: Backend corriendo en puerto 3000  
✅ **Terminal 2**: Frontend corriendo en puerto 5173  
✅ **Navegador**: Aplicación abierta en http://localhost:5173

---

## 🛑 Cómo Detener la Aplicación

### Detener el Backend (Terminal 1):
```bash
Presiona Ctrl + C
```

### Detener el Frontend (Terminal 2):
```bash
Presiona Ctrl + C
```

---

## 🔄 Ejecutar Nuevamente (Después de Cerrar)

La próxima vez que quieras ejecutar la aplicación:

### Terminal 1 - Backend:
```bash
cd /Users/matiassantacruz/.cursor/worktrees/Trabajo_Final/iMwBI/server
npm start
```

### Terminal 2 - Frontend:
```bash
cd /Users/matiassantacruz/.cursor/worktrees/Trabajo_Final/iMwBI/client
npm run dev
```

**NO necesitas hacer `npm install` nuevamente** (a menos que actualices las dependencias)

---

## 💡 Comandos de Referencia Rápida

### Backend (server/):
```bash
npm install      # Instalar dependencias (solo una vez)
npm start        # Iniciar servidor
npm run dev      # Iniciar con auto-reload (desarrollo)
```

### Frontend (client/):
```bash
npm install      # Instalar dependencias (solo una vez)
npm run dev      # Iniciar servidor de desarrollo
npm run build    # Compilar para producción
npm run preview  # Vista previa de la versión compilada
```

---

## 🐛 Solución de Problemas Comunes

### ❌ Error: "Puerto 3000 ya está en uso"

**Solución 1**: Encuentra y detén el proceso
```bash
# En Mac/Linux:
lsof -ti:3000 | xargs kill -9

# En Windows (PowerShell):
Stop-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess -Force
```

**Solución 2**: Cambia el puerto en `server/.env`
```
PORT=3001
```

### ❌ Error: "Puerto 5173 ya está en uso"

**Solución**: Detén el proceso
```bash
# En Mac/Linux:
lsof -ti:5173 | xargs kill -9

# En Windows (PowerShell):
Stop-Process -Id (Get-NetTCPConnection -LocalPort 5173).OwningProcess -Force
```

### ❌ Error: "npm: command not found"

**Causa**: Node.js no está instalado o no está en el PATH

**Solución**: 
1. Descarga e instala Node.js desde [nodejs.org](https://nodejs.org)
2. Reinicia tu terminal
3. Verifica con `node --version`

### ❌ Error: "EACCES: permission denied"

**Solución**: No uses `sudo` con npm. Si es necesario, corrige los permisos:
```bash
sudo chown -R $USER ~/.npm
```

### ❌ Error: "fetch failed" o "connection refused"

**Causa**: El backend no está corriendo

**Solución**: 
1. Verifica que la Terminal 1 (backend) esté ejecutándose
2. Asegúrate de que muestre "Servidor corriendo en http://localhost:3000"
3. Si no, ejecuta `npm start` en la carpeta `server/`

### ❌ La aplicación está en blanco

**Solución**:
1. Abre la consola del navegador (F12 o Cmd+Option+I)
2. Revisa si hay errores en rojo
3. Asegúrate de que tanto backend como frontend estén corriendo
4. Recarga la página (Cmd+R o Ctrl+R)

---

## 📱 Acceder desde Otro Dispositivo (Opcional)

Si quieres probar la aplicación desde tu celular o tablet en la misma red:

1. Obtén tu IP local:
   ```bash
   # En Mac/Linux:
   ifconfig | grep "inet " | grep -v 127.0.0.1
   
   # En Windows:
   ipconfig | findstr IPv4
   ```

2. En el frontend, ejecuta:
   ```bash
   npm run dev -- --host
   ```

3. Accede desde otro dispositivo usando:
   ```
   http://TU_IP:5173
   ```

---

## 🎓 Resumen Visual

```
┌─────────────────────┐
│   TERMINAL 1        │
│   cd server/        │
│   npm start         │  ←─── Backend corriendo en :3000
│   ✅ Servidor ON    │
└─────────────────────┘
           ↓
        SQLite DB (database.sqlite)
           ↓
┌─────────────────────┐
│   TERMINAL 2        │
│   cd client/        │
│   npm run dev       │  ←─── Frontend corriendo en :5173
│   ✅ Frontend ON    │
└─────────────────────┘
           ↓
┌─────────────────────┐
│   NAVEGADOR         │
│   localhost:5173    │
│   🎨 Aplicación     │
└─────────────────────┘
```

---

## ✅ Checklist de Verificación

Antes de empezar a usar la aplicación, asegúrate de que:

- [ ] Node.js está instalado (`node --version`)
- [ ] npm está instalado (`npm --version`)
- [ ] Terminal 1: Backend corriendo (`npm start` en `server/`)
- [ ] Terminal 2: Frontend corriendo (`npm run dev` en `client/`)
- [ ] Navegador abierto en `http://localhost:5173`
- [ ] No hay errores en las terminales
- [ ] La aplicación se ve correctamente en el navegador

---

## 🎉 ¡Listo!

Ahora puedes:
- ✅ Crear tareas nuevas
- ✅ Marcar tareas como completadas
- ✅ Editar tareas existentes
- ✅ Eliminar tareas
- ✅ Filtrar por estado (todas, pendientes, completadas)
- ✅ Ver estadísticas en tiempo real

**¡Disfruta tu aplicación de Lista de Tareas con diseño profesional!** 🚀✨

---

## 📞 ¿Necesitas Ayuda?

Si encuentras algún problema que no está en esta guía:

1. Revisa los mensajes de error en ambas terminales
2. Abre la consola del navegador (F12) y busca errores
3. Verifica que ambos servidores estén corriendo
4. Intenta reiniciar ambos servidores (Ctrl+C y volver a ejecutar)

---

**Fecha de creación**: Noviembre 2025  
**Versión**: 1.0  
**Tecnologías**: Node.js, Express, SQLite, React, Vite

