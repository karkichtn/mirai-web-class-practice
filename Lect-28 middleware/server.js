const express=require("express");
const app=express();
const port=3000;
const fs=require("fs");
let i =0;


app.use("/public",express.static("public"));


app.use((req,res,next)=>{
    i++;
    let data= `incoming request,${i} ${req.ip}, ${req.url} timestamp= ${new Date()} \n`;
    fs.appendFileSync("log.txt",data,"utf-8")

    next();
})



app.get("/",(req,res,next)=>{
    // console.log("");

    res.send("home page.....");
})




app.listen(port,()=>{
    console.log(`server is running at port no ${port}`);

}) 