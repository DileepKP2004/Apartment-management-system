import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit } from 'lucide-react';

const ParkingManagement = () => {
  const [parkingSlots, setParkingSlots] = useState([]);
  const [flats, setFlats] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingSlot, setEditingSlot] = useState(null);
  const [formData, setFormData] = useState({
    status: 'vacant',
    flat_id: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchParkingSlots();
    fetchFlats();
  }, []);

  const fetchParkingSlots = async () => {
    try {
      const response = await axios.get('/api/parking');
      setParkingSlots(response.data);
    } catch (error) {
      setError('Error fetching parking slots');
      console.error('Error fetching parking slots:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFlats = async () => {
    try {
      const response = await axios.get('/api/flats');
      setFlats(response.data);
    } catch (error) {
      console.error('Error fetching flats:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (editingSlot) {
        await axios.put(`/api/parking/${editingSlot.slot_id}`, formData);
      } else {
        await axios.post('/api/parking', formData);
      }
      
      setShowModal(false);
      setEditingSlot(null);
      setFormData({ status: 'vacant', flat_id: '' });
      fetchParkingSlots();
    } catch (error) {
      setError(error.response?.data?.message || 'Error saving parking slot');
    }
  };

  const handleEdit = (slot) => {
    setEditingSlot(slot);
    setFormData({
      status: slot.status,
      flat_id: slot.flat_id || ''
    });
    setShowModal(true);
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      occupied: 'status-occupied',
      vacant: 'status-vacant'
    };
    return <span className={`status-badge ${statusClasses[status]}`}>{status}</span>;
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Parking Management</h2>
        <button
          className="btn"
          onClick={() => {
            setEditingSlot(null);
            setFormData({ status: 'vacant', flat_id: '' });
            setShowModal(true);
          }}
        >
          <Plus size={16} />
          Add Parking Slot
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
      

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Slot ID</th>
              <th>Status</th>
              <th>Floor</th>
              <th>Building</th>
              <th>Tenant</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {parkingSlots.map((slot) => (
              <tr key={slot.slot_id}>
                <td>{slot.slot_id}</td>
                <td>{getStatusBadge(slot.status)}</td>
                <td>{slot.floor_no || 'N/A'}</td>
                <td>{slot.building_address || 'N/A'}</td>
                <td>{slot.tenant_name || 'Unassigned'}</td>
                <td>
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleEdit(slot)}
                  >
                    <Edit size={14} />
                    Update
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{editingSlot ? 'Update Parking Slot' : 'Add New Parking Slot'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select
                  className="form-input"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  required
                >
                  <option value="vacant">Vacant</option>
                  <option value="occupied">Occupied</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Assign to Flat (Optional)</label>
                <select
                  className="form-input"
                  value={formData.flat_id}
                  onChange={(e) => setFormData({ ...formData, flat_id: e.target.value })}
                >
                  <option value="">Unassigned</option>
                  {flats.map((flat) => (
                    <option key={flat.flat_id} value={flat.flat_id}>
                      Floor {flat.floor_no} - {flat.building_address}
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
                  {editingSlot ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParkingManagement;