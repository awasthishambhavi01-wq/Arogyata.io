import { useEffect, useState } from "react";
import { Stethoscope } from "lucide-react";
import { getAllDoctorsAdmin } from "../../api/admin";
import { PageHeader } from "../../components/layout/DashboardLayout";
import Card from "../../components/common/Card";
import Table from "../../components/common/Table";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

export default function AdminDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllDoctorsAdmin()
      .then((res) => setDoctors(res.data.doctors || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageHeader title="Doctors" subtitle="All registered doctors" />
      <Card>
        {loading ? (
          <Loader />
        ) : doctors.length === 0 ? (
          <EmptyState icon={Stethoscope} title="No doctors registered yet" />
        ) : (
          <Table columns={["Name", "Email", "Specialization", "Department"]}>
            {doctors.map((d) => (
              <tr key={d._id}>
                <td className="py-3 pr-4 font-medium">Dr. {d.userId?.name}</td>
                <td className="py-3 pr-4">{d.userId?.email}</td>
                <td className="py-3 pr-4">{d.specialization}</td>
                <td className="py-3 pr-4">{d.departmentId?.name || "—"}</td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  );
}
