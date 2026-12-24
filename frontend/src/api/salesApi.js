import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:3000/api/v1",
});

export const getSales = (search = "") =>
  api.get("/sales", {
    params: search ? { search } : {},
  });

export const getSale = (id) => api.get(`/sales/${id}`);

export const createSale = (data) => api.post("/sales", data);

export const updateSale = (id, data) => api.patch(`/sales/${id}`, data);

export const deleteSale = (id) => api.delete(`/sales/${id}`);
