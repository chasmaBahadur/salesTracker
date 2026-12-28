import api from "./loginApi";

export const getSales = (search = "") =>
  api.get("/sales", {
    params: search ? { search } : {},
  });

export const getSale = (id) => api.get(`/sales/${id}`);

export const createSale = (data) => api.post("/sales", data);

export const updateSale = (id, data) => api.patch(`/sales/${id}`, data);

export const deleteSale = (id) => api.delete(`/sales/${id}`);
