import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, FileText, FlaskConical, Receipt } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { getPatientAppointments } from "../../api/patient";
import { PageHeader } from "../../components/layout/DashboardLayout";
import { StatCard } from "../../components/common/Card";
import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import Button from "../../components/common/Button";

export default function PatientDashboard() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPatientAppointments()
      .then((res) => setAppointments(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const upcoming = appointments.filter((a) => a.status !== "cancelled" && a.status !== "completed");

  return (
    <div>
      <PageHeader
        title={`Welcome, ${user?.name?.split(" ")[0] || "there"}`}
        subtitle="Here's an overview of your care."
        action={
          <Link to="/patient/appointments/book">
            <Button>Book appointment</Button>
          </Link>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Upcoming appointments" value={upcoming.length} icon={CalendarDays} />
        <StatCard label="Total appointments" value={appointments.length} icon={FileText} tone="accent" />
        <Link to="/patient/bills">
          <StatCard label="View bills" value="→" icon={Receipt} />
        </Link>
      </div>

      <Card title="Upcoming appointments">
        {loading ? (
          <Loader />
        ) : upcoming.length === 0 ? (
          <EmptyState
            icon={CalendarDays}
            title="No upcoming appointments"
            description="Book an appointment with a doctor to get started."
            action={
              <Link to="/patient/appointments/book">
                <Button variant="secondary">Book appointment</Button>
              </Link>
            }
          />
        ) : (
          <div className="space-y-3">
            {upcoming.slice(0, 5).map((appt) => (
              <div
                key={appt._id}
                className="flex items-center justify-between rounded border border-line px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-ink">
                    Dr. {appt.doctorId?.userId?.name || "—"}
                  </p>
                  <p className="text-xs text-ink/50">
                    {new Date(appt.date).toLocaleDateString()} · {appt.time}
                  </p>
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
