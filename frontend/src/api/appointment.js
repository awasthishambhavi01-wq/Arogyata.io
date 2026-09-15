import api from "./axios";

export const bookAppointment = (data) => api.post("/appointments", data);
export const cancelAppointment = (id) => api.put(`/appointments/${id}/cancel`);
export const rescheduleAppointment = (id, data) =>
  api.put(`/appointments/${id}/reschedule`, data);
export const updateAppointmentStatus = (id, status) =>
  api.put(`/appointments/${id}/status`, { status });
export const getAppointmentById = (id) => api.get(`/appointments/${id}`);
