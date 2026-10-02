import { useEffect, useState } from 'react';
import { getAllEmployees, getEmployeeById } from '../../api/services';
import { UserCog, Eye, Search, X } from 'lucide-react';
import toast from 'react-hot-toast';

const EmployeeModal = ({ employee, onClose }) => {
  if (!employee) return null;
  const e = employee.employee || {};
  const u = e.userId || {};
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={ev => ev.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Employee Details</h2>
          <button className="modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="modal-body">
          <div className="info-row">
            <div className="info-item"><label>Name</label><span>{u.name}</span></div>
            <div className="info-item"><label>Email</label><span>{u.email}</span></div>
            <div className="info-item"><label>Phone</label><span>{u.phone || '—'}</span></div>
          </div>
          <div className="info-row">
            <div className="info-item"><label>Role</label><span className={`badge badge-employee`}>{e.role}</span></div>
            <div className="info-item"><label>Shift</label><span>{e.shift}</span></div>
            <div className="info-item"><label>Department</label><span>{e.departmentId?.name || '—'}</span></div>
          </div>
          <div className="info-row">
            <div className="info-item"><label>Joined</label><span>{new Date(e.createdAt).toLocaleDateString()}</span></div>
          </div>
        </div>
        <div className="modal-footer"><button className="btn btn-secondary" onClick={onClose}>Close</button></div>
      </div>
    </div>
  );
};

const AdminEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    getAllEmployees()
      .then(res => setEmployees(res.data.employees || []))
      .catch(() => toast.error('Failed to load employees'))
      .finally(() => setLoading(false));
  }, []);

  const handleView = async (id) => {
    try {
      const res = await getEmployeeById(id);
      setDetail(res.data);
    } catch { toast.error('Failed to load employee details'); }
  };

  const filtered = employees.filter(e => {
    const name = e.userId?.name?.toLowerCase() || '';
    const role = e.role?.toLowerCase() || '';
    const q = search.toLowerCase();
    return name.includes(q) || role.includes(q);
  });

  const shiftColor = { Morning: '#f59e0b', Evening: '#4f8ef7', Night: '#a78bfa' };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Employees</h1>
        <p className="page-subtitle">{employees.length} registered employees</p>
      </div>

      <div className="filter-bar">
        <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input className="form-input" style={{ paddingLeft: 38 }}
            placeholder="Search by name or role..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="card">
        {loading ? <div className="flex-center" style={{ padding: 40 }}><div className="spinner" /></div>
          : filtered.length === 0 ? (
            <div className="empty-state">
              <UserCog size={48} className="empty-icon" />
              <p className="empty-title">No employees found</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr><th>Name</th><th>Email</th><th>Role</th><th>Shift</th><th>Department</th><th>Joined</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {filtered.map(e => (
                    <tr key={e._id}>
                      <td><strong>{e.userId?.name || '—'}</strong></td>
                      <td className="text-muted">{e.userId?.email || '—'}</td>
                      <td><span className="badge badge-employee">{e.role}</span></td>
                      <td>
                        <span style={{
                          fontSize: '0.78rem', fontWeight: 600, padding: '3px 10px', borderRadius: 20,
                          background: `${shiftColor[e.shift]}20`, color: shiftColor[e.shift]
                        }}>{e.shift}</span>
                      </td>
                      <td>{e.departmentId?.name || '—'}</td>
                      <td className="text-muted">{new Date(e.createdAt).toLocaleDateString()}</td>
                      <td>
                        <button className="btn btn-sm btn-outline btn-icon" onClick={() => handleView(e._id)}><Eye size={15} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
      </div>

      {detail && <EmployeeModal employee={detail} onClose={() => setDetail(null)} />}
    </div>
  );
};

export default AdminEmployees;
