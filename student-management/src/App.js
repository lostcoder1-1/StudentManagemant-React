import React, { useState } from "react";
import initialStudents from "./data/students";
import "./App.css";

function App() {
  const [students, setStudents] = useState(initialStudents);

  const [form, setForm] = useState({
    name: "",
    roll: "",
    course: "",
    semester: "",
    email: ""
  });

  const [editId, setEditId] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      setStudents(
        students.map((student) =>
          student.id === editId
            ? { ...form, id: editId }
            : student
        )
      );
      setEditId(null);
    } else {
      const newStudent = {
        ...form,
        id: Date.now()
      };

      setStudents([...students, newStudent]);
    }

    setForm({
      name: "",
      roll: "",
      course: "",
      semester: "",
      email: ""
    });
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      roll: student.roll,
      course: student.course,
      semester: student.semester,
      email: student.email
    });

    setEditId(student.id);
  };

  const handleDelete = (id) => {
    setStudents(
      students.filter((student) => student.id !== id)
    );

    if (selectedStudent?.id === id) {
      setSelectedStudent(null);
    }

    if (editId === id) {
      handleCancel();
    }
  };

  const handleCancel = () => {
    setForm({
      name: "",
      roll: "",
      course: "",
      semester: "",
      email: ""
    });

    setEditId(null);
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.roll.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App">
      <header className="dashboard-header">
        <div>
          <h1>Student Management System</h1>
          <p>Manage your student records</p>
        </div>
      </header>

      <section className="stats-card">
        <h3>Total Students</h3>
        <h1>{students.length}</h1>
      </section>

      <section className="form-section">
        <h2>
          {editId !== null ? "Edit Student" : "Add New Student"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              type="text"
              name="name"
              placeholder="Student Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="roll"
              placeholder="Roll Number"
              value={form.roll}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="course"
              placeholder="Course"
              value={form.course}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="semester"
              placeholder="Semester"
              value={form.semester}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-buttons">
            <button type="submit" className="add-btn">
              {editId !== null ? "Update Student" : "Add Student"}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="list-section">
        <div className="list-header">
          <h2>Student Records</h2>

          <input
            type="text"
            placeholder="Search by name or roll number"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="student-list">
          {filteredStudents.map((student) => (
            <div className="student-card" key={student.id}>
              <h3>{student.name}</h3>

              <p>
                <strong>Roll Number:</strong> {student.roll}
              </p>

              <p>
                <strong>Course:</strong> {student.course}
              </p>

              <p>
                <strong>Semester:</strong> {student.semester}
              </p>

              <div className="card-buttons">
                <button
                  className="view-btn"
                  onClick={() => setSelectedStudent(student)}
                >
                  View Details
                </button>

                <button
                  className="edit-btn"
                  onClick={() => handleEdit(student)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(student.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedStudent && (
        <div
          className="popup-overlay"
          onClick={() => setSelectedStudent(null)}
        >
          <div
            className="popup-content"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Student Details</h2>

            <p>
              <strong>Name:</strong> {selectedStudent.name}
            </p>

            <p>
              <strong>Roll Number:</strong> {selectedStudent.roll}
            </p>

            <p>
              <strong>Course:</strong> {selectedStudent.course}
            </p>

            <p>
              <strong>Semester:</strong> {selectedStudent.semester}
            </p>

            <p>
              <strong>Email:</strong> {selectedStudent.email}
            </p>

            <button
              className="close-btn"
              onClick={() => setSelectedStudent(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;