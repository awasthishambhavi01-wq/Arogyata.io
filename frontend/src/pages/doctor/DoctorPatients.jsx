import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import { getDoctorPatients } from "../../api/doctor";
import { PageHeader } from "../../components/layout/DashboardLayout";
import Card from "../../components/common/Card";
import Table from "../../components/common/Table";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

export default function DoctorPatients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDoctorPatients()
      .then((res) => setPatients(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageHeader title="My Patients" subtitle="Patients who have booked with you" />
      <Card>
        {loading ? (
          <Loader />
        ) : patients.length === 0 ? (
          <EmptyState icon={Users} title="No patients yet" />
        ) : (
          <Table columns={["Name", "Email", "Phone", "Blood group"]}>
            {patients.map((p) => (
              <tr key={p._id}>
                <td className="py-3 pr-4 font-medium">{p.userId?.name}</td>
                <td className="py-3 pr-4">{p.userId?.email}</td>
                <td className="py-3 pr-4">{p.userId?.phone}</td>
                <td className="py-3 pr-4">{p.bloodGroup || "—"}</td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  );
}
