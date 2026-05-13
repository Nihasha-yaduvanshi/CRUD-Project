const express = require("express");

const router = express.Router();

const Student = require("../models/Student");

router.post("/", async (req, res) => {

    const student = new Student(req.body);

    await student.save();

    res.json(student);
});

router.get("/", async (req, res) => {

    const students = await Student.find();

    res.json(students);
});

router.delete("/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted" });
});

router.put("/:id", async (req, res) => {
    const updatedStudent = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(updatedStudent);
});

module.exports = router;