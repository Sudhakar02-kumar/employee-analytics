import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import AddEmployee from './pages/AddEmployee';
import EmployeeList from './pages/EmployeeList';
import AIRecommendations from './pages/AIRecommendations';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={
          <ProtectedRoute><Navbar /><Dashboard /></ProtectedRoute>
        } />
        <Route path="/add-employee" element={
          <ProtectedRoute><Navbar /><AddEmployee /></ProtectedRoute>
        } />
        <Route path="/employees" element={
          <ProtectedRoute><Navbar /><EmployeeList /></ProtectedRoute>
        } />
        <Route path="/ai" element={
          <ProtectedRoute><Navbar /><AIRecommendations /></ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;