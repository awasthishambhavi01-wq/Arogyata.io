import api from "./axios";

export const requestLabTest = (data) => api.post("/lab", data);
export const uploadLabReport = (id, formData) =>
  api.put(`/lab/${id}/upload`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const getPendingLabTests = () => api.get("/lab/pending");
export const getLabReportsByPatient = (patientId) =>
  api.get(`/lab/patient/${patientId}`);
