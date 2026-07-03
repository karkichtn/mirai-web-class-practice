const express = require("express");
const route = express.Router();







route.get("/", facultyController.home);
route.get("/marks", facultyController.salary);
route.get("/attendance", facultyController.holiday);