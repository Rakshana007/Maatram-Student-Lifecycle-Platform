
import { useState } from 'react'
import './Login.css'

function Admissions({ onBack }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    department: '',
    yearOfStudy: ''
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setSuccess(false)

    try {
      const response = await fetch(
        'http://localhost:5000/api/students/add',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            ...form,
            yearOfStudy: Number(form.yearOfStudy),
            admissionYear: new Date().getFullYear()
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save student')
      }

      setSuccess(true)
      setMessage('Student details saved successfully!')

      setForm({
        name: '',
        email: '',
        phone: '',
        college: '',
        department: '',
        yearOfStudy: ''
      })
    } catch (error) {
      setMessage(error.message || 'Backend connection failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <button className="back-btn" onClick={onBack}>
          ← Back to Dashboard
        </button>

        <h1>Student Admissions</h1>
        <p>Add student details to MAATRAM</p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input name="name" value={form.name}
            onChange={handleChange} required />

          <label>Email Address</label>
          <input name="email" type="email" value={form.email}
            onChange={handleChange} required />

          <label>Phone Number</label>
          <input name="phone" value={form.phone}
            onChange={handleChange} />

          <label>College</label>
          <input name="college" value={form.college}
            onChange={handleChange} />

          <label>Department</label>
          <select name="department" value={form.department}
            onChange={handleChange} required>
            <option value="">Select Department</option>
            <option value="ECE">ECE</option>
            <option value="CSE">CSE</option>
            <option value="EEE">EEE</option>
            <option value="MECH">Mechanical</option>
            <option value="CIVIL">Civil</option>
          </select>

          <label>Year of Study</label>
          <select name="yearOfStudy" value={form.yearOfStudy}
            onChange={handleChange} required>
            <option value="">Select Year</option>
            <option value="1">First Year</option>
            <option value="2">Second Year</option>
            <option value="3">Third Year</option>
            <option value="4">Fourth Year</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save Student'}
          </button>
        </form>

        {message && (
          <p style={{ color: success ? 'green' : 'red' }}>
            {message}
          </p>
        )}
      </div>
    </div>
  )
}

export default Admissions
