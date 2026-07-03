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
const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    }
});

// Model
const Note = mongoose.model("Note", noteSchema);

// Home Page - Show All Notes
app.get("/", async (req, res) => {

    let notes = await Note.find();

    res.render("index.ejs", { notes });

});

// Create Note
app.post("/addnote", async (req, res) => {

    await Note.create({
        title: req.body.title,
        content: req.body.content
    });

    res.redirect("/");

});

// Delete Note
app.get("/delete/:id", async (req, res) => {

    await Note.findByIdAndDelete(req.params.id);

    res.redirect("/");

});

// Edit Note Page
app.get("/edit/:id", async (req, res) => {

    let note = await Note.findById(req.params.id);

    res.render("edit.ejs", { note });

});

// Update Note
app.post("/update/:id", async (req, res) => {

    await Note.findByIdAndUpdate(
        req.params.id,
        {
            title: req.body.title,
            content: req.body.content
        }
    );

    res.redirect("/");

});

// Server
app.listen(3000, () => {
    console.log("Server Running On Port 3000");
});