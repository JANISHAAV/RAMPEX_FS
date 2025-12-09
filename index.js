const express = require('express');
const app=express();
const port=3000;
require('dotenv').config();
require('./db');
app.get('/',(req,res)=>{
    res.send('Hello World!');
});

app.get('/users/:userId',(req,res)=>{
    const userId=req.params.userId;
    res.send(`User ID is: ${userId}`);
    
});
const userSchema=new mongoose.Schema({
    username:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    age:{type:Number,required:true}
})
const User=mongoose.model('User',userSchema);

const newUser=new User({
    username:"john_doe",
    age:30
})

newUser.save().then(()=>{
    console.log("User saved successfully");
}).catch((err)=>{
    console.error("Error saving user",err);
});

app.get('/users/:userId',(req,res)=>{
    //const userId=req.params.userId;
    const name=req.query.name;
    const age=req.query.age;
    res.send(`profile page for data id:${userId},Name:${name},age:${age}`);
});

// app.put('/users',(req,res)=>{
//     res.send('PUT request to /users');
// })

app.listen(process.env.PORT,()=>{
    console.log(`Example app listening at http://localhost:${process.env.PORT}`);
});