let express=require("express");
// console.log(express);
let app=express();
// console.log(app);
let port=3000; 


app.get("/",(req,res)=>{
    console.log("hello world how are you.....");
    res.send("client ko bhej diya....")
})



app.get("/payment",(req,res)=>{
    console.log("serverside rendering...");
    console.log("mirai");

    res.send("payment compleated...");
})


app.get("/service",(req,res)=>{
    console.log("service on server side");

    res.send("client service page")
})

// app.get("*",(req,res)=>{
//     console.log("user not found ");
//     res.send("404 pag enot found")
// }).   //express5

app.listen(3000,()=>{
    console.log(`server is starting at port ${port}`)
});