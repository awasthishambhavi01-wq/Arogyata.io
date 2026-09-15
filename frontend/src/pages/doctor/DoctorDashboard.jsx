import { useEffect, useState } from "react";
import { CalendarDays, Users, ClipboardList } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { getDoctorAppointments } from "../../api/doctor";
import { PageHeader } from "../../components/layout/DashboardLayout";
import { StatCard } from "../../components/common/Card";
import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

export default function DoctorDashboard() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDoctorAppointments()
      .then((res) => setAppointments(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const today = new Date().toDateString();
  const todaysAppointments = appointments.filter(
    (a) => new Date(a.date).toDateString() === today
  );
  const pending = appointments.filter((a) => a.status === "pending");

  return (
    <div>
      <PageHeader title={`Welcome, Dr. ${user?.name?.split(" ")[0] || ""}`} subtitle="Your day at a glance" />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Today's appointments" value={todaysAppointments.length} icon={CalendarDays} />
        <StatCard label="Pending confirmation" value={pending.length} icon={ClipboardList} tone="accent" />
        <StatCard label="Total appointments" value={appointments.length} icon={Users} />
      </div>

      <Card title="Today's schedule">
        {loading ? (
          <Loader />
        ) : todaysAppointments.length === 0 ? (
          <EmptyState icon={CalendarDays} title="No appointments scheduled for today" />
        ) : (
          <div className="space-y-3">
            {todaysAppointments.map((appt) => (
              <div key={appt._id} className="flex items-center justify-between rounded border border-line px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-ink">{appt.patientId?.userId?.name}</p>
                  <p className="text-xs text-ink/50">{appt.time} · Queue #{appt.queueNumber}</p>
                </div>
                <Badge status={appt.status} />
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
