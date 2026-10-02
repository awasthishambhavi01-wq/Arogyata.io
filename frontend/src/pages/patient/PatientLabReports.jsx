import { useEffect, useState } from 'react';
import { getPatientLabReports } from '../../api/services';
import { FlaskConical, Download, CheckCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const PatientLabReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPatientLabReports()
      .then(res => setReports(res.data.data || []))
      .catch(() => toast.error('Failed to load lab reports'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Lab Reports</h1>
        <p className="page-subtitle">{reports.length} lab reports</p>
      </div>

      <div className="card">
        {loading ? (
          <div className="flex-center" style={{ padding: 40 }}><div className="spinner" /></div>
        ) : reports.length === 0 ? (
          <div className="empty-state">
            <FlaskConical size={48} className="empty-icon" />
            <p className="empty-title">No lab reports yet</p>
            <p className="empty-desc">Your doctor will request lab tests when needed</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>Test Type</th><th>Ordered By</th><th>Date</th><th>Status</th><th>Report</th></tr>
              </thead>
              <tbody>
                {reports.map(r => (
                  <tr key={r._id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="stat-icon" style={{ width: 32, height: 32, background: 'rgba(167,139,250,0.1)', color: '#a78bfa' }}>
                          <FlaskConical size={15} />
                        </div>
                        <strong>{r.testType}</strong>
                      </div>
                    </td>
                    <td className="text-muted">Dr. {r.doctorId?.userId?.name || '—'}</td>
                    <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                    <td>
                      <span className={`badge ${r.status === 'completed' ? 'badge-completed' : 'badge-pending'}`}>
                        {r.status === 'completed' ? <CheckCircle size={11} /> : <Clock size={11} />}
                        {r.status}
                      </span>
                    </td>
                    <td>
                      {r.resultUrl ? (
                        <a href={`http://localhost:5000/${r.resultUrl}`} target="_blank" rel="noreferrer"
                          className="btn btn-sm btn-outline">
                          <Download size={14} /> Download
                        </a>
                      ) : (
                        <span className="text-muted" style={{ fontSize: '0.8rem' }}>Pending upload</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientLabReports;
