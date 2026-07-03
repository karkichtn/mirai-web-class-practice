const express = require("express");
const mongoose = require("mongoose");


const app = express();

app.set("view engine","ejs")



mongoose.connect("mongodb://127.0.0.1:27017/hi-tech")
.then(() =>console.log("DB Connected"))
.catch(err =>console.log(err));



//schema of student.  define mtlb name string hi hona chahiye age number hi hona chahiye kuch or hua toh reject kar dega 
const studentSchema = new mongoose.Schema({
    name : "String",
    age:Number,
    course:"String"
})



//model

const Student = mongoose.model("Student",studentSchema);

// const Children = mongoose.model("Children")





app.get("/",async (req,res)=>{
 //async task, await...
        let allstudent = await Student.find();  //async task
        console.log(allstudent);

    let obj={
        "name":"par",
        age:20
    };
    // res.send("home page");
    // res.send(obj);
    // res.send(allstudent)
    res.render("students.ejs",{allstudent})
})


app.listen(3000,()=>{
    console.log("server is running at 3000")
})