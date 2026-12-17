const Student = require('../schema/student');
const studentController = {
    //post call
    createStudent: async (req, res) => {
        try {
            const { name, email, course, age } = req.body;

            // const student = new Student({ name, email, course, age });
            const student = new Student({
                name,email,age,course,
        
                image:req.file ?req.file.filename : ""
            })
            await student.save();

            res.status(201).json(student);

        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    },
    getstudent:async(req,res)=>{
        try{
            const students = await Student.find()
            res.json(students)


            
        }
        catch(error){
            res.status(500).json({message:error.message});
            
        }
    },
    getstudentbyid:async(req,res)=>{
        try{
            const students = await Student.findById(req.params.id)
            res.json(students)


            
        }
        catch(error){
            res.status(500).json({message:error.message});
            
        }
    },
    // put call
updateStudent: async(req,res) => {
    try{
        const student = await Student.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(student)
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
},

// delete call
deleteStudent: async(req,res) => {
    try{
        const student = await Student.findByIdAndDelete(req.params.id)
        res.json(student)
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
},


};


module.exports = studentController;