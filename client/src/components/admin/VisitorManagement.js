import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Clock } from 'lucide-react';

const VisitorManagement = () => {
  const [visitors, setVisitors] = useState([]);
  const [apartments, setApartments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone_no: '',
    visit_date: new Date().toISOString().split('T')[0],
    entry_time: new Date().toTimeString().split(' ')[0].substring(0, 5),
    purpose_of_visit: '',
    apartment_id: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchVisitors();
    fetchApartments();
  }, []);

  const fetchVisitors = async () => {
    try {
      const response = await axios.get('/api/visitors');
      setVisitors(response.data);
    } catch (error) {
      setError('Error fetching visitors');
      console.error('Error fetching visitors:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchApartments = async () => {
    try {
      const response = await axios.get('/api/apartments');
      setApartments(response.data);
    } catch (error) {
      console.error('Error fetching apartments:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await axios.post('/api/visitors', formData);
      setShowModal(false);
      setFormData({
        name: '',
        phone_no: '',
        visit_date: new Date().toISOString().split('T')[0],
        entry_time: new Date().toTimeString().split(' ')[0].substring(0, 5),
        purpose_of_visit: '',
        apartment_id: ''
      });
      fetchVisitors();
    } catch (error) {
      setError(error.response?.data?.message || 'Error registering visitor');
    }
  };

  const handleExit = async (visitorId) => {
    try {
      const exitTime = new Date().toTimeString().split(' ')[0].substring(0, 5);
      await axios.put(`/api/visitors/${visitorId}/exit`, { exit_time: exitTime });
      fetchVisitors();
    } catch (error) {
      setError('Error updating exit time');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Visitor Management</h2>
        <button
          className="btn"
          onClick={() => setShowModal(true)}
        >
          <Plus size={16} />
          Register Visitor
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Visit Date</th>
              <th>Entry Time</th>
              <th>Exit Time</th>
              <th>Purpose</th>
              <th>Building</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visitors.map((visitor) => (
              <tr key={visitor.visitor_id}>
                <td>{visitor.name}</td>
                <td>{visitor.phone_no}</td>
                <td>{new Date(visitor.visit_date).toLocaleDateString()}</td>
                <td>{visitor.entry_time}</td>
                <td>{visitor.exit_time || 'Still visiting'}</td>
                <td>{visitor.purpose_of_visit}</td>
                <td>{visitor.building_address}</td>
                <td>
                  {!visitor.exit_time && (
                    <button
                      className="btn btn-secondary"
                      onClick={() => handleExit(visitor.visitor_id)}
                    >
                      <Clock size={14} />
                      Mark Exit
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Register New Visitor</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Visitor Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  className="form-input"
                  value={formData.phone_no}
                  onChange={(e) => setFormData({ ...formData, phone_no: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Visit Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={formData.visit_date}
                  onChange={(e) => setFormData({ ...formData, visit_date: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Entry Time</label>
                <input
                  type="time"
                  className="form-input"
                  value={formData.entry_time}
                  onChange={(e) => setFormData({ ...formData, entry_time: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Purpose of Visit</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.purpose_of_visit}
                  onChange={(e) => setFormData({ ...formData, purpose_of_visit: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Apartment</label>
                <select
                  className="form-input"
                  value={formData.apartment_id}
                  onChange={(e) => setFormData({ ...formData, apartment_id: e.target.value })}
                  required
                >
                  <option value="">Select Apartment</option>
                  {apartments.map((apartment) => (
                    <option key={apartment.apartment_id} value={apartment.apartment_id}>
                      {apartment.building_address}
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn">
                  Register Visitor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default VisitorManagement;