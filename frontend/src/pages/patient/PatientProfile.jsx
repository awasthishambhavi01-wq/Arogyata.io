import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getPatientProfile,
  createPatientProfile,
  updatePatientProfile,
} from "../../api/patient";
import { PageHeader } from "../../components/layout/DashboardLayout";
import Card from "../../components/common/Card";
import { Input, Select } from "../../components/common/Input";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";

export default function PatientProfile() {
  const [profile, setProfile] = useState(null);
  const [exists, setExists] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    dob: "",
    gender: "",
    bloodGroup: "",
    address: "",
  });

  useEffect(() => {
    getPatientProfile()
      .then((res) => {
        const data = res.data.data;
        setProfile(data);
        setExists(true);
        setForm({
          dob: data.dob ? data.dob.slice(0, 10) : "",
          gender: data.gender || "",
          bloodGroup: data.bloodGroup || "",
          address: data.address || "",
        });
      })
      .catch(() => setExists(false))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (exists) {
        await updatePatientProfile(form);
        toast.success("Profile updated");
      } else {
        await createPatientProfile(form);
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
        subtitle={exists ? "Update your personal details" : "Complete your profile to continue"}
      />
      <Card className="max-w-xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Date of birth"
            type="date"
            required
            value={form.dob}
            onChange={(e) => setForm({ ...form, dob: e.target.value })}
          />
          <Select
            label="Gender"
            required
            value={form.gender}
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </Select>
          <Select
            label="Blood group"
            required
            value={form.bloodGroup}
            onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })}
          >
            <option value="">Select blood group</option>
            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
              <option key={bg} value={bg}>
                {bg}
              </option>
            ))}
          </Select>
          <Input
            label="Address"
            required
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
          <Button type="submit" loading={saving}>
            {exists ? "Save changes" : "Create profile"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
