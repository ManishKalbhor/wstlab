
// Create a Node.js application that performs CRUD operations on a "User"
//  or "Student" list (stored in an array or JSON file).


const express = require('express');
const app = express();
app.use(express.json()); // Middleware to parse JSON bodies

let students = [
    { id: 1, name: "Rahul Patil", course: "MCA" },
    { id: 2, name: "Sneha More", course: "MCA" }
];

// 1. READ ALL (GET)
app.get('/students', (req, res) => {
    res.json(students);
});

// 2. CREATE (POST)
app.post('/students', (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        course: req.body.course
    };
    students.push(newStudent);
    res.status(201).send("Student Added Successfully!");
});

// 3. UPDATE (PUT)
app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);
    if (student) {
        student.name = req.body.name || student.name;
        student.course = req.body.course || student.course;
        res.send("Student Updated!");
    } else {
        res.status(404).send("Student not found");
    }
});

// 4. DELETE
app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    students = students.filter(s => s.id !== id);
    res.send("Student Deleted!");
});

const PORT = 3000;
app.listen(PORT, () => console.log(`CRUD Server running on http://localhost:${PORT}`));