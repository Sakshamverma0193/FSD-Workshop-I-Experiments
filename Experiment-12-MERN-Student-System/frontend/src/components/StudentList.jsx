export default function StudentList({ students, loading, deletingId, onDeleteStudent }) {
  return (
    <section className="card" aria-labelledby="student-list-heading">
      <div className="list-header">
        <h2 id="student-list-heading">Students</h2>
        <span className="badge">{students.length} total</span>
      </div>

      {loading ? (
        <p className="state-text" role="status">
          Loading student records...
        </p>
      ) : students.length === 0 ? (
        <p className="state-text">No student records yet. Add a student above to get started.</p>
      ) : (
        <div className="table-wrap">
          <table className="student-table">
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Age</th>
                <th>Branch</th>
                <th className="action-col">Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td className="mono">{student.rollNo}</td>
                  <td>{student.name}</td>
                  <td>{student.age}</td>
                  <td>{student.branch}</td>
                  <td className="action-col">
                    <button
                      type="button"
                      className="btn btn-danger"
                      disabled={deletingId === student._id}
                      onClick={() => onDeleteStudent(student._id, student.name)}
                      aria-label={`Delete ${student.name}`}
                    >
                      {deletingId === student._id ? "Deleting..." : "Delete"}
                    </button>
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
