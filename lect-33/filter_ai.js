const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Connection
mongoose.connect("mongodb://127.0.0.1:27017/hi-tech")
    .then(() => console.log("DB Connected"))
    .catch(err => console.log(err));

// Schema
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        minlength: 3,
        required: true
    },
    age: {
        type: Number,
        min: 18,
        required: false
    },
    email: {
        type: String,
        required: true,
        unique: true
    }
});

// Model
const Student = mongoose.model("Student", studentSchema);

// Home Route - Only students whose age > 18
app.get("/", async (req, res) => {
    try {
        const allstudent = await Student.find({
            age: { $gt: 18 }
        });

        console.log(allstudent);

        res.render("students.ejs", { allstudent });
    } catch (error) {
        console.log(error);
        res.status(500).send("Error fetching students");
    }
});

// Form Page
app.get("/insertdata", (req, res) => {
    res.render("form.ejs");
});

// Create Student
app.post("/createdata", async (req, res) => {
    try {
        console.log(req.body);

        const data = await Student.create(req.body);

        console.log(data);

        res.send("Data saved successfully");
    } catch (error) {
        console.log(error);
        res.status(500).send(error.message);
    }
});

// Start Server
app.listen(3000, () => {
    console.log("Server is running at port 3000");
});