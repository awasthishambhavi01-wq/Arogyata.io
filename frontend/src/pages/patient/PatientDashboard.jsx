import { useEffect, useState } from 'react';
import { getPatientProfile, getPatientAppointments, getPatientBills } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { Calendar, CreditCard, FileText, FlaskConical, User, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ to, icon: Icon, label, value, color }) => (
  <Link to={to} style={{ textDecoration: 'none' }}>
    <div className="stat-card" style={{ cursor: 'pointer' }}>
      <div>
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
      <div className="stat-icon" style={{ background: `${color}20`, color }}>
        <Icon size={22} />
      </div>
    </div>
  </Link>
);

const PatientDashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([
      getPatientProfile(),
      getPatientAppointments(),
      getPatientBills()
    ]).then(([p, a, b]) => {
      if (p.status === 'fulfilled') setProfile(p.value.data.data);
      if (a.status === 'fulfilled') setAppointments(a.value.data.data || []);
      if (b.status === 'fulfilled') setBills(b.value.data.data || []);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

  const upcoming = appointments.filter(a => a.status === 'pending' || a.status === 'confirmed');
  const unpaidBills = bills.filter(b => b.status === 'unpaid');

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Welcome, {user?.name} 👋</h1>
        <p className="page-subtitle">Your health dashboard</p>
      </div>

      {!profile && (
        <div className="alert alert-warning" style={{ marginBottom: 20 }}>
          Your patient profile is incomplete.{' '}
          <Link to="/patient/profile" style={{ color: 'var(--warning)', fontWeight: 600 }}>Complete it now →</Link>
        </div>
      )}

      <div className="stats-grid">
        <StatCard to="/patient/appointments" icon={Calendar} label="Upcoming Appointments" value={upcoming.length} color="#4f8ef7" />
        <StatCard to="/patient/bills" icon={CreditCard} label="Unpaid Bills" value={unpaidBills.length} color="#ef4444" />
        <StatCard to="/patient/medical-records" icon={FileText} label="Medical Records" value="View" color="#22c55e" />
        <StatCard to="/patient/lab-reports" icon={FlaskConical} label="Lab Reports" value="View" color="#a78bfa" />
      </div>

      {profile && (
        <div className="grid-2 mb-6">
          <div className="card">
            <h2 className="section-title mb-4">My Profile</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', gap: 16 }}>
                <div className="stat-icon"><User size={20} /></div>
                <div>
                  <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{user?.name}</p>
                  <p className="text-muted" style={{ fontSize: '0.8rem' }}>{user?.email}</p>
                </div>
              </div>
              {[
                { label: 'Date of Birth', value: profile.dob ? new Date(profile.dob).toLocaleDateString() : '—' },
                { label: 'Gender', value: profile.gender || '—' },
                { label: 'Blood Group', value: profile.bloodGroup || '—' },
                { label: 'Address', value: profile.address || '—' },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                  <span className="text-muted" style={{ fontSize: '0.85rem' }}>{label}</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="section-title mb-4">Recent Appointments</h2>
            {appointments.length === 0 ? (
              <div className="empty-state" style={{ padding: 30 }}>
                <Calendar size={36} className="empty-icon" />
                <p className="empty-title">No appointments yet</p>
                <Link to="/patient/appointments" className="btn btn-primary btn-sm mt-4">Book Appointment</Link>
              </div>
            ) : (
              <div>
                {appointments.slice(0, 4).map(a => (
                  <div key={a._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>Dr. {a.doctorId?.userId?.name || 'Doctor'}</p>
                      <p className="text-muted" style={{ fontSize: '0.78rem' }}>{new Date(a.date).toLocaleDateString()} at {a.time}</p>
                    </div>
                    <span className={`badge badge-${a.status}`}>{a.status}</span>
                  </div>
                ))}
                <Link to="/patient/appointments" className="btn btn-outline btn-sm" style={{ marginTop: 12, width: '100%', textAlign: 'center' }}>View All</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientDashboard;
