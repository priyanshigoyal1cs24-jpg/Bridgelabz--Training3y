import React from "react";

function StudentDetails({ student, onBack }) {
  return (
    <section className="panel details-panel">
      <h2>Student Result Details</h2>
      <div className="detail-item"><span>Student Name</span><strong>{student.name}</strong></div>
      <div className="detail-item"><span>Section</span><strong>{student.section}</strong></div>
      <div className="detail-item"><span>Marks</span><strong>{student.marks} / 100</strong></div>
      <div className="detail-item"><span>Grade</span><strong className="grade">{student.grade}</strong></div>
      <button className="secondary" onClick={onBack}>Back to Students</button>
    </section>
  );
}

export default StudentDetails;
