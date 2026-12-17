const express = require('express');
const StudentRouter = express.Router();

const studentController = require('../controller/studentcontroller');
const upload = require('../config/multer');
StudentRouter.post('/createStudent', upload.single("image"),studentController.createStudent);

StudentRouter.get('/getStudent', studentController.getstudent);
StudentRouter.get('/getStudent/:id', studentController.getstudentbyid);
StudentRouter.put('/updateStudent/:id',studentController.updateStudent);

StudentRouter.delete('/deleteStudent/:id',studentController.deleteStudent);
module.exports = StudentRouter;