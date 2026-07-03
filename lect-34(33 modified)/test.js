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



app.get("/test",async(req,res)=>{
    let data=await Student.find({name:"Rahul"});        // read only those who have name wick
    // let data=await Student.findOne({name:"Rahul"});      //read the first occurence only of the name wick



    //change name 

    //rahul se rahul kim ho jayega


    // let data = await Student.updateMany({name:"Rahul"},{name:"Rahul kim"});



    //rahul kim se rahul chan

    // let data = await Student.updateMany({name:"Rahul kim"},{name:"Rahul chan"});


    //delete
    // let data = await Student.deleteOne({name:"Rahul chan"});




    //$lt: less than 18

    // let data = await Student.deleteMany({
    //     age:{$lt: 18}
    // });


    console.log(data);

    res.send("hi bye")
})


app.listen(3000,()=>{
    console.log("server is running at 3000")
})