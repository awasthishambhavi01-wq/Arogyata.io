import { useEffect, useState } from 'react';
import { getPatientProfile, createPatientProfile, updatePatientProfile } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { User, Edit, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const genders = ['Male', 'Female', 'Other'];

const PatientProfile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);
  const [form, setForm] = useState({ dob: '', gender: '', bloodGroup: '', address: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    getPatientProfile()
      .then(res => {
        const p = res.data.data;
        setProfile(p);
        setHasProfile(true);
        setForm({
          dob: p.dob ? p.dob.slice(0, 10) : '',
          gender: p.gender || '',
          bloodGroup: p.bloodGroup || '',
          address: p.address || '',
        });
      })
      .catch(err => {
        if (err.response?.status === 404) {
          setHasProfile(false);
          setEditing(true);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (hasProfile) {
        const res = await updatePatientProfile(form);
        setProfile(res.data.data);
        toast.success('Profile updated!');
      } else {
        const res = await createPatientProfile(form);
        setProfile(res.data.data);
        setHasProfile(true);
        toast.success('Profile created!');
      }
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save profile');
    } finally { setSaving(false); }
  };

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

  return (
    <div className="page-content">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1 className="page-title">My Profile</h1>
          <p className="page-subtitle">Manage your personal health information</p>
        </div>
        {hasProfile && !editing && (
          <button className="btn btn-outline" onClick={() => setEditing(true)}>
            <Edit size={16} /> Edit Profile
          </button>
        )}
      </div>

      <div className="grid-2">
        {/* User Account Card */}
        <div className="card">
          <h2 className="section-title mb-4">Account Information</h2>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 20 }}>
            <div style={{
              width: 64, height: 64, borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--accent), #a78bfa)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.5rem', fontWeight: 800, color: 'white'
            }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p style={{ fontSize: '1.1rem', fontWeight: 700 }}>{user?.name}</p>
              <span className={`badge badge-${user?.role}`}>{user?.role}</span>
            </div>
          </div>
          {[
            { label: 'Email', value: user?.email },
            { label: 'Phone', value: user?.phone || '—' },
          ].map(({ label, value }) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <span className="text-muted" style={{ fontSize: '0.85rem' }}>{label}</span>
              <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{value}</span>
            </div>
          ))}
        </div>

        {/* Health Profile Card */}
        <div className="card">
          <h2 className="section-title mb-4">{hasProfile ? 'Health Profile' : 'Create Health Profile'}</h2>

          {error && <div className="alert alert-error">{error}</div>}

          {editing ? (
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label className="form-label">Date of Birth</label>
                <input type="date" name="dob" className="form-input" value={form.dob} onChange={handleChange} required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <select name="gender" className="form-select" value={form.gender} onChange={handleChange}>
                    <option value="">Select Gender</option>
                    {genders.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Blood Group</label>
                  <select name="bloodGroup" className="form-select" value={form.bloodGroup} onChange={handleChange}>
                    <option value="">Select Blood Group</option>
                    {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Address</label>
                <textarea name="address" className="form-textarea" value={form.address} onChange={handleChange} placeholder="Your full address..." />
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  <Save size={16} /> {saving ? 'Saving...' : 'Save Profile'}
                </button>
                {hasProfile && (
                  <button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>
                    <X size={16} /> Cancel
                  </button>
                )}
              </div>
            </form>
          ) : profile ? (
            <div>
              {[
                { label: 'Date of Birth', value: new Date(profile.dob).toLocaleDateString() },
                { label: 'Gender', value: profile.gender || '—' },
                { label: 'Blood Group', value: profile.bloodGroup || '—' },
                { label: 'Address', value: profile.address || '—' },
                { label: 'Profile Since', value: new Date(profile.createdAt).toLocaleDateString() },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <span className="text-muted" style={{ fontSize: '0.85rem' }}>{label}</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{value}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default PatientProfile;
