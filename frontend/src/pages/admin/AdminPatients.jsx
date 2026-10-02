import { useEffect, useState } from 'react';
import { getAllPatients, deletePatient, getPatientById } from '../../api/services';
import { Trash2, Eye, Users, Search, X } from 'lucide-react';
import toast from 'react-hot-toast';

const PatientDetailModal = ({ patient, onClose }) => {
  if (!patient) return null;
  const u = patient.patient?.userId || {};
  const p = patient.patient || {};
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Patient Details</h2>
          <button className="modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="modal-body">
          <div className="info-row">
            <div className="info-item"><label>Name</label><span>{u.name || '—'}</span></div>
            <div className="info-item"><label>Email</label><span>{u.email || '—'}</span></div>
            <div className="info-item"><label>Phone</label><span>{u.phone || '—'}</span></div>
          </div>
          <div className="info-row">
            <div className="info-item"><label>Date of Birth</label><span>{p.dob ? new Date(p.dob).toLocaleDateString() : '—'}</span></div>
            <div className="info-item"><label>Gender</label><span>{p.gender || '—'}</span></div>
            <div className="info-item"><label>Blood Group</label><span>{p.bloodGroup || '—'}</span></div>
          </div>
          <div className="info-row">
            <div className="info-item"><label>Address</label><span>{p.address || '—'}</span></div>
          </div>
          <div style={{ marginTop: 20 }}>
            <h3 className="section-title" style={{ marginBottom: 12 }}>Appointments ({patient.appointments?.length || 0})</h3>
            {patient.appointments?.length > 0 ? (
              <div className="table-wrapper">
                <table>
                  <thead><tr><th>Date</th><th>Time</th><th>Status</th></tr></thead>
                  <tbody>
                    {patient.appointments.slice(0, 5).map(a => (
                      <tr key={a._id}>
                        <td>{new Date(a.date).toLocaleDateString()}</td>
                        <td>{a.time}</td>
                        <td><span className={`badge badge-${a.status}`}>{a.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : <p className="text-muted">No appointments found.</p>}
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

const AdminPatients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const fetchPatients = () => {
    setLoading(true);
    getAllPatients()
      .then(res => setPatients(res.data.patients || []))
      .catch(() => toast.error('Failed to load patients'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchPatients(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this patient?')) return;
    try {
      await deletePatient(id);
      toast.success('Patient deleted');
      fetchPatients();
    } catch {
      toast.error('Failed to delete patient');
    }
  };

  const handleView = async (id) => {
    setDetailLoading(true);
    try {
      const res = await getPatientById(id);
      setSelectedPatient(res.data);
    } catch { toast.error('Failed to load patient details'); }
    finally { setDetailLoading(false); }
  };

  const filtered = patients.filter(p => {
    const name = p.userId?.name?.toLowerCase() || '';
    const email = p.userId?.email?.toLowerCase() || '';
    const q = search.toLowerCase();
    return name.includes(q) || email.includes(q);
  });

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Patients</h1>
        <p className="page-subtitle">{patients.length} total patients</p>
      </div>

      <div className="filter-bar">
        <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input className="form-input search-input" style={{ paddingLeft: 38 }}
            placeholder="Search by name or email..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="card">
        {loading ? (
          <div className="flex-center" style={{ padding: 40 }}><div className="spinner" /></div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <Users size={48} className="empty-icon" />
            <p className="empty-title">No patients found</p>
            <p className="empty-desc">Try adjusting your search</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th><th>Email</th><th>Phone</th>
                  <th>Gender</th><th>Blood Group</th><th>Registered</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p._id}>
                    <td><strong>{p.userId?.name || '—'}</strong></td>
                    <td className="text-muted">{p.userId?.email || '—'}</td>
                    <td>{p.userId?.phone || '—'}</td>
                    <td>{p.gender || '—'}</td>
                    <td>{p.bloodGroup ? <span className="badge badge-info">{p.bloodGroup}</span> : '—'}</td>
                    <td className="text-muted">{new Date(p.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className="action-row">
                        <button className="btn btn-sm btn-outline btn-icon" onClick={() => handleView(p._id)} disabled={detailLoading}>
                          <Eye size={15} />
                        </button>
                        <button className="btn btn-sm btn-danger btn-icon" onClick={() => handleDelete(p._id)}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedPatient && <PatientDetailModal patient={selectedPatient} onClose={() => setSelectedPatient(null)} />}
    </div>
  );
};

export default AdminPatients;
