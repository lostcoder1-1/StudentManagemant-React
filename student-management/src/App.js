
import React, { useState } from "react";
import initialStudents from "./data/students";
import "./App.css";

function App() {

  const [students, setStudents] = useState(initialStudents);

  return (
    <div className="App">

      <h1>Student Management Dashboard</h1>

      <h2>Total Students: {students.length}</h2>

      <div className="student-list">

        {students.map((student) => (
          <div className="student-card" key={student.id}>

            <h3>{student.name}</h3>

            <p>Roll Number: {student.roll}</p>

            <p>Course: {student.course}</p>

            <p>Semester: {student.semester}</p>

            <button>View Details</button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default App;
