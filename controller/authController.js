const express = require('express');
const bcrypt = require('bcrypt');

const authModel = require('../schema/auth');

const authController = {
    register: async(req,res) => {
        try {
            const {name,email,password} = req.body;

            const existingUser = await authModel.findOne({email});

            if(existingUser) {
                return res.status(400).json({message:"User Email already exists"});
            }

            const hashedPassword = await bcrypt.hash(password,10);

            const newuser = new authModel({
                name,email,
                password:hashedPassword
            });

            await newuser.save();

            res.status(201).json({message:"User registered successfully"});
        }
        catch(err) {
            res.status(500).json({message:"Internal Server Error"});
        }
    },
    login: async(req,res) => {
    try {
        const {email,password} = req.body;

        const user = await authModel.findOne({email});

        if(!user) {
            return res.status(401).json({
                message:"Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,user.password
        );

        if(!isMatch) {
            return res.status(401).json({
                message:"Invalid email or password"
            });
        }

        res.status(200).json({
            message:"Login successful"
        });
    }
    catch(err) {
        res.status(500).json({
            message:"Internal Server Error"
        });
    }
}
}

module.exports = authController;