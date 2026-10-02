import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, Users, UserCog, Calendar, FlaskConical,
  Pill, CreditCard, Bell, BarChart3, LogOut, Menu, X,
  Stethoscope, ChevronDown, Activity, FileText, Home
} from 'lucide-react';

const navConfig = {
  admin: [
    { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/patients', icon: Users, label: 'Patients' },
    { to: '/admin/doctors', icon: Stethoscope, label: 'Doctors' },
    { to: '/admin/employees', icon: UserCog, label: 'Employees' },
    { to: '/admin/billing', icon: CreditCard, label: 'Billing' },
    { to: '/admin/reports', icon: BarChart3, label: 'Reports' },
    { to: '/notifications', icon: Bell, label: 'Notifications' },
  ],
  patient: [
    { to: '/patient/dashboard', icon: Home, label: 'Dashboard' },
    { to: '/patient/profile', icon: UserCog, label: 'My Profile' },
    { to: '/patient/appointments', icon: Calendar, label: 'Appointments' },
    { to: '/patient/medical-records', icon: FileText, label: 'Medical Records' },
    { to: '/patient/lab-reports', icon: FlaskConical, label: 'Lab Reports' },
    { to: '/patient/bills', icon: CreditCard, label: 'My Bills' },
    { to: '/notifications', icon: Bell, label: 'Notifications' },
  ],
  doctor: [
    { to: '/doctor/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/doctor/profile', icon: UserCog, label: 'My Profile' },
    { to: '/doctor/appointments', icon: Calendar, label: 'Appointments' },
    { to: '/doctor/patients', icon: Users, label: 'My Patients' },
    { to: '/doctor/prescriptions', icon: Pill, label: 'Prescriptions' },
    { to: '/doctor/lab-requests', icon: FlaskConical, label: 'Lab Requests' },
    { to: '/notifications', icon: Bell, label: 'Notifications' },
  ],
  employee: [
    { to: '/employee/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/employee/lab-tests', icon: FlaskConical, label: 'Lab Tests' },
    { to: '/employee/pharmacy', icon: Pill, label: 'Pharmacy' },
    { to: '/notifications', icon: Bell, label: 'Notifications' },
  ],
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const links = navConfig[user?.role] || [];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">
          <Activity size={28} className="brand-icon" />
          <span className="brand-name">Arogyata</span>
        </div>

        <div className="navbar-links desktop-only">
          {links.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>

        <div className="navbar-right">
          <div className="user-menu" onClick={() => setUserMenuOpen(!userMenuOpen)}>
            <div className="user-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
            <div className="user-info desktop-only">
              <span className="user-name">{user?.name}</span>
              <span className="user-role">{user?.role}</span>
            </div>
            <ChevronDown size={16} />
            {userMenuOpen && (
              <div className="user-dropdown">
                <div className="dropdown-header">
                  <p className="dropdown-name">{user?.name}</p>
                  <p className="dropdown-email">{user?.email}</p>
                  <span className="role-badge">{user?.role}</span>
                </div>
                <button className="dropdown-item logout-item" onClick={handleLogout}>
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>

          <button className="mobile-menu-btn mobile-only" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mobile-nav">
          {links.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <Icon size={20} />
              <span>{label}</span>
            </NavLink>
          ))}
          <button className="mobile-nav-link logout-link" onClick={handleLogout}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      )}
    </>
  );
};

export default Navbar;
