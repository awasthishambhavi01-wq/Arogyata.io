import api from "./axios";

export const generateBill = (data) => api.post("/billing/generate", data);
export const getBillById = (billId) => api.get(`/billing/${billId}`);
export const getMyBills = () => api.get("/billing/patient/my-bills");
export const createPaymentOrder = (billId) =>
  api.post("/billing/create-order", { billId });
export const verifyPayment = (data) => api.post("/billing/verify", data);
export const updateBillStatus = (billId, status) =>
  api.put(`/billing/${billId}/status`, { status });
