import api from "./axios";

export const getDashboardStats = () => api.get("/admin/dashboard");
export const getAllPatients = () => api.get("/admin/patients");
export const getPatientById = (patientId) => api.get(`/admin/patients/${patientId}`);
export const deletePatient = (patientId) => api.delete(`/admin/patients/${patientId}`);
export const getAllDoctorsAdmin = () => api.get("/admin/doctors");
export const getDoctorByIdAdmin = (doctorId) => api.get(`/admin/doctors/${doctorId}`);
export const getAllEmployees = () => api.get("/admin/employees");
export const getEmployeeById = (employeeId) => api.get(`/admin/employees/${employeeId}`);

// NOTE: the following endpoints are not yet implemented in adminController.js
// (addDepartment, addEmployee, addWard). Add them on the backend before
// wiring up the "Add" actions on the Departments/Employees pages.
export const addDepartment = (data) => api.post("/admin/departments", data);
export const getAllDepartments = () => api.get("/admin/departments");
