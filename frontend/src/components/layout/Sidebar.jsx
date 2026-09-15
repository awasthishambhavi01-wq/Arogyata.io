import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  User,
  CalendarDays,
  FileText,
  FlaskConical,
  Receipt,
  Users,
  Stethoscope,
  ClipboardList,
  LogOut,
  Activity,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const navByRole = {
  patient: [
    { to: "/patient", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "/patient/profile", label: "My Profile", icon: User },
    { to: "/patient/appointments", label: "Appointments", icon: CalendarDays },
    { to: "/patient/medical-records", label: "Medical Records", icon: FileText },
    { to: "/patient/lab-reports", label: "Lab Reports", icon: FlaskConical },
    { to: "/patient/bills", label: "Bills & Payments", icon: Receipt },
  ],
  doctor: [
    { to: "/doctor", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "/doctor/profile", label: "My Profile", icon: User },
    { to: "/doctor/appointments", label: "Appointments", icon: CalendarDays },
    { to: "/doctor/patients", label: "My Patients", icon: Users },
  ],
  admin: [
    { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "/admin/patients", label: "Patients", icon: Users },
    { to: "/admin/doctors", label: "Doctors", icon: Stethoscope },
    { to: "/admin/employees", label: "Employees", icon: ClipboardList },
  ],
  employee: [
    { to: "/employee", label: "Dashboard", icon: LayoutDashboard, end: true },
  ],
};

export default function Sidebar() {
  const { user, logout } = useAuth();
  const items = navByRole[user?.role] || [];

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-line bg-surface">
      <div className="flex items-center gap-2 px-6 py-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500 text-white">
          <Activity size={18} />
        </div>
        <span className="text-lg font-bold text-ink">Arogyata</span>
      </div>

      <nav className="scrollbar-thin flex-1 space-y-1 overflow-y-auto px-3">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-primary-50 text-primary-600"
                  : "text-ink/60 hover:bg-canvas hover:text-ink"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-line p-3">
        <div className="mb-2 px-3 py-2">
          <p className="truncate text-sm font-semibold text-ink">{user?.name}</p>
          <p className="truncate text-xs capitalize text-ink/50">{user?.role}</p>
        </div>
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded px-3 py-2.5 text-sm font-medium text-danger-500 hover:bg-danger-100"
        >
          <LogOut size={18} />
          Log out
        </button>
      </div>
    </aside>
  );
}
