require("dotenv").config();

const express = require("express");

const connectDB = require("./config/db");

const logger = require("./middleware/logger");
const authHandler = require("./middleware/authHandler");

const productRoutes = require("./routes/productRoutes");

const app = express();

connectDB();

app.set("view engine","ejs");

app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.use(logger);
app.use(authHandler);

app.use("/",productRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log(`Server Running On ${PORT}`);
});
