import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2 } from 'lucide-react';

const ApartmentManagement = () => {
  const [apartments, setApartments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingApartment, setEditingApartment] = useState(null);
  const [formData, setFormData] = useState({
    building_address: '',
    flat_numbers: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchApartments();
  }, []);

  const fetchApartments = async () => {
    try {
      const response = await axios.get('/api/apartments');
      setApartments(response.data);
    } catch (error) {
      setError('Error fetching apartments');
      console.error('Error fetching apartments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (editingApartment) {
        await axios.put(`/api/apartments/${editingApartment.apartment_id}`, formData);
      } else {
        await axios.post('/api/apartments', formData);
      }
      
      setShowModal(false);
      setEditingApartment(null);
      setFormData({ building_address: '', flat_numbers: '' });
      fetchApartments();
    } catch (error) {
      setError(error.response?.data?.message || 'Error saving apartment');
    }
  };

  const handleEdit = (apartment) => {
    setEditingApartment(apartment);
    setFormData({
      building_address: apartment.building_address,
      flat_numbers: apartment.flat_numbers
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this apartment?')) {
      try {
        await axios.delete(`/api/apartments/${id}`);
        fetchApartments();
      } catch (error) {
        setError(error.response?.data?.message || 'Error deleting apartment');
      }
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Apartment Management</h2>
        <button
          className="btn"
          onClick={() => {
            setEditingApartment(null);
            setFormData({ building_address: '', flat_numbers: '' });
            setShowModal(true);
          }}
        >
          <Plus size={16} />
          Add Apartment
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Building Address</th>
              <th>Number of Flats</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {apartments.map((apartment) => (
              <tr key={apartment.apartment_id}>
                <td>{apartment.apartment_id}</td>
                <td>{apartment.building_address}</td>
                <td>{apartment.flat_numbers}</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      className="btn btn-secondary"
                      onClick={() => handleEdit(apartment)}
                    >
                      <Edit size={14} />
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(apartment.apartment_id)}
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
            <h2>{editingApartment ? 'Edit Apartment' : 'Add New Apartment'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Building Address</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.building_address}
                  onChange={(e) => setFormData({ ...formData, building_address: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Number of Flats</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.flat_numbers}
                  onChange={(e) => setFormData({ ...formData, flat_numbers: e.target.value })}
                  required
                />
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
                  {editingApartment ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApartmentManagement;