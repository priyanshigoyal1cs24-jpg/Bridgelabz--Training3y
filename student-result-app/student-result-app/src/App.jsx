import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import { getStudents, addStudent, updateStudent, deleteStudent } from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list");
  const [editingStudent, setEditingStudent] = useState(null);
  const [message, setMessage] = useState("");

  async function loadStudents() {
    try {
      const data = await getStudents();
      setStudents(data);
      setMessage("Student records loaded.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  function openAddForm() {
    setEditingStudent(null);
    setMode("form");
    setMessage("");
  }

  function openEditForm(student) {
    setEditingStudent(student);
    setMode("form");
    setMessage("");
  }

  async function handleFormSubmit(studentData) {
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, studentData);
        alert("Student updated successfully. Click Load Students to refresh the list.");
      } else {
        await addStudent(studentData);
        alert("Student added successfully. Click Load Students to view the updated list.");
      }
      setMode("list");
      setEditingStudent(null);
      setMessage("Click Load Students to refresh the records.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm("Are you sure you want to delete this student?");
    if (!confirmed) return;
    try {
      await deleteStudent(id);
      alert("Student deleted successfully. Click Load Students to refresh the list.");
      setMessage("Click Load Students to refresh the records.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="app">
      <header className="header">
        <div className="header-icon">SR</div>
        <div>
          <h1>Student Result Management</h1>
          <p>Manage student records and academic results</p>
        </div>
      </header>

      {message && <p className="message">{message}</p>}

      {mode === "list" && (
        <StudentList
          students={students}
          onLoad={loadStudents}
          onAdd={openAddForm}
          onEdit={openEditForm}
          onDelete={handleDelete}
          onView={(student) => {
            setSelectedStudent(student);
            setMode("details");
          }}
        />
      )}

      {mode === "form" && (
        <StudentForm
          key={editingStudent ? editingStudent.id : "new"}
          student={editingStudent}
          onSubmit={handleFormSubmit}
          onCancel={() => setMode("list")}
        />
      )}

      {mode === "details" && selectedStudent && (
        <StudentDetails
          student={selectedStudent}
          onBack={() => setMode("list")}
        />
      )}
    </main>
  );
}

export default App;
