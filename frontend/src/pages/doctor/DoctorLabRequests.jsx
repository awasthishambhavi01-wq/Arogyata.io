import { useEffect, useState } from 'react';
import { getDoctorPatients, requestLabTest } from '../../api/services';
import { FlaskConical, Plus, X } from 'lucide-react';
import toast from 'react-hot-toast';

const testTypes = ['Blood Test', 'Urine Test', 'X-Ray', 'MRI', 'CT Scan', 'ECG', 'Ultrasound', 'CBC', 'Liver Function Test', 'Kidney Function Test'];

const DoctorLabRequests = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ patientId: '', testType: '' });
  const [submitting, setSubmitting] = useState(false);
  const [customTest, setCustomTest] = useState('');

  useEffect(() => {
    getDoctorPatients()
      .then(res => setPatients(res.data.data || []))
      .catch(() => toast.error('Failed to load patients'))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const testTypeVal = form.testType === 'custom' ? customTest : form.testType;
    if (!testTypeVal) { toast.error('Please specify a test type'); return; }
    setSubmitting(true);
    try {
      await requestLabTest({ patientId: form.patientId, testType: testTypeVal });
      toast.success('Lab test requested successfully!');
      setForm({ patientId: '', testType: '' });
      setCustomTest('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to request lab test');
    } finally { setSubmitting(false); }
  };

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Lab Requests</h1>
        <p className="page-subtitle">Request lab tests for your patients</p>
      </div>

      <div className="card" style={{ maxWidth: 600 }}>
        <h2 className="section-title mb-4">Request Lab Test</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Select Patient</label>
            <select className="form-select" value={form.patientId} onChange={e => setForm({ ...form, patientId: e.target.value })} required>
              <option value="">Choose a patient...</option>
              {patients.map(p => (
                <option key={p._id} value={p._id}>
                  {p.userId?.name} ({p.userId?.email})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Test Type</label>
            <select className="form-select" value={form.testType} onChange={e => setForm({ ...form, testType: e.target.value })} required>
              <option value="">Select test type...</option>
              {testTypes.map(t => <option key={t} value={t}>{t}</option>)}
              <option value="custom">Custom (enter below)</option>
            </select>
          </div>

          {form.testType === 'custom' && (
            <div className="form-group">
              <label className="form-label">Custom Test Type</label>
              <input type="text" className="form-input" placeholder="Enter test type..."
                value={customTest} onChange={e => setCustomTest(e.target.value)} required />
            </div>
          )}

          <button type="submit" className="btn btn-primary" disabled={submitting || patients.length === 0}>
            <FlaskConical size={16} />
            {submitting ? 'Requesting...' : 'Request Lab Test'}
          </button>

          {patients.length === 0 && (
            <p className="text-muted" style={{ marginTop: 12, fontSize: '0.85rem' }}>
              You need at least one patient to request a lab test.
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default DoctorLabRequests;
