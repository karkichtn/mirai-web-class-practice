const express = require("express");

const router = express.Router();

const {
    home,
    getProducts,
    addProductPage,
    createProduct,
    editProductPage,
    updateProduct,
    deleteProduct,
    searchProduct,
    sortProducts
}
=
require("../controllers/productController");

router.get("/", home);

router.get("/products", getProducts);

router.get("/addproduct", addProductPage);

router.post("/createproduct", createProduct);

router.get("/edit/:id", editProductPage);

router.post("/update/:id", updateProduct);

router.get("/delete/:id", deleteProduct);

router.get("/search", searchProduct);

router.get("/sort", sortProducts);

module.exports = router;