import { useEffect, useState } from "react";
import { Users, Stethoscope, ClipboardList, CalendarDays, Receipt, IndianRupee } from "lucide-react";
import { getDashboardStats } from "../../api/admin";
import { PageHeader } from "../../components/layout/DashboardLayout";
import { StatCard } from "../../components/common/Card";
import Loader from "../../components/common/Loader";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats()
      .then((res) => setStats(res.data.dashboard))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <PageHeader title="Admin Dashboard" subtitle="Hospital-wide overview" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Total patients" value={stats?.totalPatients ?? 0} icon={Users} />
        <StatCard label="Total doctors" value={stats?.totalDoctors ?? 0} icon={Stethoscope} tone="accent" />
        <StatCard label="Total employees" value={stats?.totalEmployees ?? 0} icon={ClipboardList} />
        <StatCard label="Total appointments" value={stats?.totalAppointments ?? 0} icon={CalendarDays} />
        <StatCard label="Total bills" value={stats?.totalBills ?? 0} icon={Receipt} tone="accent" />
        <StatCard label="Total revenue" value={`₹${stats?.totalRevenue ?? 0}`} icon={IndianRupee} />
      </div>
    </div>
  );
}
