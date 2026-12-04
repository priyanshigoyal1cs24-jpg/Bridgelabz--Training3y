import React, { useState } from "react";

function StudentForm({ student, onSubmit, onCancel }) {
  const [name, setName] = useState(student ? student.name : "");
  const [section, setSection] = useState(student ? student.section : "");
  const [marks, setMarks] = useState(student ? student.marks : "");
  const [grade, setGrade] = useState(student ? student.grade : "");

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      name: name.trim(),
      section: section.trim().toUpperCase(),
      marks: Number(marks),
      grade: grade.trim().toUpperCase()
    });
  }

  return (
    <section className="panel form-panel">
      <h2>{student ? "Edit Student" : "Add Student"}</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Student Name</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} required />

        <label htmlFor="section">Section</label>
        <input id="section" value={section} onChange={(e) => setSection(e.target.value)} required />

        <label htmlFor="marks">Marks</label>
        <input id="marks" type="number" min="0" max="100" value={marks} onChange={(e) => setMarks(e.target.value)} required />

        <label htmlFor="grade">Grade</label>
        <input id="grade" value={grade} onChange={(e) => setGrade(e.target.value)} required />

        <div className="form-actions">
          <button className="primary" type="submit">{student ? "Save Changes" : "Add Student"}</button>
          <button className="secondary" type="button" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
