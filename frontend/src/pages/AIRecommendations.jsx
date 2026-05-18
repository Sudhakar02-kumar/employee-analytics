import { useState, useEffect } from 'react';
import API from '../api/axios';
import toast from 'react-hot-toast';

const AIRecommendations = () => {
  const [employees, setEmployees] = useState([]);
  const [recommendation, setRecommendation] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    API.get('/employees').then(({ data }) => {
      setEmployees(data);
      setFetching(false);
    }).catch(() => setFetching(false));
  }, []);

  const getAIRecommendations = async () => {
    if (employees.length === 0) return toast.error('No employees to analyze!');
    setLoading(true);
    setRecommendation('');
    try {
      const { data } = await API.post('/ai/recommend', { employees });
      setRecommendation(data.recommendation);
      toast.success('AI analysis complete!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'AI service error');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="page-container"><div className="loader"></div></div>;

  return (
    <div className="page-container">
      <h1 className="page-title">🤖 AI Recommendations</h1>
      <p className="page-subtitle">Powered by OpenRouter AI — Get smart HR insights</p>

      <div className="ai-header-card">
        <div className="ai-info">
          <h3>📊 {employees.length} Employees Ready for Analysis</h3>
          <p>AI will analyze performance scores, skills, and experience to provide promotion recommendations, training suggestions, and rankings.</p>
        </div>
        <button className="btn-ai" onClick={getAIRecommendations} disabled={loading}>
          {loading ? (
            <><span className="spinner"></span> Analyzing...</>
          ) : (
            '🚀 Generate AI Insights'
          )}
        </button>
      </div>

      {recommendation && (
        <div className="ai-result-card">
          <h2>🎯 AI Analysis Report</h2>
          <div className="ai-content">
            {recommendation.split('\n').map((line, i) => (
              <p key={i} className={line.startsWith('#') || line.match(/^\d\./) ? 'ai-heading' : ''}>{line}</p>
            ))}
          </div>
        </div>
      )}

      <div className="emp-preview">
        <h2>Employee Summary</h2>
        <div className="preview-table">
          <table>
            <thead>
              <tr><th>Name</th><th>Department</th><th>Score</th><th>Experience</th></tr>
            </thead>
            <tbody>
              {employees.map(emp => (
                <tr key={emp._id}>
                  <td>{emp.name}</td>
                  <td><span className="dept-badge">{emp.department}</span></td>
                  <td><span className={`score-sm ${emp.performanceScore >= 80 ? 'high' : emp.performanceScore >= 60 ? 'med' : 'low'}`}>{emp.performanceScore}%</span></td>
                  <td>{emp.experience} yrs</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendations;