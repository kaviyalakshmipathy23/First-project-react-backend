const mongoose = require('mongoose');
const StudentSchema = new mongoose.Schema(
    {
        name:{
            type:String,required:true
        },
        email:{
            type:String,required:true
        },
        course:{
            type:String,required:true
        },
        age:{
            type:Number
        },
        image:{
            type:String
        }

    })
    const student = mongoose.model('student',StudentSchema);
    module.exports=student;