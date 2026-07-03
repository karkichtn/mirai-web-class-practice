const express=require("express");
const app=express();
const port=3000;
const fs=require("fs");
// let i =0;

app.use(express.json());
// app.use("/public",express.static("public"));


// app.use((req,res,next)=>{
//     i++;
//     let data= `incoming request,${i} ${req.ip}, ${req.url} timestamp= ${new Date()} \n`;
//     fs.appendFileSync("log.txt",data,"utf-8")

//     next();
// })



app.get("/",(req,res,next)=>{
    // console.log("");

    res.send("home page.....");
})

app.post("/",(req,res,next)=>{
    console.log(req.body)

    fs.appendFileSync("data.json",JSON.stringify(req.body)+"\n"+req.ip,"utf-8")

    res.send("data saved successfully");
})


app.listen(port,()=>{
    console.log(`server is running at port no ${port}`);

})