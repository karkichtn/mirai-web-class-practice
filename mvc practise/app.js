const express = require("express");
const app  = express();
// const dotenv = require("dotenv");
// dotenv.config();
require("dotenv").config();
// console.log(process.env);
const connectDB = require("./config/db.js");
const auth = require("./middleware/authHandler.js")
const studentRoutes = require("./routes/studentRoutes.js")




app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(auth);




const PORT = process.env.PORT;
console.log(PORT);
connectDB();


app.use("/",studentRoutes)





app.get("/",(req,res) => {
    res.send("home page")
})








app.listen(PORT,() => {
    console.log(`Server Running On ${PORT}`);

});
