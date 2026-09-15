import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { CalendarDays } from "lucide-react";
import { getPatientAppointments } from "../../api/patient";
import { cancelAppointment, rescheduleAppointment } from "../../api/appointment";
import { PageHeader } from "../../components/layout/DashboardLayout";
import Card from "../../components/common/Card";
import Table from "../../components/common/Table";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import Modal from "../../components/common/Modal";
import { Input } from "../../components/common/Input";

export default function PatientAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rescheduleTarget, setRescheduleTarget] = useState(null);
  const [rescheduleForm, setRescheduleForm] = useState({ date: "", time: "" });

  const load = () => {
    setLoading(true);
    getPatientAppointments()
      .then((res) => setAppointments(res.data.data || []))
      .catch(() => toast.error("Failed to load appointments"))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleCancel = async (id) => {
    if (!confirm("Cancel this appointment?")) return;
    try {
      await cancelAppointment(id);
      toast.success("Appointment cancelled");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not cancel appointment");
    }
  };

  const handleReschedule = async (e) => {
    e.preventDefault();
    try {
      await rescheduleAppointment(rescheduleTarget._id, rescheduleForm);
      toast.success("Appointment rescheduled");
      setRescheduleTarget(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not reschedule");
    }
  };

  return (
    <div>
      <PageHeader
        title="Appointments"
        subtitle="View and manage your appointments"
        action={
          <Link to="/patient/appointments/book">
            <Button>Book appointment</Button>
          </Link>
        }
      />

      <Card>
        {loading ? (
          <Loader />
        ) : appointments.length === 0 ? (
          <EmptyState icon={CalendarDays} title="No appointments yet" />
        ) : (
          <Table columns={["Doctor", "Date", "Time", "Queue #", "Status", "Actions"]}>
            {appointments.map((appt) => (
              <tr key={appt._id}>
                <td className="py-3 pr-4 font-medium">Dr. {appt.doctorId?.userId?.name || "—"}</td>
                <td className="py-3 pr-4">{new Date(appt.date).toLocaleDateString()}</td>
                <td className="py-3 pr-4">{appt.time}</td>
                <td className="py-3 pr-4">{appt.queueNumber}</td>
                <td className="py-3 pr-4">
                  <Badge status={appt.status} />
                </td>
                <td className="py-3 pr-4">
                  {appt.status !== "cancelled" && appt.status !== "completed" && (
                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          setRescheduleTarget(appt);
                          setRescheduleForm({ date: appt.date.slice(0, 10), time: appt.time });
                        }}
                        className="text-xs font-semibold text-primary-600"
                      >
                        Reschedule
                      </button>
                      <button
                        onClick={() => handleCancel(appt._id)}
                        className="text-xs font-semibold text-danger-500"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>

      <Modal
        open={!!rescheduleTarget}
        onClose={() => setRescheduleTarget(null)}
        title="Reschedule appointment"
      >
        <form onSubmit={handleReschedule} className="space-y-4">
          <Input
            label="New date"
            type="date"
            required
            value={rescheduleForm.date}
            onChange={(e) => setRescheduleForm({ ...rescheduleForm, date: e.target.value })}
          />
          <Input
            label="New time"
            type="time"
            required
            value={rescheduleForm.time}
            onChange={(e) => setRescheduleForm({ ...rescheduleForm, time: e.target.value })}
          />
          <Button type="submit" className="w-full">
            Confirm reschedule
          </Button>
        </form>
      </Modal>
    </div>
  );
}
