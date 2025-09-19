import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2 } from 'lucide-react';

const TenantManagement = () => {
  const [tenants, setTenants] = useState([]);
  const [flats, setFlats] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingTenant, setEditingTenant] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone_no: '',
    email: '',
    password: '',
    flat_id: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTenants();
    fetchFlats();
  }, []);

  const fetchTenants = async () => {
    try {
      const response = await axios.get('/api/tenants');
      setTenants(response.data);
    } catch (error) {
      setError('Error fetching tenants');
      console.error('Error fetching tenants:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFlats = async () => {
    try {
      const response = await axios.get('/api/flats');
      setFlats(response.data.filter(flat => flat.status === 'vacant' || flat.tenant_name));
    } catch (error) {
      console.error('Error fetching flats:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (editingTenant) {
        const updateData = { name: formData.name, phone_no: formData.phone_no, email: formData.email };
        await axios.put(`/api/tenants/${editingTenant.tenant_id}`, updateData);
      } else {
        await axios.post('/api/tenants', formData);
      }
      
      setShowModal(false);
      setEditingTenant(null);
      setFormData({ name: '', phone_no: '', email: '', password: '', flat_id: '' });
      fetchTenants();
    } catch (error) {
      setError(error.response?.data?.message || 'Error saving tenant');
    }
  };

  const handleEdit = (tenant) => {
    setEditingTenant(tenant);
    setFormData({
      name: tenant.name,
      phone_no: tenant.phone_no,
      email: tenant.email,
      password: '',
      flat_id: tenant.flat_id
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this tenant?')) {
      try {
        await axios.delete(`/api/tenants/${id}`);
        fetchTenants();
      } catch (error) {
        setError(error.response?.data?.message || 'Error deleting tenant');
      }
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Tenant Management</h2>
        <button
          className="btn"
          onClick={() => {
            setEditingTenant(null);
            setFormData({ name: '', phone_no: '', email: '', password: '', flat_id: '' });
            setShowModal(true);
          }}
        >
          <Plus size={16} />
          Add Tenant
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
      

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Floor</th>
              <th>Building</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tenants.map((tenant) => (
              <tr key={tenant.tenant_id}>
                <td>{tenant.tenant_id}</td>
                <td>{tenant.name}</td>
                <td>{tenant.phone_no}</td>
                <td>{tenant.email}</td>
                <td>{tenant.floor_no || 'N/A'}</td>
                <td>{tenant.building_address || 'N/A'}</td>
                <td>
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleEdit(tenant)}
                  >
                    <Edit size={14} />
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(tenant.tenant_id)}
                    style={{ marginLeft: '0.5rem' }}
                  >
                    <Trash2 size={14} />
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
            <h2>{editingTenant ? 'Edit Tenant' : 'Add New Tenant'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Name</label>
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
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              {!editingTenant && (
                <>
                  <div className="form-group">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-input"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Flat</label>
                    <select
                      className="form-input"
                      value={formData.flat_id}
                      onChange={(e) => setFormData({ ...formData, flat_id: e.target.value })}
                      required
                    >
                      <option value="">Select Flat</option>
                      {flats.filter(flat => flat.status === 'vacant').map((flat) => (
                        <option key={flat.flat_id} value={flat.flat_id}>
                          Floor {flat.floor_no} - {flat.building_address}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn">
                  {editingTenant ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TenantManagement;