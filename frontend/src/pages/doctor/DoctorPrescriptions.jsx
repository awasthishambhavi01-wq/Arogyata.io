import { useState } from 'react';
import { createPrescription, getPrescriptionById } from '../../api/services';
import { Pill, Search, Plus, X } from 'lucide-react';
import toast from 'react-hot-toast';

const DoctorPrescriptions = () => {
  const [tab, setTab] = useState('create');
  const [searchId, setSearchId] = useState('');
  const [prescription, setPrescription] = useState(null);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [form, setForm] = useState({ patientId: '', medicines: [{ medicineId: '', dosage: '', frequency: '', duration: '' }] });
  const [creating, setCreating] = useState(false);

  const addMedicine = () => setForm({ ...form, medicines: [...form.medicines, { medicineId: '', dosage: '', frequency: '', duration: '' }] });
  const removeMedicine = (i) => setForm({ ...form, medicines: form.medicines.filter((_, idx) => idx !== i) });
  const updateMed = (i, field, val) => {
    const meds = [...form.medicines];
    meds[i] = { ...meds[i], [field]: val };
    setForm({ ...form, medicines: meds });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      await createPrescription(form);
      toast.success('Prescription created!');
      setForm({ patientId: '', medicines: [{ medicineId: '', dosage: '', frequency: '', duration: '' }] });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create prescription');
    } finally { setCreating(false); }
  };

  const handleSearch = async () => {
    if (!searchId.trim()) return;
    setLoadingSearch(true);
    try {
      const res = await getPrescriptionById(searchId.trim());
      setPrescription(res.data.prescription || res.data.data);
    } catch { toast.error('Prescription not found'); }
    finally { setLoadingSearch(false); }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Prescriptions</h1>
        <p className="page-subtitle">Create and lookup prescriptions</p>
      </div>

      <div className="tab-nav">
        <button className={`tab-btn ${tab === 'create' ? 'active' : ''}`} onClick={() => setTab('create')}>Create Prescription</button>
        <button className={`tab-btn ${tab === 'lookup' ? 'active' : ''}`} onClick={() => setTab('lookup')}>Lookup Prescription</button>
      </div>

      {tab === 'create' && (
        <div className="card" style={{ maxWidth: 700 }}>
          <h2 className="section-title mb-4">New Prescription</h2>
          <form onSubmit={handleCreate}>
            <div className="form-group">
              <label className="form-label">Patient ID</label>
              <input type="text" className="form-input" placeholder="Patient MongoDB ID" required
                value={form.patientId} onChange={e => setForm({ ...form, patientId: e.target.value })} />
            </div>

            <div className="section-header">
              <h3 className="section-title">Medicines</h3>
              <button type="button" className="btn btn-outline btn-sm" onClick={addMedicine}>
                <Plus size={15} /> Add Medicine
              </button>
            </div>

            {form.medicines.map((med, i) => (
              <div key={i} style={{ background: 'var(--bg-card-hover)', padding: 16, borderRadius: 8, marginTop: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                  <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--accent)' }}>Medicine #{i + 1}</span>
                  {form.medicines.length > 1 && (
                    <button type="button" className="btn btn-danger btn-sm btn-icon" onClick={() => removeMedicine(i)}><X size={14} /></button>
                  )}
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Medicine ID</label>
                    <input type="text" className="form-input" placeholder="Medicine MongoDB ID" required
                      value={med.medicineId} onChange={e => updateMed(i, 'medicineId', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Dosage</label>
                    <input type="text" className="form-input" placeholder="e.g. 500mg" required
                      value={med.dosage} onChange={e => updateMed(i, 'dosage', e.target.value)} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Frequency</label>
                    <input type="text" className="form-input" placeholder="e.g. Twice a day"
                      value={med.frequency} onChange={e => updateMed(i, 'frequency', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Duration</label>
                    <input type="text" className="form-input" placeholder="e.g. 7 days"
                      value={med.duration} onChange={e => updateMed(i, 'duration', e.target.value)} />
                  </div>
                </div>
              </div>
            ))}

            <button type="submit" className="btn btn-primary mt-4" disabled={creating}>
              <Pill size={16} />
              {creating ? 'Creating...' : 'Create Prescription'}
            </button>
          </form>
        </div>
      )}

      {tab === 'lookup' && (
        <div className="card" style={{ maxWidth: 600 }}>
          <h2 className="section-title mb-4">Lookup Prescription</h2>
          <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
            <input className="form-input" placeholder="Enter Prescription ID..." value={searchId}
              onChange={e => setSearchId(e.target.value)} />
            <button className="btn btn-primary" onClick={handleSearch} disabled={loadingSearch}>
              <Search size={16} /> {loadingSearch ? 'Searching...' : 'Search'}
            </button>
          </div>
          {prescription && (
            <div>
              <div className="info-row">
                <div className="info-item"><label>Patient ID</label><span>{prescription.patientId}</span></div>
                <div className="info-item"><label>Doctor ID</label><span>{prescription.doctorId}</span></div>
                <div className="info-item"><label>Date</label><span>{new Date(prescription.createdAt).toLocaleDateString()}</span></div>
              </div>
              <h3 className="section-title mt-4 mb-3">Medicines</h3>
              {prescription.medicines?.map((m, i) => (
                <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <p style={{ fontWeight: 600 }}>{m.medicineId?.name || m.medicineId}</p>
                  <p className="text-muted" style={{ fontSize: '0.82rem' }}>
                    {m.dosage} · {m.frequency} · {m.duration}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DoctorPrescriptions;
