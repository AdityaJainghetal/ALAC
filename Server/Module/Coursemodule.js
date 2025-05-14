const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  Seat: {
    type: String,
  },
  Semester: {
    type: Number,
  },
  Coursename: {
    type: String,
  },
  StateCourse: {
    type: String,
  },
  Price: {
    type: Number,
  },
  Instructor: {
    type: String,
  },
  Durations: {
    type: String,
  },
  Lessons: {
    type: String,
  },
  TotalStudent: {
    type: Number,
  },
  language: {
    type: String,
  },
  Certification: { // Corrected the typo here
    type: String,
  },
  CourseDescription: {
    type: String,
  },
  InstructorCourse: {
    type: String,
  },
  Review: {
    type: String,
  },
  TrainerName: {
    type: String,
  },
  LastDate: { // Changed to Date if it's a date field
    type: Date,
  },
});

module.exports = mongoose.model("coursedata", courseSchema);
