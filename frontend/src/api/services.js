import API from './axios';

// Auth
export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');

// Patient
export const createPatientProfile = (data) => API.post('/patient/profile', data);
export const getPatientProfile = () => API.get('/patient/profile');
export const updatePatientProfile = (data) => API.put('/patient/profile', data);
export const getPatientAppointments = () => API.get('/patient/appointments');
export const getPatientMedicalRecords = () => API.get('/patient/medical-records');
export const getPatientLabReports = () => API.get('/patient/lab-reports');
export const getPatientBills = () => API.get('/patient/bills');

// Doctor
export const createDoctorProfile = (data) => API.post('/doctor/profile', data);
export const getAllDoctors = () => API.get('/doctor');
export const getDoctorProfile = () => API.get('/doctor/profile');
export const updateDoctorAvailability = (data) => API.put('/doctor/availability', data);
export const getDoctorAppointments = () => API.get('/doctor/appointments');
export const getDoctorPatients = () => API.get('/doctor/patients');

// Appointments
export const bookAppointment = (data) => API.post('/appointments', data);
export const cancelAppointment = (id) => API.put(`/appointments/${id}/cancel`);
export const rescheduleAppointment = (id, data) => API.put(`/appointments/${id}/reschedule`, data);
export const updateAppointmentStatus = (id, data) => API.put(`/appointments/${id}/status`, data);
export const getAppointmentById = (id) => API.get(`/appointments/${id}`);

// Admin
export const getDashboardStats = () => API.get('/admin/dashboard');
export const getAllPatients = () => API.get('/admin/patients');
export const getPatientById = (id) => API.get(`/admin/patients/${id}`);
export const deletePatient = (id) => API.delete(`/admin/patients/${id}`);
export const getAdminAllDoctors = () => API.get('/admin/doctors');
export const getDoctorById = (id) => API.get(`/admin/doctors/${id}`);
export const getAllEmployees = () => API.get('/admin/employees');
export const getEmployeeById = (id) => API.get(`/admin/employees/${id}`);

// Billing
export const generateBill = (data) => API.post('/billing/generate', data);
export const getBillById = (id) => API.get(`/billing/${id}`);
export const getMyBills = () => API.get('/billing/patient/my-bills');
export const createPaymentOrder = (data) => API.post('/billing/create-order', data);
export const verifyPayment = (data) => API.post('/billing/verify', data);
export const updateBillStatus = (id, data) => API.put(`/billing/${id}/status`, data);

// Lab
export const requestLabTest = (data) => API.post('/lab', data);
export const uploadLabReport = (id, formData) =>
  API.put(`/lab/${id}/upload`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const getLabReportsByPatient = (patientId) => API.get(`/lab/patient/${patientId}`);
export const getPendingLabTests = () => API.get('/lab/pending');

// Pharmacy
export const addMedicine = (data) => API.post('/pharmacy/medicines', data);
export const getAllMedicines = () => API.get('/pharmacy/medicines');
export const updateMedicineStock = (id, data) => API.put(`/pharmacy/medicines/${id}/stock`, data);
export const getLowStockMedicines = () => API.get('/pharmacy/medicines/low-stock');
export const createPrescription = (data) => API.post('/pharmacy/prescriptions', data);
export const getPrescriptionById = (id) => API.get(`/pharmacy/prescriptions/${id}`);

// Reports (Admin)
export const getReportsdashboard = () => API.get('/reports/dashboard');
export const getRevenueReport = () => API.get('/reports/revenue');
export const getDoctorReport = () => API.get('/reports/doctors');
export const getDepartmentReport = () => API.get('/reports/departments');
export const getAppointmentReport = () => API.get('/reports/appointments');
export const getLabReportStats = () => API.get('/reports/lab-reports');
export const getPatientMedicalHistory = (patientId) => API.get(`/reports/patient-history/${patientId}`);

// Notifications
export const createNotification = (data) => API.post('/notifications', data);
export const getUserNotifications = () => API.get('/notifications');
export const getUnreadNotifications = () => API.get('/notifications/unread');
export const markNotificationRead = (id) => API.put(`/notifications/${id}/read`);
export const markAllNotificationsRead = () => API.put('/notifications/read-all');
export const deleteNotification = (id) => API.delete(`/notifications/${id}`);
export const deleteAllNotifications = () => API.delete('/notifications');
