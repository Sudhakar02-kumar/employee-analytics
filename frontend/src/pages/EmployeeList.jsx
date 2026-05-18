import { useState, useEffect } from 'react';
import API from '../api/axios';
import toast from 'react-hot-toast';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchEmployees = async () => {
    try {
      const params = {};
      if (search) params.name = search;
      if (deptFilter) params.department = deptFilter;
      const { data } = await API.get('/employees/search', { params });
      setEmployees(data);
    } catch (err) {
      toast.error('Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEmployees(); }, [search, deptFilter]);

  const handleDelete = async (id) => {
    if (!confirm('Delete this employee?')) return;
    try {
      await API.delete(`/employees/${id}`);
      toast.success('Employee deleted');
      fetchEmployees();
    } catch {
      toast.error('Delete failed');
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'score-high';
    if (score >= 60) return 'score-medium';
    return 'score-low';
  };

  if (loading) return <div className="page-container"><div className="loader"></div></div>;

  return (
    <div className="page-container">
      <h1 className="page-title">👥 Employee Directory</h1>
      <p className="page-subtitle">{employees.length} employees found</p>

      <div className="search-bar">
        <input type="text" placeholder="🔍 Search by name..."
          value={search} onChange={e => setSearch(e.target.value)} />
        <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)}>
          <option value="">All Departments</option>
          <option>Development</option><option>Design</option>
          <option>Marketing</option><option>HR</option>
          <option>Finance</option><option>Operations</option>
        </select>
        <button className="btn-secondary" onClick={() => { setSearch(''); setDeptFilter(''); }}>Clear</button>
      </div>

      {employees.length === 0 ? (
        <div className="empty-state">
          <p>No employees found. Add some!</p>
        </div>
      ) : (
        <div className="employee-grid">
          {employees.map((emp, i) => (
            <div key={emp._id} className="employee-card">
              <div className="emp-rank">#{i + 1}</div>
              <div className="emp-avatar">{emp.name.charAt(0).toUpperCase()}</div>
              <div className="emp-info">
                <h3>{emp.name}</h3>
                <p className="emp-email">{emp.email}</p>
                <span className="emp-dept">{emp.department}</span>
              </div>
              <div className="emp-stats">
                <div className={`score-badge ${getScoreColor(emp.performanceScore)}`}>
                  {emp.performanceScore}%
                </div>
                <p>{emp.experience} yrs exp</p>
              </div>
              <div className="emp-skills">
                {emp.skills.slice(0, 3).map(s => <span key={s} className="skill-tag">{s}</span>)}
                {emp.skills.length > 3 && <span className="skill-tag">+{emp.skills.length - 3}</span>}
              </div>
              <button className="btn-delete" onClick={() => handleDelete(emp._id)}>🗑 Delete</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmployeeList;