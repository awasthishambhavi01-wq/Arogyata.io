import { useEffect, useState } from "react";
import { FlaskConical } from "lucide-react";
import { getPatientLabReports } from "../../api/patient";
import { PageHeader } from "../../components/layout/DashboardLayout";
import Card from "../../components/common/Card";
import Table from "../../components/common/Table";
import Badge from "../../components/common/Badge";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

export default function LabReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPatientLabReports()
      .then((res) => setReports(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageHeader title="Lab Reports" subtitle="Track your test requests and results" />
      <Card>
        {loading ? (
          <Loader />
        ) : reports.length === 0 ? (
          <EmptyState icon={FlaskConical} title="No lab reports yet" />
        ) : (
          <Table columns={["Test", "Requested by", "Status", "Report"]}>
            {reports.map((r) => (
              <tr key={r._id}>
                <td className="py-3 pr-4 font-medium">{r.testType}</td>
                <td className="py-3 pr-4">Dr. {r.doctorId?.userId?.name || "—"}</td>
                <td className="py-3 pr-4">
                  <Badge status={r.status} />
                </td>
                <td className="py-3 pr-4">
                  {r.resultUrl ? (
                    <a
                      href={`${import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000"}${r.resultUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-primary-600"
                    >
                      View PDF
                    </a>
                  ) : (
                    <span className="text-xs text-ink/40">Awaiting result</span>
                  )}
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  );
}
