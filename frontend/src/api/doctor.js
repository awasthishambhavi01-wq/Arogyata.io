import api from "./axios";

export const getAllDoctors = (params) => api.get("/doctors", { params });
export const createDoctorProfile = (data) => api.post("/doctors/profile", data);
export const getDoctorProfile = () => api.get("/doctors/profile");
export const updateDoctorAvailability = (data) => api.put("/doctors/availability", data);
export const getDoctorAppointments = () => api.get("/doctors/appointments");
export const getDoctorPatients = () => api.get("/doctors/patients");
