import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Users } from "lucide-react";
import { getAllPatients, deletePatient } from "../../api/admin";
import { PageHeader } from "../../components/layout/DashboardLayout";
import Card from "../../components/common/Card";
import Table from "../../components/common/Table";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

export default function AdminPatients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    getAllPatients()
      .then((res) => setPatients(res.data.patients || []))
      .catch(() => toast.error("Failed to load patients"))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this patient? This cannot be undone.")) return;
    try {
      await deletePatient(id);
      toast.success("Patient deleted");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete patient");
    }
  };

  return (
    <div>
      <PageHeader title="Patients" subtitle="All registered patients" />
      <Card>
        {loading ? (
          <Loader />
        ) : patients.length === 0 ? (
          <EmptyState icon={Users} title="No patients registered yet" />
        ) : (
          <Table columns={["Name", "Email", "Phone", "Blood group", "Actions"]}>
            {patients.map((p) => (
              <tr key={p._id}>
                <td className="py-3 pr-4 font-medium">{p.userId?.name}</td>
                <td className="py-3 pr-4">{p.userId?.email}</td>
                <td className="py-3 pr-4">{p.userId?.phone}</td>
                <td className="py-3 pr-4">{p.bloodGroup || "—"}</td>
                <td className="py-3 pr-4">
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="text-xs font-semibold text-danger-500"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  );
}
