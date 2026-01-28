const pool = require('../db');

const updateStudent = async (req, res) => {
    const { id } = req.params;
    const { name, specialty } = req.body;
    try {
        if (!specialty) {
            const result = await pool.query('UPDATE public.students SET name = $1 WHERE id = $2 RETURNING *', [name, id]);
        } else if (!name) {
            const result = await pool.query('UPDATE public.students SET specialty = $1 WHERE id = $2 RETURNING *', [specialty, id]);
        } else {
            const result = await pool.query('UPDATE public.students SET name = $1, specialty = $2 WHERE id = $3 RETURNING *', [name, specialty, id]);
        }
        if (result.rows.length === 0) {
            return res.status(404).send("Student not found");
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).send("Database Error");
    }
};

module.exports = updateStudent;
