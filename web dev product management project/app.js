const express = require("express");
const mongoose = require("mongoose");

const app = express();


app.set("view engine","ejs");
app.use(express.urlencoded({extended: true}));


mongoose.connect("mongodb+srv://chetan:chetansinghvines@cluster0.wifdd4d.mongodb.net/")
.then(()=> console.log("DB Connected"))
.catch(()=> console.log(err));

const productSchema = new mongoose.Schema({
    productName: String,
    category: String,
    company: String,
    price: Number,
    stock: Number
});

const Product = mongoose.model("Product",productSchema);

//Read All Products
app.get("/", async(req, res) => {
    const products = await Product.find();
    res.render("index",{products});
});

//Add Form
app.get("/add", (req,res)=>{
    res.render("add");
});

//Create Product
app.post("/add", async(req,res)=>{
    await Product.create(req.body);
    res.redirect("/");
});

//Edit Form
app.get("/edit/:id", async(req,res)=>{
    const product = await Product.findById(req.params.id);
    res.render("edit",{product});

});

//Update Product
app.post("/update/:id",async(req,res)=>{
    await Product.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/");

});

//Delete Product
app.get("/delete/:id", async(req,res)=>{
    await Product.findByIdAndDelete(req.params.id);
    res.redirect("/");
});

//Search Product
app.get("/search",async(req,res)=>{
    const keyword = req.query.keyword;

    const products = await Product.find({
        productName: { $regex: keyword, $options:"i"}
    });


    res.render("index", {products});

});

//Sort By Price
app.get("/sort", async(req,res)=>{
    const products = await Product.find().sort({ price: 1});
    res.render("index", {products});
});


// for decending order(chote se bada) no such need but recommended
app.get("/sort-desc", async (req, res) => {

    const products = await Product.find().sort({ price: -1 });

    res.render("index", { products });

});



app.listen(3000, ()=>{
    console.log("Server Running");
});