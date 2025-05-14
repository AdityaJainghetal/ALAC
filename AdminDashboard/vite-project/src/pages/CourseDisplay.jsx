import React, { useEffect, useState } from 'react';
import axios from 'axios';
import DataTable from 'react-data-table-component';

const CourseDisplay = () => {
  const [courses, setCourses] = useState([]);
  const [filterText, setFilterText] = useState('');

  const api = 'http://localhost:8000/api/allcourse';

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get(api);
        setCourses(response.data);
      } catch (error) {
        console.error('Error fetching course data:', error);
      }
    };

    fetchCourses();
  }, []);

  const columns = [
    {
      name: 'Course Name',
      selector: row => row.Coursename,
      sortable: true,
      wrap: true,
    },
    {
      name: 'Instructor',
      selector: row => row.Instructor,
      sortable: true,
    },
    {
      name: 'Price',
      selector: row => `₹${row.Price}`,
      sortable: true,
    },
    {
      name: 'Duration',
      selector: row => row.Durations,
    },
    {
      name: 'Language',
      selector: row => row.language,
    },
    {
      name: 'Certification',
      selector: row => row.Certification,
    },
    {
      name: 'Students',
      selector: row => row.TotalStudent,
    },
    {
      name: 'Last Date',
      selector: row =>
        row.LastDate ? new Date(row.LastDate).toLocaleDateString() : 'N/A',
    },
  ];

  // Filter based on Course Name or Instructor
  const filteredCourses = courses.filter(
    course =>
      course.Coursename?.toLowerCase().includes(filterText.toLowerCase()) ||
      course.Instructor?.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Course List
      </h1>

      <input
        type="text"
        placeholder="Search by Course Name or Instructor"
        className="mb-4 p-2 border border-gray-300 rounded-md w-full max-w-md mx-auto block"
        value={filterText}
        onChange={e => setFilterText(e.target.value)}
      />

      <DataTable
        columns={columns}
        data={filteredCourses}
        pagination
        highlightOnHover
        striped
        responsive
        dense
        customStyles={{
          rows: {
            style: {
              minHeight: '60px',
            },
          },
          headCells: {
            style: {
              fontWeight: 'bold',
              fontSize: '14px',
            },
          },
        }}
      />
    </div>
  );
};

export default CourseDisplay;
