const express=require("express")
const fs = require("fs");
const app=express();

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended:true}));



app.use((req,res,next)=>{


    console.log(req.query)
    next();
})


app.get('/',(req,res)=>{
    res.send("home route page")
})

// app.post("/",(req,res,next)=>{
//     console.log

// })

app.post("/register",(req,res)=>{
    console.log(req.body)

    fs.appendFileSync("data.json",JSON.stringify(req.body)+"\n"+req.ip,"utf-8")
    //write to append data in file
    res.send("registration completed....");
})


app.listen(3000,()=>{
    console.log("server is running at 3000");


})