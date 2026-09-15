import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { CalendarDays } from "lucide-react";
import { getDoctorAppointments } from "../../api/doctor";
import { updateAppointmentStatus } from "../../api/appointment";
import { PageHeader } from "../../components/layout/DashboardLayout";
import Card from "../../components/common/Card";
import Table from "../../components/common/Table";
import Badge from "../../components/common/Badge";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import { Select } from "../../components/common/Input";

const STATUS_OPTIONS = ["pending", "confirmed", "completed", "cancelled"];

export default function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    getDoctorAppointments()
      .then((res) => setAppointments(res.data.data || []))
      .catch(() => toast.error("Failed to load appointments"))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleStatusChange = async (id, status) => {
    try {
      await updateAppointmentStatus(id, status);
      toast.success("Status updated");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update status");
    }
  };

  return (
    <div>
      <PageHeader title="Appointments" subtitle="Manage your appointment schedule" />
      <Card>
        {loading ? (
          <Loader />
        ) : appointments.length === 0 ? (
          <EmptyState icon={CalendarDays} title="No appointments yet" />
        ) : (
          <Table columns={["Patient", "Date", "Time", "Queue #", "Status", "Actions"]}>
            {appointments.map((appt) => (
              <tr key={appt._id}>
                <td className="py-3 pr-4 font-medium">{appt.patientId?.userId?.name || "—"}</td>
                <td className="py-3 pr-4">{new Date(appt.date).toLocaleDateString()}</td>
                <td className="py-3 pr-4">{appt.time}</td>
                <td className="py-3 pr-4">{appt.queueNumber}</td>
                <td className="py-3 pr-4">
                  <Select
                    className="!py-1.5 !text-xs"
                    value={appt.status}
                    onChange={(e) => handleStatusChange(appt._id, e.target.value)}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </Select>
                </td>
                <td className="py-3 pr-4">
                  <Link
                    to={`/doctor/prescriptions/new?appointmentId=${appt._id}`}
                    className="text-xs font-semibold text-primary-600"
                  >
                    Write prescription
                  </Link>
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  );
}
