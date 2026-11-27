
import { useEffect, useState } from 'react';
import './AdminDashboard.css';

function AdminDashboard({ onLogout }) {
  const [activities, setActivities] = useState([]);
  const [volunteers, setVolunteers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [volunteerLoading, setVolunteerLoading] = useState(true);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedActivity, setSelectedActivity] = useState('');

  const [searchTerm, setSearchTerm] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState('');

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchActivities = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/activities');
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to load activities');
      }

      setActivities(data.activities);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchVolunteers = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/volunteers');
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to load volunteers');
      }

      setVolunteers(data.volunteers);
    } catch (err) {
      setError(err.message);
    } finally {
      setVolunteerLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
    fetchVolunteers();
  }, []);

  const handleRegistration = async (e) => {
    e.preventDefault();

    setMessage('');
    setError('');
    setSubmitting(true);

    try {
      const response = await fetch('http://localhost:5000/api/volunteers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          activity: selectedActivity
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Registration failed');
      }

      setMessage('Volunteer registered successfully!');
      setName('');
      setEmail('');
      setSelectedActivity('');

      await fetchActivities();
      await fetchVolunteers();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteVolunteer = async (volunteerId, volunteerName) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${volunteerName}?`
    );

    if (!confirmed) return;

    setMessage('');
    setError('');
    setDeletingId(volunteerId);

    try {
      const response = await fetch(
        `http://localhost:5000/api/volunteers/${volunteerId}`,
        {
          method: 'DELETE'
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to delete volunteer');
      }

      setMessage('Volunteer deleted successfully!');

      await fetchVolunteers();
      await fetchActivities();
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId('');
    }
  };

  const filteredVolunteers = volunteers.filter((volunteer) => {
    const search = searchTerm.toLowerCase();

    return (
      volunteer.name.toLowerCase().includes(search) ||
      volunteer.email.toLowerCase().includes(search) ||
      volunteer.activity?.name?.toLowerCase().includes(search)
    );
  });

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>Maatram</h1>
        <button onClick={onLogout}>Logout</button>
      </header>

      <main className="dashboard-content">
        <h2>Volunteering Management</h2>
        <p>Welcome to Admin Dashboard</p>

        <section className="registration-section">
          <h2>Volunteer Registration</h2>
          <p>Register a student for a volunteering activity.</p>

          <form onSubmit={handleRegistration}>
            <label>Student Name</label>
            <input
              type="text"
              placeholder="Enter student name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Select Activity</label>
            <select
              value={selectedActivity}
              onChange={(e) => setSelectedActivity(e.target.value)}
              required
            >
              <option value="">Choose an activity</option>

              {activities.map((activity) => (
                <option key={activity._id} value={activity._id}>
                  {activity.name}
                </option>
              ))}
            </select>

            <button type="submit" disabled={submitting}>
              {submitting ? 'Registering...' : 'Register Volunteer'}
            </button>
          </form>
        </section>

        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}

        <h2>Activity Overview</h2>

        {loading && <p>Loading activities...</p>}

        {!loading && (
          <div className="activity-grid">
            {activities.map((activity) => (
              <div className="activity-card" key={activity._id}>
                <h3>{activity.name}</h3>
                <p>Volunteer Count</p>
                <h2>{activity.volunteerCount}</h2>
              </div>
            ))}
          </div>
        )}

        <section className="volunteer-list-section">
          <h2>Registered Volunteers</h2>

          <input
            type="text"
            className="volunteer-search"
            placeholder="Search by name, email or activity..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {volunteerLoading && <p>Loading volunteers...</p>}

          {!volunteerLoading && filteredVolunteers.length === 0 && (
            <p>No matching volunteers found.</p>
          )}

          {!volunteerLoading && filteredVolunteers.length > 0 && (
            <div className="volunteer-table-wrapper">
              <table className="volunteer-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Activity</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredVolunteers.map((volunteer) => (
                    <tr key={volunteer._id}>
                      <td>{volunteer.name}</td>
                      <td>{volunteer.email}</td>
                      <td>
                        {volunteer.activity?.name || 'Activity unavailable'}
                      </td>
                      <td>
                        <button
                          className="delete-btn"
                          onClick={() =>
                            handleDeleteVolunteer(
                              volunteer._id,
                              volunteer.name
                            )
                          }
                          disabled={deletingId === volunteer._id}
                        >
                          {deletingId === volunteer._id
                            ? 'Deleting...'
                            : 'Delete'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
