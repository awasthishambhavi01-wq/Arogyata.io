import { useEffect, useState } from 'react';
import { getAllMedicines, getPendingLabTests, uploadLabReport, addMedicine, updateMedicineStock } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { Pill, FlaskConical, Upload, AlertTriangle, Plus, X, Package } from 'lucide-react';
import toast from 'react-hot-toast';

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const [tab, setTab] = useState('lab');
  const [pendingTests, setPendingTests] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploadingId, setUploadingId] = useState(null);
  const [showAddMedicine, setShowAddMedicine] = useState(false);
  const [medicineForm, setMedicineForm] = useState({ name: '', stock: '', threshold: 10, expiryDate: '', price: '' });
  const [stockUpdates, setStockUpdates] = useState({});

  const fetchData = () => {
    setLoading(true);
    Promise.allSettled([getPendingLabTests(), getAllMedicines()])
      .then(([l, m]) => {
        if (l.status === 'fulfilled') setPendingTests(l.value.data.pendingTests || l.value.data.data || []);
        if (m.status === 'fulfilled') setMedicines(m.value.data.medicines || m.value.data.data || []);
      }).finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, []);

  const handleUpload = async (id, file) => {
    const formData = new FormData();
    formData.append('report', file);
    setUploadingId(id);
    try {
      await uploadLabReport(id, formData);
      toast.success('Report uploaded successfully!');
      fetchData();
    } catch { toast.error('Upload failed'); }
    finally { setUploadingId(null); }
  };

  const handleAddMedicine = async (e) => {
    e.preventDefault();
    try {
      await addMedicine({ ...medicineForm, stock: Number(medicineForm.stock), price: Number(medicineForm.price) });
      toast.success('Medicine added!');
      setShowAddMedicine(false);
      setMedicineForm({ name: '', stock: '', threshold: 10, expiryDate: '', price: '' });
      fetchData();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to add medicine'); }
  };

  const handleStockUpdate = async (id) => {
    const qty = Number(stockUpdates[id]);
    if (!qty) return;
    try {
      await updateMedicineStock(id, { stock: qty });
      toast.success('Stock updated!');
      setStockUpdates(prev => ({ ...prev, [id]: '' }));
      fetchData();
    } catch { toast.error('Failed to update stock'); }
  };

  const lowStock = medicines.filter(m => m.stock <= m.threshold);

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Employee Dashboard</h1>
        <p className="page-subtitle">{user?.name} — Staff Portal</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div><div className="stat-value">{pendingTests.length}</div><div className="stat-label">Pending Lab Tests</div></div>
          <div className="stat-icon" style={{ background: 'rgba(167,139,250,0.1)', color: '#a78bfa' }}><FlaskConical size={22} /></div>
        </div>
        <div className="stat-card">
          <div><div className="stat-value">{medicines.length}</div><div className="stat-label">Total Medicines</div></div>
          <div className="stat-icon"><Pill size={22} /></div>
        </div>
        <div className="stat-card">
          <div><div className="stat-value text-danger">{lowStock.length}</div><div className="stat-label">Low Stock Alerts</div></div>
          <div className="stat-icon" style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--danger)' }}><AlertTriangle size={22} /></div>
        </div>
      </div>

      <div className="tab-nav">
        <button className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>Lab Tests</button>
        <button className={`tab-btn ${tab === 'pharmacy' ? 'active' : ''}`} onClick={() => setTab('pharmacy')}>Pharmacy</button>
      </div>

      {loading ? (
        <div className="flex-center" style={{ padding: 60 }}><div className="spinner" /></div>
      ) : (
        <>
          {tab === 'lab' && (
            <div className="card">
              <h2 className="section-title mb-4">Pending Lab Tests</h2>
              {pendingTests.length === 0 ? (
                <div className="empty-state">
                  <FlaskConical size={48} className="empty-icon" />
                  <p className="empty-title">No pending lab tests</p>
                </div>
              ) : (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr><th>Test Type</th><th>Patient</th><th>Doctor</th><th>Requested</th><th>Upload Report</th></tr>
                    </thead>
                    <tbody>
                      {pendingTests.map(t => (
                        <tr key={t._id}>
                          <td><strong>{t.testType}</strong></td>
                          <td>{t.patientId?.userId?.name || '—'}</td>
                          <td>Dr. {t.doctorId?.userId?.name || '—'}</td>
                          <td className="text-muted">{new Date(t.createdAt).toLocaleDateString()}</td>
                          <td>
                            <label className="btn btn-sm btn-outline" style={{ cursor: 'pointer' }}>
                              {uploadingId === t._id ? 'Uploading...' : <><Upload size={13} /> Upload PDF</>}
                              <input type="file" accept=".pdf" style={{ display: 'none' }}
                                onChange={e => e.target.files[0] && handleUpload(t._id, e.target.files[0])} />
                            </label>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === 'pharmacy' && (
            <div>
              {lowStock.length > 0 && (
                <div className="alert alert-warning mb-6">
                  ⚠️ {lowStock.length} medicine(s) are below threshold: {lowStock.map(m => m.name).join(', ')}
                </div>
              )}
              <div className="card">
                <div className="section-header">
                  <h2 className="section-title">Medicine Inventory</h2>
                  <button className="btn btn-primary btn-sm" onClick={() => setShowAddMedicine(true)}>
                    <Plus size={16} /> Add Medicine
                  </button>
                </div>
                <div className="table-wrapper mt-4">
                  <table>
                    <thead>
                      <tr><th>Name</th><th>Stock</th><th>Threshold</th><th>Expiry</th><th>Price</th><th>Status</th><th>Update Stock</th></tr>
                    </thead>
                    <tbody>
                      {medicines.map(m => (
                        <tr key={m._id}>
                          <td><strong>{m.name}</strong></td>
                          <td><strong style={{ color: m.stock <= m.threshold ? 'var(--danger)' : 'var(--success)' }}>{m.stock}</strong></td>
                          <td className="text-muted">{m.threshold}</td>
                          <td className="text-muted">{new Date(m.expiryDate).toLocaleDateString()}</td>
                          <td>₹{m.price}</td>
                          <td>
                            <span className={`badge ${m.stock <= m.threshold ? 'badge-danger' : 'badge-success'}`}>
                              {m.stock <= m.threshold ? 'Low Stock' : 'In Stock'}
                            </span>
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: 6 }}>
                              <input type="number" className="form-input" style={{ width: 80, padding: '5px 10px' }}
                                placeholder="Qty" value={stockUpdates[m._id] || ''}
                                onChange={e => setStockUpdates(prev => ({ ...prev, [m._id]: e.target.value }))} />
                              <button className="btn btn-sm btn-success" onClick={() => handleStockUpdate(m._id)}>
                                <Package size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {showAddMedicine && (
                <div className="modal-overlay" onClick={() => setShowAddMedicine(false)}>
                  <div className="modal" onClick={e => e.stopPropagation()}>
                    <div className="modal-header">
                      <h2 className="modal-title">Add Medicine</h2>
                      <button className="modal-close" onClick={() => setShowAddMedicine(false)}><X size={20} /></button>
                    </div>
                    <div className="modal-body">
                      <form onSubmit={handleAddMedicine}>
                        <div className="form-group">
                          <label className="form-label">Medicine Name</label>
                          <input type="text" className="form-input" required value={medicineForm.name}
                            onChange={e => setMedicineForm({ ...medicineForm, name: e.target.value })} />
                        </div>
                        <div className="form-row">
                          <div className="form-group">
                            <label className="form-label">Stock Quantity</label>
                            <input type="number" className="form-input" required min="0" value={medicineForm.stock}
                              onChange={e => setMedicineForm({ ...medicineForm, stock: e.target.value })} />
                          </div>
                          <div className="form-group">
                            <label className="form-label">Low Stock Threshold</label>
                            <input type="number" className="form-input" required min="1" value={medicineForm.threshold}
                              onChange={e => setMedicineForm({ ...medicineForm, threshold: e.target.value })} />
                          </div>
                        </div>
                        <div className="form-row">
                          <div className="form-group">
                            <label className="form-label">Expiry Date</label>
                            <input type="date" className="form-input" required value={medicineForm.expiryDate}
                              onChange={e => setMedicineForm({ ...medicineForm, expiryDate: e.target.value })} />
                          </div>
                          <div className="form-group">
                            <label className="form-label">Price (₹)</label>
                            <input type="number" className="form-input" required min="0" value={medicineForm.price}
                              onChange={e => setMedicineForm({ ...medicineForm, price: e.target.value })} />
                          </div>
                        </div>
                        <div className="modal-footer" style={{ padding: 0, marginTop: 8 }}>
                          <button type="button" className="btn btn-secondary" onClick={() => setShowAddMedicine(false)}>Cancel</button>
                          <button type="submit" className="btn btn-primary">Add Medicine</button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default EmployeeDashboard;
