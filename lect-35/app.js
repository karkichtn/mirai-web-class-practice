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

app.get("/delete/:userid",async(req,res)=>{
    console.log("ID=",req.params.userid);
    let data = await Student.findByIdAndDelete(req.params.userid);

    // res.send("item deleted");
    res.redirect("/getdata")
});


app.get("/edit/:userid",async(req,res)=>{
    // console.log(req.params.userid);

    let data = await Student.findById(req.params.userid);
            console.log(data);

    // res.send("item deleted");
    // res.redirect("/getdata");
    res.render("edit.ejs",{data});
})


app.post("/update/:userid",async(req,res)=>{
    // console.log(req.params.userid);

    let data = await Student.findByIdAndUpdate(req.params.userid,req.body,{new:true});

    console.log(data);

    res.redirect("getdata");

    // res.send("item deleted");
    // res.redirect("/getdata");
    res.render("edit.ejs",{data});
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

    // let obj={
    //     "name":"par",
    //     age:20
    // };
    // res.send("home page");
    // res.send(obj);
    // res.send(allstudent)
    res.render("students.ejs",{allstudent})             //render getdata ke route pe student.ejs vale ko use karega

})

app.get("/insertdata",(req,res)=>{
    res.render("form.ejs");                   //render insertdata ke route pe form.ejs vale ko use karega
})



app.post("/createdata",async (req,res)=>{
    try{
        console.log(req.body);
        let data =  await Student.create(req.body);              //isse data database mein aa jata hain direct
        console.log(data);


        // res.send("data saved successfully");
        res.redirect("/getdata");                         //ye jab form bhar ke submit kar denge toh sidha getdata vale route pe le jayega 

    }catch(error){
        console.log("error a gya bhai thik connect kar le");
    }
})


app.listen(3000,()=>{
    console.log("server is running at 3000")
})