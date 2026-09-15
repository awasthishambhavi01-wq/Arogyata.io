import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Plus, Trash2 } from "lucide-react";
import { getAllMedicines, createPrescription } from "../../api/pharmacy";
import { PageHeader } from "../../components/layout/DashboardLayout";
import Card from "../../components/common/Card";
import { Input, Select, TextArea } from "../../components/common/Input";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";

const emptyItem = { medicineId: "", quantity: 1, dose: "", frequency: "" };

export default function CreatePrescription() {
  const [searchParams] = useSearchParams();
  const appointmentId = searchParams.get("appointmentId");
  const navigate = useNavigate();

  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState([emptyItem]);

  useEffect(() => {
    getAllMedicines()
      .then((res) => setMedicines(res.data.data || []))
      .catch(() => toast.error("Failed to load medicines"))
      .finally(() => setLoading(false));
  }, []);

  const updateItem = (index, field, value) => {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    setItems(updated);
  };

  const addItem = () => setItems([...items, emptyItem]);
  const removeItem = (index) => setItems(items.filter((_, i) => i !== index));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!appointmentId) {
      toast.error("Missing appointment reference. Open this page from an appointment.");
      return;
    }
    setSubmitting(true);
    try {
      await createPrescription({
        appointmentId,
        notes,
        medicines: items.map((i) => ({ ...i, quantity: Number(i.quantity) })),
      });
      toast.success("Prescription created");
      navigate("/doctor/appointments");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not create prescription");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  if (!appointmentId) {
    return (
      <div>
        <PageHeader title="Write prescription" />
        <Card>
          <p className="text-sm text-ink/60">
            No appointment selected. Go to <strong>Appointments</strong> and choose
            "Write prescription" for a specific patient visit.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Write prescription" subtitle="Add medicines and notes for this visit" />
      <Card className="max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-5">
          <TextArea
            label="Notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Diagnosis notes, follow-up instructions…"
          />

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-ink/80">Medicines</span>
              <button type="button" onClick={addItem} className="flex items-center gap-1 text-xs font-semibold text-primary-600">
                <Plus size={14} /> Add medicine
              </button>
            </div>
            <div className="space-y-3">
              {items.map((item, i) => (
                <div key={i} className="grid grid-cols-12 items-end gap-2 rounded border border-line p-3">
                  <Select
                    className="col-span-4"
                    label={i === 0 ? "Medicine" : undefined}
                    required
                    value={item.medicineId}
                    onChange={(e) => updateItem(i, "medicineId", e.target.value)}
                  >
                    <option value="">Select</option>
                    {medicines.map((m) => (
                      <option key={m._id} value={m._id} disabled={m.stock === 0}>
                        {m.name} {m.stock === 0 ? "(out of stock)" : `(${m.stock} in stock)`}
                      </option>
                    ))}
                  </Select>
                  <Input
                    className="col-span-2"
                    label={i === 0 ? "Qty" : undefined}
                    type="number"
                    min={1}
                    required
                    value={item.quantity}
                    onChange={(e) => updateItem(i, "quantity", e.target.value)}
                  />
                  <Input
                    className="col-span-2"
                    label={i === 0 ? "Dose" : undefined}
                    required
                    placeholder="500mg"
                    value={item.dose}
                    onChange={(e) => updateItem(i, "dose", e.target.value)}
                  />
                  <Input
                    className="col-span-3"
                    label={i === 0 ? "Frequency" : undefined}
                    required
                    placeholder="Twice daily"
                    value={item.frequency}
                    onChange={(e) => updateItem(i, "frequency", e.target.value)}
                  />
                  {items.length > 1 && (
                    <button type="button" onClick={() => removeItem(i)} className="col-span-1 p-2 text-danger-500">
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <Button type="submit" loading={submitting}>
            Save prescription
          </Button>
        </form>
      </Card>
    </div>
  );
}
