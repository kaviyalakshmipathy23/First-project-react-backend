const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./router/authRoutes');
const StudentRouter = require('./router/studentRouter');
app.use(cors());
app.use(express.json());
app.use('/api',StudentRouter);
app.use('/uploads',express.static('uploads'));
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));
app.use('/uploads',express.static('uploads'));
app.use('/student', StudentRouter);
app.use('/api/auth',authRoutes);
app.listen(3000, () => {
    console.log('Server running on port 3000');
});



