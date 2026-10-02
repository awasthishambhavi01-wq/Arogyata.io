import { useEffect, useState } from 'react';
import { getPatientMedicalRecords } from '../../api/services';
import { FileText, Stethoscope } from 'lucide-react';
import toast from 'react-hot-toast';

const PatientMedicalRecords = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPatientMedicalRecords()
      .then(res => setRecords(res.data.data || []))
      .catch(() => toast.error('Failed to load medical records'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Medical Records</h1>
        <p className="page-subtitle">{records.length} records found</p>
      </div>

      <div className="card">
        {loading ? (
          <div className="flex-center" style={{ padding: 40 }}><div className="spinner" /></div>
        ) : records.length === 0 ? (
          <div className="empty-state">
            <FileText size={48} className="empty-icon" />
            <p className="empty-title">No medical records yet</p>
            <p className="empty-desc">Your doctor will add records after your appointment</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {records.map(r => (
              <div key={r._id} style={{
                border: '1px solid var(--border)', borderRadius: 'var(--radius-md)',
                padding: 20, background: 'var(--bg-card-hover)', transition: 'var(--transition)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <div className="stat-icon" style={{ background: 'rgba(34,197,94,0.1)', color: 'var(--success)', flexShrink: 0 }}>
                      <Stethoscope size={18} />
                    </div>
                    <div>
                      <p style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-bright)', marginBottom: 4 }}>
                        {r.diagnosis}
                      </p>
                      <p className="text-muted" style={{ fontSize: '0.82rem' }}>
                        Dr. {r.doctorId?.userId?.name || '—'} &nbsp;·&nbsp; {new Date(r.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {new Date(r.createdAt).toLocaleString()}
                  </span>
                </div>
                {r.notes && (
                  <div style={{ marginTop: 12, padding: 12, background: 'rgba(255,255,255,0.03)', borderRadius: 8 }}>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <strong>Notes:</strong> {r.notes}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientMedicalRecords;
