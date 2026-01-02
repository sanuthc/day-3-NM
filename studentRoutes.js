const express = require('express');
const router = express.Router();

// In-memory Student Data
let students = [
    { id: 1, name: "sanuth", dept: "CSE", age: 19 },
    { id: 2, name: "vishnu", dept: "CSE", age: 20 }
];

// READ – Get all students
router.get('/', (req, res) => {
    res.json(students);
});

// CREATE – Single or Multiple students
router.post('/', (req, res) => {
    const newEntry = req.body;

    if (Array.isArray(newEntry)) {
        students.push(...newEntry);
    } else {
        students.push(newEntry);
    }

    res.status(201).json({
        message: 'Students added successfully',
        students
    });
});

// UPDATE – Single or Multiple students
router.put('/', (req, res) => {
    const updates = req.body;

    if (Array.isArray(updates)) {
        updates.forEach(update => {
            students = students.map(student =>
                student.id === update.id
                    ? {
                        ...student,
                        name: update.name ?? student.name,
                        dept: update.dept ?? student.dept,
                        age: update.age ?? student.age
                    }
                    : student
            );
        });
    } else {
        students = students.map(student =>
            student.id === updates.id
                ? {
                    ...student,
                    name: updates.name ?? student.name,
                    dept: updates.dept ?? student.dept,
                    age: updates.age ?? student.age
                }
                : student
        );
    }

    res.json({
        message: 'Students updated successfully',
        students
    });
});

// DELETE – Multiple students by IDs
router.delete('/', (req, res) => {
    const idsToDelete = req.body;

    if (!Array.isArray(idsToDelete)) {
        return res.status(400).json({
            message: 'Provide an array of IDs'
        });
    }

    students = students.filter(student => !idsToDelete.includes(student.id));

    res.json({
        message: 'Students deleted successfully',
        students
    });
});

// DELETE – Single student by ID
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);

    students = students.filter(student => student.id !== id);

    res.json({
        message: `Student with ID ${id} deleted successfully`,
        students
    });
});

module.exports = router;
