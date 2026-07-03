const express = require("express");
const route = express.Router();
const studentController = require("../controllers/studentController.js")









route.get("/", studentController.home);
route.get("/marks", studentController.marks);
route.get("/attendance", studentController.attendance);


module.exports = studentRoutes ;




