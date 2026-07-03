const express=require("express");
const app=express();

let student={
    "name":"mirai",
    "friend":"coding blocks",
    "age":1,
    "gf":true
};

let college="scalarr";


app.set("view engine","ejs");


app.get("/",(req,res)=>{
    res.send("home page...");

})


app.get("/aktu/result/:year/:roll",(req,res)=>{
    console.log(req.params);

    if(req.params.roll >50){
        res.send("pass")
    }else{
        res.send("fail")

    }

    // res.send("false")
})


app.get("/search",(req,res)=>{
    console.log(req.query);
    //query dp me search ki jayegi
    //result aayega
    //render kiya jayega


    res.send("ypur data found and rendered")
})




app.get("/user",(req,res)=>{
    console.log()
    res.render("user",{student,college});

})


app.listen(3000,()=>{
    console.log("server is runnning 3000 port");

})





// {
//   "_id": {
//     "$oid": "6a2fb4395758afac85f0144b"
//   },
//   "name": "Devesh singh",
//   "age": 35
// }






mongodb+srv://chetan:ketan1234@cluster0.wifdd4d.mongodb.net/