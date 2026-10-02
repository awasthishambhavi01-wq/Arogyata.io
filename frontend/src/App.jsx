import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

// Auth
import Login from './pages/Login';
import Register from './pages/Register';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminPatients from './pages/admin/AdminPatients';
import AdminDoctors from './pages/admin/AdminDoctors';
import AdminEmployees from './pages/admin/AdminEmployees';
import AdminBilling from './pages/admin/AdminBilling';
import AdminReports from './pages/admin/AdminReports';

// Patient
import PatientDashboard from './pages/patient/PatientDashboard';
import PatientProfile from './pages/patient/PatientProfile';
import PatientAppointments from './pages/patient/PatientAppointments';
import PatientMedicalRecords from './pages/patient/PatientMedicalRecords';
import PatientLabReports from './pages/patient/PatientLabReports';
import PatientBills from './pages/patient/PatientBills';

// Doctor
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import DoctorPrescriptions from './pages/doctor/DoctorPrescriptions';
import DoctorLabRequests from './pages/doctor/DoctorLabRequests';

// Employee
import EmployeeDashboard from './pages/employee/EmployeeDashboard';

// Shared
import NotificationsPage from './pages/Notifications';

const RoleRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
  if (user.role === 'doctor') return <Navigate to="/doctor/dashboard" replace />;
  if (user.role === 'patient') return <Navigate to="/patient/dashboard" replace />;
  if (user.role === 'employee') return <Navigate to="/employee/dashboard" replace />;
  return <Navigate to="/login" replace />;
};

const AuthLayout = ({ children }) => {
  const { user } = useAuth();
  return (
    <div className="app-layout">
      {user && <Navbar />}
      {children}
    </div>
  );
};

const Unauthorized = () => (
  <div className="unauthorized-screen">
    <h1 style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--danger)' }}>403</h1>
    <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)' }}>Access Denied</h2>
    <p style={{ color: 'var(--text-muted)' }}>You don't have permission to view this page.</p>
    <button className="btn btn-primary" onClick={() => window.history.back()}>Go Back</button>
  </div>
);

function AppRoutes() {
  return (
    <AuthLayout>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="/" element={<RoleRedirect />} />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={
          <ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>
        } />
        <Route path="/admin/patients" element={
          <ProtectedRoute allowedRoles={['admin']}><AdminPatients /></ProtectedRoute>
        } />
        <Route path="/admin/doctors" element={
          <ProtectedRoute allowedRoles={['admin']}><AdminDoctors /></ProtectedRoute>
        } />
        <Route path="/admin/employees" element={
          <ProtectedRoute allowedRoles={['admin']}><AdminEmployees /></ProtectedRoute>
        } />
        <Route path="/admin/billing" element={
          <ProtectedRoute allowedRoles={['admin']}><AdminBilling /></ProtectedRoute>
        } />
        <Route path="/admin/reports" element={
          <ProtectedRoute allowedRoles={['admin']}><AdminReports /></ProtectedRoute>
        } />

        {/* Patient Routes */}
        <Route path="/patient/dashboard" element={
          <ProtectedRoute allowedRoles={['patient']}><PatientDashboard /></ProtectedRoute>
        } />
        <Route path="/patient/profile" element={
          <ProtectedRoute allowedRoles={['patient']}><PatientProfile /></ProtectedRoute>
        } />
        <Route path="/patient/appointments" element={
          <ProtectedRoute allowedRoles={['patient']}><PatientAppointments /></ProtectedRoute>
        } />
        <Route path="/patient/medical-records" element={
          <ProtectedRoute allowedRoles={['patient']}><PatientMedicalRecords /></ProtectedRoute>
        } />
        <Route path="/patient/lab-reports" element={
          <ProtectedRoute allowedRoles={['patient']}><PatientLabReports /></ProtectedRoute>
        } />
        <Route path="/patient/bills" element={
          <ProtectedRoute allowedRoles={['patient']}><PatientBills /></ProtectedRoute>
        } />

        {/* Doctor Routes */}
        <Route path="/doctor/dashboard" element={
          <ProtectedRoute allowedRoles={['doctor']}><DoctorDashboard /></ProtectedRoute>
        } />
        <Route path="/doctor/appointments" element={
          <ProtectedRoute allowedRoles={['doctor']}><DoctorDashboard /></ProtectedRoute>
        } />
        <Route path="/doctor/patients" element={
          <ProtectedRoute allowedRoles={['doctor']}><DoctorDashboard /></ProtectedRoute>
        } />
        <Route path="/doctor/prescriptions" element={
          <ProtectedRoute allowedRoles={['doctor']}><DoctorPrescriptions /></ProtectedRoute>
        } />
        <Route path="/doctor/lab-requests" element={
          <ProtectedRoute allowedRoles={['doctor']}><DoctorLabRequests /></ProtectedRoute>
        } />

        {/* Employee Routes */}
        <Route path="/employee/dashboard" element={
          <ProtectedRoute allowedRoles={['employee']}><EmployeeDashboard /></ProtectedRoute>
        } />
        <Route path="/employee/lab-tests" element={
          <ProtectedRoute allowedRoles={['employee']}><EmployeeDashboard /></ProtectedRoute>
        } />
        <Route path="/employee/pharmacy" element={
          <ProtectedRoute allowedRoles={['employee']}><EmployeeDashboard /></ProtectedRoute>
        } />

        {/* Shared */}
        <Route path="/notifications" element={
          <ProtectedRoute><NotificationsPage /></ProtectedRoute>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthLayout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              fontSize: '0.875rem',
            },
            success: { iconTheme: { primary: '#22c55e', secondary: '#fff' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
          }}
        />
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
