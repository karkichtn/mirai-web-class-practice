const express =require("express");
const app = express();

app.set("view engine","ejs");

//file , uske data ko retrive kiya
let a ={
    name:"mirai",
    age:1,
    dist:"ghaziabad"
};

let flag=90;

app.get("/",(req,res)=>{
    res.send("home page...")
})

app.get("/user",(req,res)=>{
    res.render("user",{a,flag});
})

app.listen(3000,()=>{
    console.log("server is running at 3000")

})