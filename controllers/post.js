const pool = require('../db');

const createStudent = async (req, res) => {
    const { name, specialty } = req.body;
    try {
        const result = await pool.query('INSERT INTO public.students (name,specialty) VALUES ($1, $2) RETURNING *', [name, specialty]);
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).send("Database Error");
    }
};

module.exports = createStudent;
