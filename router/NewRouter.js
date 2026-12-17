const express = require('express');
const router = express.Router();

const student = [
    {id: 1, name: "shan", course: "java"},
    {id: 2, name: "shree", course: "python"}
];
//get
router.get('/getStudent', (req, res) => {
    res.json(student);
});
//post
router.post('/addStudent',(req,res)=>{
    const newStudent ={
        id:student.length+1,
        name: req.body.name,
        course: req.body.course
    }

    student.push(newStudent);

    res.status(201).json(newStudent);
})
//put
router.put("/updateStudent/:id", (req, res) => {
    const id = Number(req.params.id);

    const students = student.find((s) => s.id === id);

    if (!students) {
        return res.status(404).json({ message: "student not found" });
    }

    students.name = req.body.name;
    students.course = req.body.course;
    res.json(students);
    res.status(200).json({
        message: "student updated successfully",
        
    });
});



module.exports = router;