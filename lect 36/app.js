const express = require("express");
const connectDB=require("/config/db.js");
const app = express();
const scalarRoute=require("./routes/scalarRoutes")
const auth = require("./middleware/auth")
const scalarRoute=require("./routes/scalarRoutes");

app.use(auth);


// app.get("/",scalarRoute);


app.listen(3000,()=>{
    app.listen("server is running at 3000");
})