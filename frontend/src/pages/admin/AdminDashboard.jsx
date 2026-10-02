import { useEffect, useState } from 'react';
import { getDashboardStats } from '../../api/services';
import { Users, Stethoscope, UserCog, Calendar, CreditCard, TrendingUp, Activity, IndianRupee } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const StatCard = ({ icon: Icon, label, value, color = 'var(--accent)' }) => (
  <div className="stat-card">
    <div>
      <div className="stat-value">{value ?? '—'}</div>
      <div className="stat-label">{label}</div>
    </div>
    <div className="stat-icon" style={{ background: `${color}20`, color }}>
      <Icon size={22} />
    </div>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getDashboardStats()
      .then(res => setStats(res.data.dashboard))
      .catch(err => setError(err.response?.data?.message || 'Failed to load dashboard'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;
  if (error) return <div className="page-content"><div className="alert alert-error">{error}</div></div>;

  const chartData = [
    { name: 'Patients', value: stats?.totalPatients },
    { name: 'Doctors', value: stats?.totalDoctors },
    { name: 'Employees', value: stats?.totalEmployees },
    { name: 'Appointments', value: stats?.totalAppointments },
    { name: 'Bills', value: stats?.totalBills },
    { name: 'Payments', value: stats?.totalPayments },
  ];

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">Hospital management overview</p>
      </div>

      <div className="stats-grid">
        <StatCard icon={Users} label="Total Patients" value={stats?.totalPatients} />
        <StatCard icon={Stethoscope} label="Total Doctors" value={stats?.totalDoctors} color="#06b6d4" />
        <StatCard icon={UserCog} label="Total Employees" value={stats?.totalEmployees} color="#a78bfa" />
        <StatCard icon={Calendar} label="Total Appointments" value={stats?.totalAppointments} color="#f59e0b" />
        <StatCard icon={CreditCard} label="Total Bills" value={stats?.totalBills} color="#22c55e" />
        <StatCard icon={TrendingUp} label="Total Payments" value={stats?.totalPayments} color="#ef4444" />
        <StatCard icon={IndianRupee} label="Total Revenue" value={`₹${(stats?.totalRevenue || 0).toLocaleString()}`} color="#22c55e" />
      </div>

      <div className="card mb-6">
        <div className="section-header">
          <h2 className="section-title">Hospital Statistics</h2>
          <Activity size={18} className="text-muted" />
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text-primary)' }}
            />
            <Bar dataKey="value" fill="url(#barGrad)" radius={[6, 6, 0, 0]} />
            <defs>
              <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4f8ef7" />
                <stop offset="100%" stopColor="#a78bfa" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AdminDashboard;
