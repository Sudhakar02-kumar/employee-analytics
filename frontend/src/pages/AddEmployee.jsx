import { useState } from 'react';
import API from '../api/axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const AddEmployee = () => {
  const [form, setForm] = useState({
    name: '', email: '', department: '', skills: '', performanceScore: '', experience: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        skills: form.skills.split(',').map(s => s.trim()).filter(Boolean),
        performanceScore: Number(form.performanceScore),
        experience: Number(form.experience),
      };
      await API.post('/employees', payload);
      toast.success('Employee added successfully!');
      navigate('/employees');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error adding employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">➕ Add New Employee</h1>
      <p className="page-subtitle">Fill in the details to register a new employee</p>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name *</label>
              <input type="text" placeholder="Aman Verma"
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input type="email" placeholder="aman@gmail.com"
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Department *</label>
              <select value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} required>
                <option value="">Select Department</option>
                <option>Development</option>
                <option>Design</option>
                <option>Marketing</option>
                <option>HR</option>
                <option>Finance</option>
                <option>Operations</option>
              </select>
            </div>
            <div className="form-group">
              <label>Performance Score (0-100) *</label>
              <input type="number" placeholder="85" min="0" max="100"
                value={form.performanceScore} onChange={e => setForm({ ...form, performanceScore: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Years of Experience *</label>
              <input type="number" placeholder="3" min="0"
                value={form.experience} onChange={e => setForm({ ...form, experience: e.target.value })} required />
            </div>
            <div className="form-group full-width">
              <label>Skills (comma-separated) *</label>
              <input type="text" placeholder="React, Node.js, MongoDB"
                value={form.skills} onChange={e => setForm({ ...form, skills: e.target.value })} required />
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => navigate('/employees')}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Adding...' : 'Add Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEmployee;