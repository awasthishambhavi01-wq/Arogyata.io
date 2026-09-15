import api from "./axios";

export const addMedicine = (data) => api.post("/pharmacy/medicines", data);
export const getAllMedicines = () => api.get("/pharmacy/medicines");
export const updateMedicineStock = (id, stock) =>
  api.put(`/pharmacy/medicines/${id}/stock`, { stock });
export const getLowStockMedicines = () => api.get("/pharmacy/medicines/low-stock");
export const createPrescription = (data) => api.post("/pharmacy/prescriptions", data);
export const getPrescriptionById = (id) => api.get(`/pharmacy/prescriptions/${id}`);
