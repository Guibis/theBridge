const pool = require('../db');

const deleteStudent = async (req, res) => {
    const { id } = req.params;
    const { name } = req.body;
    try {
        const result = await pool.query('DELETE FROM public.students WHERE id = $1 RETURNING *', [id]);
        if (result.rows.length === 0) {
            return res.status(404).send("Student not found");
        }
        res.json({ message: `Student ${name} deleted successfully` });
    } catch (err) {
        console.error(err);
        res.status(500).send("Database Error");
    }
};

module.exports = deleteStudent;
