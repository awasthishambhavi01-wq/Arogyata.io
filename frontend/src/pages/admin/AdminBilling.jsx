import { useEffect, useState } from 'react';
import { getAllPatients, generateBill, updateBillStatus } from '../../api/services';
import { CreditCard, Plus, CheckCircle, X, Search } from 'lucide-react';
import toast from 'react-hot-toast';

const GenerateBillModal = ({ onClose, onSuccess }) => {
  const [form, setForm] = useState({ appointmentId: '', amount: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await generateBill({ appointmentId: form.appointmentId, amount: Number(form.amount) });
      toast.success('Bill generated successfully!');
      onSuccess();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate bill');
    } finally { setLoading(false); }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Generate Bill</h2>
          <button className="modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="modal-body">
          <div className="alert alert-info">Bill can only be generated for completed appointments.</div>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Appointment ID</label>
              <input type="text" className="form-input" placeholder="MongoDB Appointment ID"
                value={form.appointmentId} onChange={e => setForm({ ...form, appointmentId: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Amount (₹)</label>
              <input type="number" className="form-input" placeholder="e.g. 1500" min="1"
                value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} required />
            </div>
            <div className="modal-footer" style={{ padding: 0, marginTop: 8 }}>
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Generating...' : 'Generate Bill'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const AdminBilling = () => {
  const [showModal, setShowModal] = useState(false);
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Admin billing page: shows all patients' bills via admin/patients endpoint then bills
  // For simplicity, show generate bill form + basic list
  useEffect(() => {
    // We don't have a direct "all bills" admin endpoint, so we'll show empty state with generate button
    setLoading(false);
  }, []);

  return (
    <div className="page-content">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1 className="page-title">Billing Management</h1>
          <p className="page-subtitle">Generate and manage patient bills</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Generate Bill
        </button>
      </div>

      <div className="card">
        <div className="empty-state">
          <CreditCard size={48} className="empty-icon" />
          <p className="empty-title">Billing Management</p>
          <p className="empty-desc">
            Use "Generate Bill" to create a bill for any completed appointment.<br />
            To view a specific bill, use the Bill ID from the patient's profile.
          </p>
          <button className="btn btn-primary mt-4" onClick={() => setShowModal(true)}>
            <Plus size={18} /> Generate New Bill
          </button>
        </div>
      </div>

      {showModal && <GenerateBillModal onClose={() => setShowModal(false)} onSuccess={() => {}} />}
    </div>
  );
};

export default AdminBilling;
