import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2 } from 'lucide-react';

const FlatManagement = () => {
  const [flats, setFlats] = useState([]);
  const [apartments, setApartments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingFlat, setEditingFlat] = useState(null);
  const [formData, setFormData] = useState({
    floor_no: '',
    status: 'vacant',
    apartment_id: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchFlats();
    fetchApartments();
  }, []);

  const fetchFlats = async () => {
    try {
      const response = await axios.get('/api/flats');
      setFlats(response.data);
    } catch (error) {
      setError('Error fetching flats');
      console.error('Error fetching flats:', error);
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
      if (editingFlat) {
        await axios.put(`/api/flats/${editingFlat.flat_id}`, { status: formData.status });
      } else {
        await axios.post('/api/flats', formData);
      }
      
      setShowModal(false);
      setEditingFlat(null);
      setFormData({ floor_no: '', status: 'vacant', apartment_id: '' });
      fetchFlats();
    } catch (error) {
      setError(error.response?.data?.message || 'Error saving flat');
    }
  };

  const handleEdit = (flat) => {
    setEditingFlat(flat);
    setFormData({
      floor_no: flat.floor_no,
      status: flat.status,
      apartment_id: flat.apartment_id
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this flat?')) {
      try {
        await axios.delete(`/api/flats/${id}`);
        fetchFlats();
      } catch (error) {
        setError(error.response?.data?.message || 'Error deleting flat');
      }
    }
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      occupied: 'status-occupied',
      vacant: 'status-vacant',
      maintenance: 'status-maintenance'
    };
    return <span className={`status-badge ${statusClasses[status]}`}>{status}</span>;
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Flat Management</h2>
        <button
          className="btn"
          onClick={() => {
            setEditingFlat(null);
            setFormData({ floor_no: '', status: 'vacant', apartment_id: '' });
            setShowModal(true);
          }}
        >
          <Plus size={16} />
          Add Flat
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
      

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Flat ID</th>
              <th>Floor</th>
              <th>Status</th>
              <th>Building</th>
              <th>Tenant</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {flats.map((flat) => (
              <tr key={flat.flat_id}>
                <td>{flat.flat_id}</td>
                <td>{flat.floor_no}</td>
                <td>{getStatusBadge(flat.status)}</td>
                <td>{flat.building_address}</td>
                <td>{flat.tenant_name || 'Vacant'}</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      className="btn btn-secondary"
                      onClick={() => handleEdit(flat)}
                    >
                      <Edit size={14} />
                      Update Status
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(flat.flat_id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{editingFlat ? 'Update Flat Status' : 'Add New Flat'}</h2>
            <form onSubmit={handleSubmit}>
              {!editingFlat && (
                <>
                  <div className="form-group">
                    <label className="form-label">Floor Number</label>
                    <input
                      type="number"
                      className="form-input"
                      value={formData.floor_no}
                      onChange={(e) => setFormData({ ...formData, floor_no: e.target.value })}
                      required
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
                </>
              )}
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
                  <option value="maintenance">Maintenance</option>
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
                  {editingFlat ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FlatManagement;