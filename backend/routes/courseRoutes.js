const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

router.post("/", async(req,res)=>{
    try{

        const course = new Course(req.body);

        await course.save();

        res.status(201).json(course);

    }catch(err){
        res.status(500).json(err);
    }
});

router.get("/", async(req,res)=>{
    try{

        const courses = await Course.find();

        res.json(courses);

    }catch(err){
        res.status(500).json(err);
    }
});

router.put("/enroll/:courseId/:studentId",
async(req,res)=>{

    const {courseId,studentId}=req.params;

    const course = await Course.findById(courseId);

    course.students.push(studentId);

    await course.save();

    res.json({
        message:"Enrollment Successful"
    });
});

const {
  createCourse,
  getCourses
} = require("../controllers/courseController");

router.post("/", createCourse);

router.get("/", getCourses);
module.exports = router;