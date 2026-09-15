import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { getAllDoctors } from "../../api/doctor";
import { bookAppointment } from "../../api/appointment";
import { PageHeader } from "../../components/layout/DashboardLayout";
import Card from "../../components/common/Card";
import { Input, Select } from "../../components/common/Input";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";

export default function BookAppointment() {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ doctorId: "", date: "", time: "" });

  useEffect(() => {
    getAllDoctors()
      .then((res) => setDoctors(res.data.data || []))
      .catch(() => toast.error("Failed to load doctors"))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await bookAppointment(form);
      toast.success("Appointment booked successfully");
      navigate("/patient/appointments");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not book appointment");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <PageHeader title="Book an appointment" subtitle="Choose a doctor, date, and time" />
      <Card className="max-w-lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Select
            label="Doctor"
            required
            value={form.doctorId}
            onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
          >
            <option value="">Select a doctor</option>
            {doctors.map((doc) => (
              <option key={doc._id} value={doc._id}>
                Dr. {doc.userId?.name} — {doc.specialization}
              </option>
            ))}
          </Select>
          <Input
            label="Date"
            type="date"
            required
            min={new Date().toISOString().slice(0, 10)}
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          <Input
            label="Time"
            type="time"
            required
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
          />
          <Button type="submit" loading={submitting} className="w-full">
            Confirm booking
          </Button>
        </form>
      </Card>
    </div>
  );
}
