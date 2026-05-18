import { useState, useEffect } from 'react';
import API from '../api/axios';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, avgScore: 0, topDept: '', topEmployee: null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await API.get('/employees');
        if (data.length === 0) { setLoading(false); return; }

        const avgScore = Math.round(data.reduce((a, e) => a + e.performanceScore, 0) / data.length);
        const deptCount = {};
        data.forEach(e => deptCount[e.department] = (deptCount[e.department] || 0) + 1);
        const topDept = Object.keys(deptCount).sort((a, b) => deptCount[b] - deptCount[a])[0];
        const topEmployee = data[0];

        setStats({ total: data.length, avgScore, topDept, topEmployee });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="page-container"><div className="loader"></div></div>;

  return (
    <div className="page-container">
      <h1 className="page-title">📊 Dashboard</h1>
      <p className="page-subtitle">Overview of your workforce analytics</p>

      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-icon">👥</div>
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Employees</div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon">📈</div>
          <div className="stat-value">{stats.avgScore}%</div>
          <div className="stat-label">Avg Performance Score</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon">🏆</div>
          <div className="stat-value">{stats.topDept || 'N/A'}</div>
          <div className="stat-label">Top Department</div>
        </div>
        <div className="stat-card orange">
          <div className="stat-icon">⭐</div>
          <div className="stat-value">{stats.topEmployee?.name || 'N/A'}</div>
          <div className="stat-label">Top Performer</div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-grid">
          <Link to="/add-employee" className="action-card">
            <span>➕</span><p>Add Employee</p>
          </Link>
          <Link to="/employees" className="action-card">
            <span>📋</span><p>View All Employees</p>
          </Link>
          <Link to="/ai" className="action-card">
            <span>🤖</span><p>AI Recommendations</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;