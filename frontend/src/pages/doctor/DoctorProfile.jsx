import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, Trash2 } from "lucide-react";
import { getDoctorProfile, createDoctorProfile, updateDoctorAvailability } from "../../api/doctor";
import { PageHeader } from "../../components/layout/DashboardLayout";
import Card from "../../components/common/Card";
import { Input, Select } from "../../components/common/Input";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";

const emptySlot = { day: "Monday", startTime: "09:00", endTime: "13:00" };

export default function DoctorProfile() {
  const [exists, setExists] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    departmentId: "",
    specialization: "",
    availability: [emptySlot],
  });

  useEffect(() => {
    getDoctorProfile()
      .then((res) => {
        setExists(true);
        const data = res.data.data;
        setForm({
          departmentId: data.departmentId?._id || data.departmentId || "",
          specialization: data.specialization || "",
          availability: data.availability?.length ? data.availability : [emptySlot],
        });
      })
      .catch(() => setExists(false))
      .finally(() => setLoading(false));
  }, []);

  const updateSlot = (index, field, value) => {
    const updated = [...form.availability];
    updated[index] = { ...updated[index], [field]: value };
    setForm({ ...form, availability: updated });
  };

  const addSlot = () => setForm({ ...form, availability: [...form.availability, emptySlot] });
  const removeSlot = (index) =>
    setForm({ ...form, availability: form.availability.filter((_, i) => i !== index) });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (exists) {
        // Only availability can be updated once a profile exists
        await updateDoctorAvailability({ availability: form.availability });
        toast.success("Availability updated");
      } else {
        await createDoctorProfile(form);
        toast.success("Profile created");
        setExists(true);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <PageHeader
        title="My Profile"
        subtitle={exists ? "Your professional profile" : "Set up your doctor profile"}
      />
      <Card className="max-w-xl">
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Specialization"
            required
            disabled={exists}
            value={form.specialization}
            onChange={(e) => setForm({ ...form, specialization: e.target.value })}
            placeholder="e.g. Cardiology"
          />
          <Input
            label="Department ID"
            required
            disabled={exists}
            value={form.departmentId}
            onChange={(e) => setForm({ ...form, departmentId: e.target.value })}
            placeholder="Paste the department's ID"
          />
          {exists && (
            <p className="text-xs text-ink/40">
              Specialization and department are locked after your profile is created. Only your availability can be updated below.
            </p>
          )}

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-ink/80">Availability</span>
              <button type="button" onClick={addSlot} className="flex items-center gap-1 text-xs font-semibold text-primary-600">
                <Plus size={14} /> Add slot
              </button>
            </div>
            <div className="space-y-3">
              {form.availability.map((slot, i) => (
                <div key={i} className="flex items-end gap-2">
                  <Select
                    className="flex-1"
                    value={slot.day}
                    onChange={(e) => updateSlot(i, "day", e.target.value)}
                  >
                    {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </Select>
                  <Input
                    type="time"
                    value={slot.startTime}
                    onChange={(e) => updateSlot(i, "startTime", e.target.value)}
                  />
                  <Input
                    type="time"
                    value={slot.endTime}
                    onChange={(e) => updateSlot(i, "endTime", e.target.value)}
                  />
                  {form.availability.length > 1 && (
                    <button type="button" onClick={() => removeSlot(i)} className="p-2 text-danger-500">
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <Button type="submit" loading={saving}>
            {exists ? "Update profile" : "Create profile"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
