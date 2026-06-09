const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

// Función rápida para crear las tablas automáticamente
const crearTablas = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS usuarios (
          id SERIAL PRIMARY KEY,
          username VARCHAR(50) UNIQUE NOT NULL,
          password VARCHAR(255) NOT NULL
      );
    `);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS canciones (
          id SERIAL PRIMARY KEY,
          titulo VARCHAR(100) NOT NULL,
          duracion VARCHAR(10),
          artista VARCHAR(100) NOT NULL,
          genero VARCHAR(50),
          popularidad INT CHECK (popularidad BETWEEN 1 AND 100)
      );
    `);
    console.log("¡Tablas verificadas/creadas con éxito en Render!");
  } catch (err) {
    console.error("Error al crear las tablas:", err.message);
  }
};

crearTablas();

module.exports = pool;