import { useEffect, useState } from 'react';
import { getPatientAppointments, bookAppointment, cancelAppointment, rescheduleAppointment, getAllDoctors } from '../../api/services';
import { Calendar, Plus, X, Clock, User } from 'lucide-react';
import toast from 'react-hot-toast';

const BookModal = ({ doctors, onClose, onSuccess }) => {
  const [form, setForm] = useState({ doctorId: '', date: '', time: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await bookAppointment(form);
      toast.success('Appointment booked!');
      onSuccess();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Book Appointment</h2>
          <button className="modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Select Doctor</label>
              <select className="form-select" value={form.doctorId} onChange={e => setForm({ ...form, doctorId: e.target.value })} required>
                <option value="">Choose a doctor...</option>
                {doctors.map(d => (
                  <option key={d._id} value={d._id}>
                    Dr. {d.userId?.name} — {d.specialization}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Date</label>
                <input type="date" className="form-input" value={form.date} min={new Date().toISOString().slice(0,10)}
                  onChange={e => setForm({ ...form, date: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">Time</label>
                <input type="time" className="form-input" value={form.time}
                  onChange={e => setForm({ ...form, time: e.target.value })} required />
              </div>
            </div>
            <div className="modal-footer" style={{ padding: 0, marginTop: 8 }}>
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Booking...' : 'Book Appointment'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const RescheduleModal = ({ appt, onClose, onSuccess }) => {
  const [form, setForm] = useState({ date: appt.date?.slice(0,10) || '', time: appt.time || '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await rescheduleAppointment(appt._id, form);
      toast.success('Appointment rescheduled!');
      onSuccess();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Rescheduling failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Reschedule Appointment</h2>
          <button className="modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">New Date</label>
                <input type="date" className="form-input" value={form.date} min={new Date().toISOString().slice(0,10)}
                  onChange={e => setForm({ ...form, date: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">New Time</label>
                <input type="time" className="form-input" value={form.time}
                  onChange={e => setForm({ ...form, time: e.target.value })} required />
              </div>
            </div>
            <div className="modal-footer" style={{ padding: 0, marginTop: 8 }}>
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Rescheduling...' : 'Reschedule'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const PatientAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showBook, setShowBook] = useState(false);
  const [rescheduleAppt, setRescheduleAppt] = useState(null);
  const [filter, setFilter] = useState('all');

  const fetchData = () => {
    setLoading(true);
    Promise.all([getPatientAppointments(), getAllDoctors()])
      .then(([a, d]) => {
        setAppointments(a.data.data || []);
        setDoctors(d.data.data || []);
      })
      .catch(() => toast.error('Failed to load appointments'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this appointment?')) return;
    try {
      await cancelAppointment(id);
      toast.success('Appointment cancelled');
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    }
  };

  const filtered = filter === 'all' ? appointments : appointments.filter(a => a.status === filter);
  const statusFilters = ['all', 'pending', 'confirmed', 'completed', 'cancelled'];

  return (
    <div className="page-content">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="page-title">My Appointments</h1>
          <p className="page-subtitle">{appointments.length} total appointments</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowBook(true)}>
          <Plus size={18} /> Book Appointment
        </button>
      </div>

      <div className="filter-bar">
        {statusFilters.map(s => (
          <button key={s} className={`btn btn-sm ${filter === s ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter(s)} style={{ textTransform: 'capitalize' }}>
            {s}
          </button>
        ))}
      </div>

      <div className="card">
        {loading ? (
          <div className="flex-center" style={{ padding: 40 }}><div className="spinner" /></div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <Calendar size={48} className="empty-icon" />
            <p className="empty-title">No appointments found</p>
            <p className="empty-desc">Book your first appointment with a doctor</p>
            <button className="btn btn-primary mt-4" onClick={() => setShowBook(true)}>
              <Plus size={16} /> Book Appointment
            </button>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>Doctor</th><th>Specialization</th><th>Date</th><th>Time</th><th>Queue</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.map(a => (
                  <tr key={a._id}>
                    <td><strong>Dr. {a.doctorId?.userId?.name || '—'}</strong></td>
                    <td className="text-muted">{a.doctorId?.specialization || '—'}</td>
                    <td>{new Date(a.date).toLocaleDateString()}</td>
                    <td><div style={{ display:'flex', alignItems:'center', gap:5 }}><Clock size={13} className="text-muted" />{a.time}</div></td>
                    <td>#{a.queueNumber || '—'}</td>
                    <td><span className={`badge badge-${a.status}`}>{a.status}</span></td>
                    <td>
                      <div className="action-row">
                        {(a.status === 'pending' || a.status === 'confirmed') && (
                          <>
                            <button className="btn btn-sm btn-warning" onClick={() => setRescheduleAppt(a)}>Reschedule</button>
                            <button className="btn btn-sm btn-danger" onClick={() => handleCancel(a._id)}>Cancel</button>
                          </>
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

      {showBook && <BookModal doctors={doctors} onClose={() => setShowBook(false)} onSuccess={fetchData} />}
      {rescheduleAppt && <RescheduleModal appt={rescheduleAppt} onClose={() => setRescheduleAppt(null)} onSuccess={fetchData} />}
    </div>
  );
};

export default PatientAppointments;
