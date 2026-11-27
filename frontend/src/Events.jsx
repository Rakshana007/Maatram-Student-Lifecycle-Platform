
import { useEffect, useState } from 'react'

function Events({ onBack }) {
  const [students, setStudents] = useState([])
  const [studentId, setStudentId] = useState('')
  const [year, setYear] = useState(String(new Date().getFullYear()))
  const [attendance, setAttendance] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/students')
        const data = await response.json()

        if (!response.ok) throw new Error(data.message)

        setStudents(data.data || [])
      } catch (error) {
        setMessage(error.message || 'Unable to load students')
      }
    }

    fetchStudents()
  }, [])

  const handleStudentChange = (id) => {
    setStudentId(id)
    const selectedStudent = students.find((student) => student._id === id)

    const existingRecord = selectedStudent?.sangamamAttendance?.find(
      (record) => record.year === Number(year)
    )

    setAttendance(
      existingRecord
        ? existingRecord.attended ? 'attended' : 'not-attended'
        : ''
    )
  }

  const handleYearChange = (value) => {
    setYear(value)

    const selectedStudent = students.find(
      (student) => student._id === studentId
    )

    const existingRecord = selectedStudent?.sangamamAttendance?.find(
      (record) => record.year === Number(value)
    )

    setAttendance(
      existingRecord
        ? existingRecord.attended ? 'attended' : 'not-attended'
        : ''
    )
  }

  const saveAttendance = async (e) => {
    e.preventDefault()

    if (!studentId || !attendance) {
      setMessage('Please select a student and attendance status.')
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const student = students.find((item) => item._id === studentId)

      const updatedAttendance = [
        ...(student.sangamamAttendance || []).filter(
          (record) => record.year !== Number(year)
        ),
        {
          year: Number(year),
          attended: attendance === 'attended'
        }
      ]

      const response = await fetch(
        `http://localhost:5000/api/students/${studentId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            sangamamAttendance: updatedAttendance
          })
        }
      )

      const data = await response.json()

      if (!response.ok) throw new Error(data.message)

      setStudents((previous) =>
        previous.map((item) =>
          item._id === studentId ? data.data : item
        )
      )

      setMessage('Sangamam attendance saved successfully!')
    } catch (error) {
      setMessage(error.message || 'Unable to save attendance')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#E5E8CE',
      padding: '30px'
    }}>
      <button onClick={onBack}>← Back to Dashboard</button>

      <h1>Sangamam Event Management</h1>
      <p>Manage yearly student attendance</p>

      <form
        onSubmit={saveAttendance}
        style={{
          background: 'white',
          padding: '25px',
          borderRadius: '12px',
          maxWidth: '450px'
        }}
      >
        <h2>Sangamam</h2>

        <label>Select Student</label>
        <select
          value={studentId}
          onChange={(e) => handleStudentChange(e.target.value)}
          required
          style={{ display: 'block', width: '100%', padding: '10px', margin: '10px 0' }}
        >
          <option value="">Select Student</option>
          {students.map((student) => (
            <option key={student._id} value={student._id}>
              {student.name} - {student.email}
            </option>
          ))}
        </select>

        <label>Event Year</label>
        <input
          type="number"
          value={year}
          onChange={(e) => handleYearChange(e.target.value)}
          required
          style={{ display: 'block', width: '100%', padding: '10px', margin: '10px 0' }}
        />

        <label>Attendance Status</label>
        <select
          value={attendance}
          onChange={(e) => setAttendance(e.target.value)}
          required
          style={{ display: 'block', width: '100%', padding: '10px', margin: '10px 0' }}
        >
          <option value="">Select Attendance</option>
          <option value="attended">Attended</option>
          <option value="not-attended">Not Attended</option>
        </select>

        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Save Attendance'}
        </button>

        {message && <p>{message}</p>}
      </form>
    </div>
  )
}

export default Events
