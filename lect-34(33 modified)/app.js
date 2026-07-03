const express = require("express");
const mongoose = require("mongoose");


const app = express();

app.set("view engine","ejs")
app.use(express.json());
app.use(express.urlencoded({extended:true}));



mongoose.connect("mongodb://127.0.0.1:27017/hi-tech")
.then(() =>console.log("DB Connected"))
.catch(err =>console.log(err));



//schema of student.  define mtlb name string hi hona chahiye age number hi hona chahiye kuch or hua toh reject kar dega 
const studentSchema = new mongoose.Schema({
    // name : "String",
    // age:Number,
    // course:"String"
    name:{
        type:String,
        minlength:3,
        required:true
    },
    age:{
        type:Number,
        min:18,
        required:false
    },
    email:{
        type:String,
        required:true,
        unique:true
    }
})



//model

const Student = mongoose.model("Student",studentSchema);

// const Children = mongoose.model("Children")

app.get("/",(req,res)=>{
    res.render("home.ejs")
})


// app.get("/getdata", async(req,res)=>{
//     //aasync task, await .....
//     let allstudent = await Student.find();  //async task
//     console.log(allstudent);
// })



app.get("/getdata",async (req,res)=>{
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

app.get("/insertdata",(req,res)=>{
    res.render("form.ejs");
})



app.post("/createdata",async (req,res)=>{
    console.log(req.body);

        let data =  await Student.create(req.body);              //isse data database mein aa jata hain direct
        console.log(data);
    res.send("data saved successfully")
})


app.listen(3000,()=>{
    console.log("server is running at 3000")
})
