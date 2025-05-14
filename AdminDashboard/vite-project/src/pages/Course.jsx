import React, { useState } from 'react';
import axios from 'axios';

const Course = () => {
  const [input, setInput] = useState({
    Seat: "",
    Semester: "",
    Coursename: "",
    StateCourse: "",
    Price: "",
    Instructor: "",
    Durations: "",
    Lessons: "",
    TotalStudent: "",
    language: "",
    Certification: "",
    CourseDescription: "",
    InstructorCourse: "",
    Review: "",
    TrainerName: "",
    LastDate: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setInput((values) => ({ ...values, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const api = 'http://localhost:8000/api/course';

      const response = await axios.post(api, input);
      console.log(response.data);
      alert("Registration successful!");
      // navigate("/login"); // Uncomment if using react-router
    } catch (error) {
      console.error(error);
      alert("Registration failed. Please try again.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl mx-auto p-8 bg-gray-100 rounded-lg shadow-md"
    >
      <h2 className="text-2xl font-bold mb-6 text-center">Course Registration</h2>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Course Name</label>
        <input
          type="text"
          name="Coursename"
          value={input.Coursename}
          onChange={handleInput}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>


          <div className="mb-4">
        <label className="block mb-1 font-medium">Semester</label>
        <input
          type="number"
          name="Semester"
          value={input.Semester}
          onChange={handleInput}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">State Course</label>
        <input
          type="text"
          name="StateCourse"
          value={input.StateCourse}
          onChange={handleInput}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Price</label>
        <input
          type="number"
          name="Price"
          value={input.Price}
          onChange={handleInput}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Instructor</label>
        <input
          type="text"
          name="Instructor"
          value={input.Instructor}
          onChange={handleInput}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Durations</label>
        <input
          type="text"
          name="Durations"
          value={input.Durations}
          onChange={handleInput}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Total Students</label>
        <input
          type="number"
          name="TotalStudent"
          value={input.TotalStudent}
          onChange={handleInput}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Language</label>
        <input
          type="text"
          name="language"
          value={input.language}
          onChange={handleInput}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Certification</label>
        <input
          type="text"
          name="Certification"
          value={input.Certification}
          onChange={handleInput}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Course Description</label>
        <input
          type="text"
          name="CourseDescription"
          value={input.CourseDescription}
          onChange={handleInput}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Instructor Course</label>
        <input
          type="text"
          name="InstructorCourse"
          value={input.InstructorCourse}
          onChange={handleInput}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Review</label>
        <input
          type="text"
          name="Review"
          value={input.Review}
          onChange={handleInput}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      <div className="mb-6">
        <label className="block mb-1 font-medium">Last Date</label>
        <input
          type="date"
          name="LastDate"
          value={input.LastDate}
          onChange={handleInput}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
        Submit
      </button>
    </form>
  );
};

export default Course;
