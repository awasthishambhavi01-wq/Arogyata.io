import { useEffect, useState } from 'react';
import { getAdminAllDoctors, getDoctorById } from '../../api/services';
import { Stethoscope, Eye, Search, X, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const DoctorModal = ({ detail, onClose }) => {
  if (!detail) return null;
  const d = detail.doctor || {};
  const u = d.userId || {};
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Doctor Details</h2>
          <button className="modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="modal-body">
          <div className="info-row">
            <div className="info-item"><label>Name</label><span>{u.name || '—'}</span></div>
            <div className="info-item"><label>Email</label><span>{u.email || '—'}</span></div>
            <div className="info-item"><label>Phone</label><span>{u.phone || '—'}</span></div>
          </div>
          <div className="info-row">
            <div className="info-item"><label>Specialization</label><span>{d.specialization || '—'}</span></div>
            <div className="info-item"><label>Department</label><span>{d.departmentId?.name || '—'}</span></div>
          </div>
          <div style={{ marginTop: 20 }}>
            <h3 className="section-title" style={{ marginBottom: 12 }}>Availability</h3>
            {d.availability?.length > 0 ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {d.availability.map((a, i) => (
                  <div key={i} style={{ background: 'var(--accent-glow)', border: '1px solid var(--border-accent)', borderRadius: 8, padding: '8px 14px' }}>
                    <strong style={{ color: 'var(--accent)' }}>{a.day}</strong>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>
                      {a.startTime} – {a.endTime}
                    </p>
                  </div>
                ))}
              </div>
            ) : <p className="text-muted">No availability set.</p>}
          </div>
          <div style={{ marginTop: 20 }}>
            <h3 className="section-title" style={{ marginBottom: 12 }}>Recent Appointments ({detail.appointments?.length || 0})</h3>
            {detail.appointments?.slice(0, 5).map(a => (
              <div key={a._id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.875rem' }}>{a.patientId?.userId?.name || 'Patient'}</span>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span className="text-muted" style={{ fontSize: '0.8rem' }}>{new Date(a.date).toLocaleDateString()}</span>
                  <span className={`badge badge-${a.status}`}>{a.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="modal-footer"><button className="btn btn-secondary" onClick={onClose}>Close</button></div>
      </div>
    </div>
  );
};

const AdminDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    getAdminAllDoctors()
      .then(res => setDoctors(res.data.doctors || []))
      .catch(() => toast.error('Failed to load doctors'))
      .finally(() => setLoading(false));
  }, []);

  const handleView = async (id) => {
    try {
      const res = await getDoctorById(id);
      setDetail(res.data);
    } catch { toast.error('Failed to load doctor details'); }
  };

  const filtered = doctors.filter(d => {
    const name = d.userId?.name?.toLowerCase() || '';
    const spec = d.specialization?.toLowerCase() || '';
    const q = search.toLowerCase();
    return name.includes(q) || spec.includes(q);
  });

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Doctors</h1>
        <p className="page-subtitle">{doctors.length} registered doctors</p>
      </div>

      <div className="filter-bar">
        <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input className="form-input" style={{ paddingLeft: 38 }} placeholder="Search by name or specialization..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="card">
        {loading ? <div className="flex-center" style={{ padding: 40 }}><div className="spinner" /></div>
          : filtered.length === 0 ? (
            <div className="empty-state">
              <Stethoscope size={48} className="empty-icon" />
              <p className="empty-title">No doctors found</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr><th>Name</th><th>Email</th><th>Specialization</th><th>Department</th><th>Availability</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {filtered.map(d => (
                    <tr key={d._id}>
                      <td><strong>{d.userId?.name || '—'}</strong></td>
                      <td className="text-muted">{d.userId?.email || '—'}</td>
                      <td><span className="badge badge-info">{d.specialization}</span></td>
                      <td>{d.departmentId?.name || '—'}</td>
                      <td>
                        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                          {d.availability?.slice(0, 3).map((a, i) => (
                            <span key={i} style={{ fontSize: '0.72rem', background: 'var(--bg-card-hover)', padding: '2px 8px', borderRadius: 12, color: 'var(--text-secondary)' }}>
                              {a.day}
                            </span>
                          ))}
                          {d.availability?.length > 3 && <span className="text-muted" style={{ fontSize: '0.72rem' }}>+{d.availability.length - 3}</span>}
                        </div>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline btn-icon" onClick={() => handleView(d._id)}><Eye size={15} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
      </div>

      {detail && <DoctorModal detail={detail} onClose={() => setDetail(null)} />}
    </div>
  );
};

export default AdminDoctors;
