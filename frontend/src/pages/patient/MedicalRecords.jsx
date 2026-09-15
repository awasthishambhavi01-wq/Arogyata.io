import { useEffect, useState } from "react";
import { FileText } from "lucide-react";
import { getPatientMedicalRecords } from "../../api/patient";
import { PageHeader } from "../../components/layout/DashboardLayout";
import Card from "../../components/common/Card";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

export default function MedicalRecords() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPatientMedicalRecords()
      .then((res) => setRecords(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageHeader title="Medical Records" subtitle="Your diagnosis and visit history" />
      {loading ? (
        <Loader />
      ) : records.length === 0 ? (
        <EmptyState icon={FileText} title="No medical records yet" />
      ) : (
        <div className="space-y-4">
          {records.map((rec) => (
            <Card key={rec._id}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-ink">{rec.diagnosis}</p>
                  <p className="mt-1 text-sm text-ink/60">
                    Dr. {rec.doctorId?.userId?.name || "—"}
                  </p>
                </div>
                <p className="text-xs text-ink/40">
                  {new Date(rec.date || rec.createdAt).toLocaleDateString()}
                </p>
              </div>
              {rec.notes && <p className="mt-3 text-sm text-ink/70">{rec.notes}</p>}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
