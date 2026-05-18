import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const name = localStorage.getItem('userName') || 'HR Admin';

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">⚡ EmpAnalytics</div>
      <div className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/employees">Employees</Link>
        <Link to="/add-employee">Add Employee</Link>
        <Link to="/ai">AI Insights</Link>
      </div>
      <div className="nav-user">
        <span>👤 {name}</span>
        <button onClick={logout} className="btn-logout">Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;