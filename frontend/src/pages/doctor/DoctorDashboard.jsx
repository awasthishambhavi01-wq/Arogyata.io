import { useEffect, useState } from 'react';
import { getDoctorProfile, createDoctorProfile, getDoctorAppointments, getDoctorPatients, updateDoctorAvailability, updateAppointmentStatus } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { Calendar, Users, LayoutDashboard, Clock, CheckCircle, X, Plus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const DoctorDashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('appointments');
  const [availability, setAvailability] = useState([]);
  const [savingAvail, setSavingAvail] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({ departmentId: '', specialization: '' });
  const [creatingProfile, setCreatingProfile] = useState(false);

  useEffect(() => {
    Promise.allSettled([getDoctorProfile(), getDoctorAppointments(), getDoctorPatients()])
      .then(([p, a, pts]) => {
        if (p.status === 'fulfilled') {
          setProfile(p.value.data.data);
          setHasProfile(true);
          setAvailability(p.value.data.data?.availability || []);
        }
        if (a.status === 'fulfilled') setAppointments(a.value.data.data || []);
        if (pts.status === 'fulfilled') setPatients(pts.value.data.data || []);
      }).finally(() => setLoading(false));
  }, []);

  const handleCreateProfile = async (e) => {
    e.preventDefault();
    setCreatingProfile(true);
    try {
      const res = await createDoctorProfile({ ...profileForm, availability: [] });
      setProfile(res.data.data);
      setHasProfile(true);
      toast.success('Doctor profile created!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create profile');
    } finally { setCreatingProfile(false); }
  };

  const addAvailability = () => setAvailability([...availability, { day: 'Monday', startTime: '09:00', endTime: '17:00' }]);
  const removeAvailability = (i) => setAvailability(availability.filter((_, idx) => idx !== i));
  const updateAvail = (i, field, val) => {
    const updated = [...availability];
    updated[i] = { ...updated[i], [field]: val };
    setAvailability(updated);
  };

  const saveAvailability = async () => {
    setSavingAvail(true);
    try {
      await updateDoctorAvailability({ availability });
      toast.success('Availability updated!');
    } catch { toast.error('Failed to update availability'); }
    finally { setSavingAvail(false); }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateAppointmentStatus(id, { status });
      setAppointments(prev => prev.map(a => a._id === id ? { ...a, status } : a));
      toast.success(`Appointment marked as ${status}`);
    } catch { toast.error('Failed to update status'); }
  };

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

  if (!hasProfile) {
    return (
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title">Doctor Dashboard</h1>
          <p className="page-subtitle">Complete your profile to get started</p>
        </div>
        <div className="card" style={{ maxWidth: 500 }}>
          <h2 className="section-title mb-4">Create Doctor Profile</h2>
          <form onSubmit={handleCreateProfile}>
            <div className="form-group">
              <label className="form-label">Department ID</label>
              <input type="text" className="form-input" placeholder="Department MongoDB ID"
                value={profileForm.departmentId} onChange={e => setProfileForm({ ...profileForm, departmentId: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Specialization</label>
              <input type="text" className="form-input" placeholder="e.g. Cardiologist"
                value={profileForm.specialization} onChange={e => setProfileForm({ ...profileForm, specialization: e.target.value })} required />
            </div>
            <button type="submit" className="btn btn-primary" disabled={creatingProfile}>
              {creatingProfile ? 'Creating...' : 'Create Profile'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const todayAppointments = appointments.filter(a => {
    const today = new Date().toDateString();
    return new Date(a.date).toDateString() === today;
  });

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Doctor Dashboard</h1>
        <p className="page-subtitle">Dr. {user?.name} — {profile?.specialization}</p>
      </div>

      <div className="stats-grid">
        {[
          { label: "Today's Appointments", value: todayAppointments.length, icon: Calendar, color: '#4f8ef7' },
          { label: 'Total Appointments', value: appointments.length, icon: LayoutDashboard, color: '#a78bfa' },
          { label: 'My Patients', value: patients.length, icon: Users, color: '#22c55e' },
          { label: 'Pending', value: appointments.filter(a => a.status === 'pending').length, icon: Clock, color: '#f59e0b' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="stat-card">
            <div><div className="stat-value">{value}</div><div className="stat-label">{label}</div></div>
            <div className="stat-icon" style={{ background: `${color}20`, color }}><Icon size={22} /></div>
          </div>
        ))}
      </div>

      <div className="tab-nav">
        {[
          { id: 'appointments', label: 'Appointments' },
          { id: 'patients', label: 'My Patients' },
          { id: 'availability', label: 'Availability' },
        ].map(t => (
          <button key={t.id} className={`tab-btn ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Appointments Tab */}
      {tab === 'appointments' && (
        <div className="card">
          {appointments.length === 0 ? (
            <div className="empty-state">
              <Calendar size={48} className="empty-icon" />
              <p className="empty-title">No appointments yet</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr><th>Patient</th><th>Date</th><th>Time</th><th>Queue</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {appointments.map(a => (
                    <tr key={a._id}>
                      <td><strong>{a.patientId?.userId?.name || '—'}</strong></td>
                      <td>{new Date(a.date).toLocaleDateString()}</td>
                      <td>{a.time}</td>
                      <td>#{a.queueNumber}</td>
                      <td><span className={`badge badge-${a.status}`}>{a.status}</span></td>
                      <td>
                        <div className="action-row">
                          {a.status === 'pending' && (
                            <button className="btn btn-sm btn-success" onClick={() => handleStatusUpdate(a._id, 'confirmed')}>Confirm</button>
                          )}
                          {(a.status === 'pending' || a.status === 'confirmed') && (
                            <button className="btn btn-sm btn-primary" onClick={() => handleStatusUpdate(a._id, 'completed')}>Complete</button>
                          )}
                          {a.status !== 'cancelled' && a.status !== 'completed' && (
                            <button className="btn btn-sm btn-danger" onClick={() => handleStatusUpdate(a._id, 'cancelled')}>Cancel</button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Patients Tab */}
      {tab === 'patients' && (
        <div className="card">
          {patients.length === 0 ? (
            <div className="empty-state">
              <Users size={48} className="empty-icon" />
              <p className="empty-title">No patients yet</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Gender</th><th>Blood Group</th></tr></thead>
                <tbody>
                  {patients.map(p => (
                    <tr key={p._id}>
                      <td><strong>{p.userId?.name || '—'}</strong></td>
                      <td className="text-muted">{p.userId?.email || '—'}</td>
                      <td>{p.userId?.phone || '—'}</td>
                      <td>{p.gender || '—'}</td>
                      <td>{p.bloodGroup ? <span className="badge badge-info">{p.bloodGroup}</span> : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Availability Tab */}
      {tab === 'availability' && (
        <div className="card">
          <div className="section-header">
            <h2 className="section-title">Set Availability</h2>
            <button className="btn btn-outline btn-sm" onClick={addAvailability}>
              <Plus size={15} /> Add Slot
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
            {availability.map((slot, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: 12, background: 'var(--bg-card-hover)', borderRadius: 8 }}>
                <select className="form-select" style={{ flex: 1 }} value={slot.day} onChange={e => updateAvail(i, 'day', e.target.value)}>
                  {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                <input type="time" className="form-input" style={{ flex: 1 }} value={slot.startTime} onChange={e => updateAvail(i, 'startTime', e.target.value)} />
                <span className="text-muted">to</span>
                <input type="time" className="form-input" style={{ flex: 1 }} value={slot.endTime} onChange={e => updateAvail(i, 'endTime', e.target.value)} />
                <button className="btn btn-danger btn-sm btn-icon" onClick={() => removeAvailability(i)}><Trash2 size={14} /></button>
              </div>
            ))}
            {availability.length === 0 && <p className="text-muted">No availability slots. Click "Add Slot" to add one.</p>}
          </div>
          <button className="btn btn-primary mt-4" onClick={saveAvailability} disabled={savingAvail}>
            <CheckCircle size={16} />
            {savingAvail ? 'Saving...' : 'Save Availability'}
          </button>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;
