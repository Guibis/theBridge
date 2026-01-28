const express = require('express');
const router = express.Router();
const getStudents = require('../controllers/get');
const createStudent = require('../controllers/post');
const updateStudent = require('../controllers/put');
const deleteStudent = require('../controllers/delete');

router.get('/', getStudents);
router.post('/', createStudent);
router.put('/:id', updateStudent);
router.delete('/:id', deleteStudent);

module.exports = router;
