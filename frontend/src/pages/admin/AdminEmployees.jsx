import { useEffect, useState } from "react";
import { ClipboardList } from "lucide-react";
import { getAllEmployees } from "../../api/admin";
import { PageHeader } from "../../components/layout/DashboardLayout";
import Card from "../../components/common/Card";
import Table from "../../components/common/Table";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

export default function AdminEmployees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllEmployees()
      .then((res) => setEmployees(res.data.employees || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageHeader title="Employees" subtitle="Receptionists, nurses, lab and pharmacy staff" />
      <Card>
        {loading ? (
          <Loader />
        ) : employees.length === 0 ? (
          <EmptyState icon={ClipboardList} title="No employees registered yet" />
        ) : (
          <Table columns={["Name", "Email", "Role", "Shift", "Department"]}>
            {employees.map((e) => (
              <tr key={e._id}>
                <td className="py-3 pr-4 font-medium">{e.userId?.name}</td>
                <td className="py-3 pr-4">{e.userId?.email}</td>
                <td className="py-3 pr-4 capitalize">{e.role}</td>
                <td className="py-3 pr-4">{e.shift}</td>
                <td className="py-3 pr-4">{e.departmentId?.name || "—"}</td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  );
}
