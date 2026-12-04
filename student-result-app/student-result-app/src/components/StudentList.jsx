import React from "react";

function StudentList({ students, onLoad, onAdd, onEdit, onDelete, onView }) {
  return (
    <section className="panel">
      <div className="toolbar">
        <h2>Student Records</h2>
        <div className="actions">
          <button onClick={onLoad}>Load Students</button>
          <button className="primary" onClick={onAdd}>Add Student</button>
        </div>
      </div>
      {students.length === 0 ? (
        <p className="empty">No students loaded. Click Load Students to view records.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Section</th>
                <th>Marks</th>
                <th>Grade</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.section}</td>
                  <td>{student.marks}</td>
                  <td><span className="grade">{student.grade}</span></td>
                  <td>
                    <div className="table-actions">
                      <button className="view" onClick={() => onView(student)}>View</button>
                      <button className="edit" onClick={() => onEdit(student)}>Edit</button>
                      <button className="delete" onClick={() => onDelete(student.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentList;
