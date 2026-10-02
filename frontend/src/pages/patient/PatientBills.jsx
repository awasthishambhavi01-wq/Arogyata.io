import { useEffect, useState } from 'react';
import { getMyBills, createPaymentOrder, verifyPayment } from '../../api/services';
import { CreditCard, CheckCircle, IndianRupee, X } from 'lucide-react';
import toast from 'react-hot-toast';

const PaymentModal = ({ bill, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);

  const handlePay = async () => {
    setLoading(true);
    try {
      const orderRes = await createPaymentOrder({ billId: bill._id });
      const { order, key } = orderRes.data;

      const options = {
        key,
        amount: order.amount,
        currency: order.currency,
        name: 'Arogyata.io',
        description: `Bill Payment - ₹${bill.amount}`,
        order_id: order.id,
        handler: async (response) => {
          try {
            await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              billId: bill._id,
            });
            toast.success('Payment successful!');
            onSuccess();
            onClose();
          } catch {
            toast.error('Payment verification failed');
          }
        },
        prefill: {},
        theme: { color: '#4f8ef7' },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create payment order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Pay Bill</h2>
          <button className="modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="modal-body">
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{
              width: 80, height: 80, borderRadius: '50%',
              background: 'rgba(79,142,247,0.1)', display: 'flex', alignItems: 'center',
              justifyContent: 'center', margin: '0 auto 16px'
            }}>
              <IndianRupee size={36} style={{ color: 'var(--accent)' }} />
            </div>
            <h3 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-bright)' }}>₹{bill.amount}</h3>
            <p className="text-muted" style={{ marginTop: 4 }}>Bill ID: {bill._id}</p>
            <p className="text-muted" style={{ fontSize: '0.8rem' }}>
              Appointment: {bill.appointmentId ? new Date(bill.appointmentId.date).toLocaleDateString() : '—'}
            </p>
          </div>
          <div className="alert alert-info">
            You'll be redirected to Razorpay secure payment gateway
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handlePay} disabled={loading}>
            <CreditCard size={16} />
            {loading ? 'Processing...' : 'Pay Now'}
          </button>
        </div>
      </div>
    </div>
  );
};

const PatientBills = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [payBill, setPayBill] = useState(null);

  const fetchBills = () => {
    setLoading(true);
    getMyBills()
      .then(res => setBills(res.data.bills || []))
      .catch(() => toast.error('Failed to load bills'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchBills(); }, []);

  const totalUnpaid = bills.filter(b => b.status === 'unpaid').reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">My Bills</h1>
        <p className="page-subtitle">{bills.length} total bills</p>
      </div>

      {totalUnpaid > 0 && (
        <div className="alert alert-warning mb-6">
          ⚠️ You have <strong>₹{totalUnpaid.toLocaleString()}</strong> in unpaid bills.
        </div>
      )}

      <div className="card">
        {loading ? (
          <div className="flex-center" style={{ padding: 40 }}><div className="spinner" /></div>
        ) : bills.length === 0 ? (
          <div className="empty-state">
            <CreditCard size={48} className="empty-icon" />
            <p className="empty-title">No bills found</p>
            <p className="empty-desc">Bills are generated after your appointments</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>Bill ID</th><th>Amount</th><th>Appointment Date</th><th>Status</th><th>Paid At</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {bills.map(b => (
                  <tr key={b._id}>
                    <td><code style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{b._id.slice(-8)}</code></td>
                    <td><strong style={{ color: 'var(--text-bright)', fontSize: '1rem' }}>₹{b.amount.toLocaleString()}</strong></td>
                    <td>{b.appointmentId?.date ? new Date(b.appointmentId.date).toLocaleDateString() : '—'}</td>
                    <td><span className={`badge badge-${b.status}`}>{b.status}</span></td>
                    <td className="text-muted">{b.paidAt ? new Date(b.paidAt).toLocaleDateString() : '—'}</td>
                    <td>
                      {b.status === 'unpaid' && (
                        <button className="btn btn-sm btn-primary" onClick={() => setPayBill(b)}>
                          <CreditCard size={14} /> Pay Now
                        </button>
                      )}
                      {b.status === 'paid' && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--success)', fontSize: '0.82rem' }}>
                          <CheckCircle size={14} /> Paid
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {payBill && <PaymentModal bill={payBill} onClose={() => setPayBill(null)} onSuccess={fetchBills} />}
    </div>
  );
};

export default PatientBills;
