const express = require("express");
const route =express.Router();
const CourseController = require("../Controller/CourseController");


route.post("/course", CourseController.CourseSave);
route.get("/allcourse", CourseController. getAllCourse);






module.exports =route;