import { useEffect, useState } from 'react';
import {
  getReportsdashboard, getRevenueReport, getDoctorReport,
  getDepartmentReport, getAppointmentReport, getLabReportStats
} from '../../api/services';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, Legend, LineChart, Line } from 'recharts';
import { BarChart3 } from 'lucide-react';
import toast from 'react-hot-toast';

const COLORS = ['#4f8ef7', '#a78bfa', '#22c55e', '#f59e0b', '#ef4444', '#06b6d4'];

const AdminReports = () => {
  const [tab, setTab] = useState('dashboard');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchMap = {
    dashboard: getReportsdashboard,
    revenue: getRevenueReport,
    doctors: getDoctorReport,
    departments: getDepartmentReport,
    appointments: getAppointmentReport,
    'lab-reports': getLabReportStats,
  };

  useEffect(() => {
    setLoading(true);
    setData(null);
    fetchMap[tab]()
      .then(res => setData(res.data))
      .catch(() => toast.error('Failed to load report'))
      .finally(() => setLoading(false));
  }, [tab]);

  const tabs = [
    { id: 'dashboard', label: 'Overview' },
    { id: 'revenue', label: 'Revenue' },
    { id: 'doctors', label: 'Doctors' },
    { id: 'departments', label: 'Departments' },
    { id: 'appointments', label: 'Appointments' },
    { id: 'lab-reports', label: 'Lab Reports' },
  ];

  const renderRevenue = () => {
    if (!data?.monthlyRevenue) return <p className="text-muted">No revenue data.</p>;
    return (
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data.monthlyRevenue}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
          <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
          <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text-primary)' }} />
          <Line type="monotone" dataKey="revenue" stroke="#4f8ef7" strokeWidth={2} dot={{ fill: '#4f8ef7' }} />
        </LineChart>
      </ResponsiveContainer>
    );
  };

  const renderPie = (chartData, nameKey, valueKey) => {
    if (!chartData?.length) return <p className="text-muted">No data available.</p>;
    return (
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={chartData} dataKey={valueKey} nameKey={nameKey} cx="50%" cy="50%" outerRadius={110} label>
            {chartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8 }} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    );
  };

  const renderGenericBar = (chartData, nameKey, valueKey) => {
    if (!chartData?.length) return <p className="text-muted">No data available.</p>;
    return (
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={nameKey} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
          <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text-primary)' }} />
          <Bar dataKey={valueKey} fill="#4f8ef7" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    );
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Reports & Analytics</h1>
        <p className="page-subtitle">Hospital-wide insights and statistics</p>
      </div>

      <div className="tab-nav">
        {tabs.map(t => (
          <button key={t.id} className={`tab-btn ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex-center" style={{ padding: 80 }}><div className="spinner" /></div>
      ) : (
        <div className="card">
          {!data ? (
            <div className="empty-state">
              <BarChart3 size={48} className="empty-icon" />
              <p className="empty-title">No report data available</p>
            </div>
          ) : (
            <div>
              {/* Dashboard/Overview */}
              {tab === 'dashboard' && data.summary && (
                <div className="stats-grid">
                  {Object.entries(data.summary).map(([key, val]) => (
                    <div key={key} className="stat-card">
                      <div>
                        <div className="stat-value">{typeof val === 'number' ? val.toLocaleString() : val}</div>
                        <div className="stat-label">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Revenue */}
              {tab === 'revenue' && (
                <div>
                  <h3 className="section-title mb-4">Monthly Revenue</h3>
                  {renderRevenue()}
                  {data.totalRevenue !== undefined && (
                    <div className="mt-4" style={{ textAlign: 'center' }}>
                      <span className="stat-value text-success">₹{Number(data.totalRevenue || 0).toLocaleString()}</span>
                      <p className="stat-label">Total Revenue</p>
                    </div>
                  )}
                </div>
              )}

              {/* Doctors */}
              {tab === 'doctors' && (
                <div>
                  <h3 className="section-title mb-4">Appointments per Doctor</h3>
                  {renderGenericBar(data.doctors, 'name', 'appointmentCount')}
                </div>
              )}

              {/* Departments */}
              {tab === 'departments' && (
                <div>
                  <h3 className="section-title mb-4">Patients per Department</h3>
                  {renderPie(data.departments, 'name', 'patientCount')}
                </div>
              )}

              {/* Appointments */}
              {tab === 'appointments' && (
                <div>
                  <h3 className="section-title mb-4">Appointment Status Distribution</h3>
                  {renderPie(data.statusBreakdown, 'status', 'count')}
                </div>
              )}

              {/* Lab Reports */}
              {tab === 'lab-reports' && (
                <div>
                  <h3 className="section-title mb-4">Lab Report Statistics</h3>
                  {renderGenericBar(data.testTypes, 'type', 'count')}
                  {data.pendingCount !== undefined && (
                    <div className="mt-4 flex gap-4">
                      <div className="stat-card" style={{ flex: 1 }}>
                        <div><div className="stat-value">{data.pendingCount}</div><div className="stat-label">Pending</div></div>
                      </div>
                      <div className="stat-card" style={{ flex: 1 }}>
                        <div><div className="stat-value text-success">{data.completedCount}</div><div className="stat-label">Completed</div></div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Fallback: Show raw JSON */}
              {tab === 'dashboard' && !data.summary && (
                <pre style={{ fontSize: '0.75rem', color: 'var(--text-muted)', overflow: 'auto' }}>
                  {JSON.stringify(data, null, 2)}
                </pre>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminReports;
