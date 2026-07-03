const Product = require("../models/Product");

const home = (req, res) => {
    res.render("home");
};

const getProducts = async (req, res) => {

    const products = await Product.find();

    res.render("products", {
        products
    });
};

const addProductPage = (req, res) => {
    res.render("add");
};

const createProduct = async (req, res) => {

    await Product.create({
        productName: req.body.productName,
        category: req.body.category,
        company: req.body.company,
        price: req.body.price,
        stock: req.body.stock
    });

    res.redirect("/products");
};

const editProductPage = async (req, res) => {

    const product = await Product.findById(
        req.params.id
    );

    res.render("edit", {
        product
    });
};

const updateProduct = async (req, res) => {

    await Product.findByIdAndUpdate(
        req.params.id,
        {
            productName: req.body.productName,
            category: req.body.category,
            company: req.body.company,
            price: req.body.price,
            stock: req.body.stock
        }
    );

    res.redirect("/products");
};

const deleteProduct = async (req, res) => {

    await Product.findByIdAndDelete(
        req.params.id
    );

    res.redirect("/products");
};

const searchProduct = async (req, res) => {

    const keyword = req.query.keyword;

    const products = await Product.find({
        productName: {
            $regex: keyword,
            $options: "i"
        }
    });

    res.render("products", {
        products
    });
};

const sortProducts = async (req, res) => {

    const products = await Product.find()
        .sort({ price: 1 });

    res.render("products", {
        products
    });
};

module.exports = {
    home,
    getProducts,
    addProductPage,
    createProduct,
    editProductPage,
    updateProduct,
    deleteProduct,
    searchProduct,
    sortProducts
};