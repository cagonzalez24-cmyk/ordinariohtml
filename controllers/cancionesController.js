const pool = require('../config/db');

// GET: Obtener todas las canciones
const obtenerCanciones = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM canciones ORDER BY id ASC');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// POST: Crear una nueva canción
const crearCancion = async (req, res) => {
    const { titulo, duracion, artista, genero, popularidad } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO canciones (titulo, duracion, artista, genero, popularidad) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [titulo, duracion, artista, genero, popularidad]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// PUT: Actualizar una canción por ID
const actualizarCancion = async (req, res) => {
    const { id } = req.params;
    const { titulo, duracion, artista, genero, popularidad } = req.body;
    try {
        const result = await pool.query(
            'UPDATE canciones SET titulo=$1, duracion=$2, artista=$3, genero=$4, popularidad=$5 WHERE id=$6 RETURNING *',
            [titulo, duracion, artista, genero, popularidad, id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Canción no encontrada' });
        }
        res.json({ mensaje: 'Canción actualizada', cancion: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// DELETE: Eliminar una canción por ID
const eliminarCancion = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('DELETE FROM canciones WHERE id = $1 RETURNING *', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Canción no encontrada' });
        }
        res.json({ mensaje: 'Canción eliminada correctamente' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
    obtenerCanciones,
    crearCancion,
    actualizarCancion,
    eliminarCancion
};