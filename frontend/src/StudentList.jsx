
import { useEffect, useState } from 'react'

function StudentList({ onBack }) {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({})

  const fetchStudents = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/students')
      const data = await response.json()

      if (!response.ok) throw new Error(data.message)

      setStudents(data.data)
    } catch (error) {
      alert(error.message || 'Unable to load students')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  const startEdit = (student) => {
    setEditingId(student._id)
    setEditForm({
      name: student.name || '',
      email: student.email || '',
      phone: student.phone || '',
      college: student.college || '',
      department: student.department || '',
      yearOfStudy: student.yearOfStudy || ''
    })
  }

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    })
  }

  const saveEdit = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/students/${editingId}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...editForm,
            yearOfStudy: Number(editForm.yearOfStudy)
          })
        }
      )

      const data = await response.json()
      if (!response.ok) throw new Error(data.message)

      setEditingId(null)
      fetchStudents()
      alert('Student updated successfully!')
    } catch (error) {
      alert(error.message || 'Update failed')
    }
  }

  const deleteStudent = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) {
      return
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/students/${id}`,
        { method: 'DELETE' }
      )

      const data = await response.json()
      if (!response.ok) throw new Error(data.message)

      fetchStudents()
      alert('Student deleted successfully!')
    } catch (error) {
      alert(error.message || 'Delete failed')
    }
  }

  return (
    <div style={{ padding: '30px', minHeight: '100vh', background: '#E5E8CE' }}>
      <button onClick={onBack}>← Back to Dashboard</button>

      <h1>Student Management</h1>
      <p>View, edit and manage student records</p>

      {loading ? (
        <p>Loading students...</p>
      ) : students.length === 0 ? (
        <p>No student records found.</p>
      ) : (
        students.map((student) => (
          <div
            key={student._id}
            style={{
              background: 'white',
              padding: '20px',
              margin: '15px 0',
              borderRadius: '10px'
            }}
          >
            {editingId === student._id ? (
              <>
                <h3>Edit Student</h3>

                {['name', 'email', 'phone', 'college', 'department', 'yearOfStudy'].map((field) => (
                  <div key={field} style={{ margin: '10px 0' }}>
                    <label>{field}</label>
                    <input
                      name={field}
                      value={editForm[field]}
                      onChange={handleEditChange}
                      style={{ display: 'block', padding: '8px', width: '100%' }}
                    />
                  </div>
                ))}

                <button onClick={saveEdit}>Save Changes</button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <h3>{student.name}</h3>
                <p>Email: {student.email}</p>
                <p>Phone: {student.phone || '-'}</p>
                <p>College: {student.college || '-'}</p>
                <p>Department: {student.department || '-'}</p>
                <p>Year of Study: {student.yearOfStudy || '-'}</p>

                <button onClick={() => startEdit(student)}>Edit</button>
                <button onClick={() => deleteStudent(student._id)}>
                  Delete
                </button>
              </>
            )}
          </div>
        ))
      )}
    </div>
  )
}

export default StudentList
