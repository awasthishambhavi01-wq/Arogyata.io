import api from "./axios";

export const createPatientProfile = (data) => api.post("/patients/profile", data);
export const getPatientProfile = () => api.get("/patients/profile");
export const updatePatientProfile = (data) => api.put("/patients/profile", data);
export const getPatientAppointments = () => api.get("/patients/appointments");
export const getPatientMedicalRecords = () => api.get("/patients/medical-records");
export const getPatientLabReports = () => api.get("/patients/lab-reports");
export const getPatientBills = () => api.get("/patients/bills");
