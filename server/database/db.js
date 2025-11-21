import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Crear conexión a la base de datos SQLite
const dbPath = join(__dirname, '../database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error al conectar con la base de datos:', err.message);
  } else {
    console.log('✅ Conectado a la base de datos SQLite');
  }
});

// Crear tabla de tareas si no existe
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      completed INTEGER DEFAULT 0,
      priority TEXT DEFAULT 'media',
      tags TEXT DEFAULT '',
      due_date DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) {
      console.error('Error al crear la tabla:', err.message);
    } else {
      console.log('✅ Tabla de tareas lista');
      
      // Agregar columnas si no existen (para bases de datos existentes)
      db.run(`ALTER TABLE tasks ADD COLUMN priority TEXT DEFAULT 'media'`, () => {});
      db.run(`ALTER TABLE tasks ADD COLUMN tags TEXT DEFAULT ''`, () => {});
      db.run(`ALTER TABLE tasks ADD COLUMN due_date DATETIME`, () => {});
    }
  });
});

export default db;

