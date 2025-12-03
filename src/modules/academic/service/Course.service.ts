import axios from "axios";

// Ajusta según lo que veas en Swagger
const API_URL = "http://localhost:8082/api/courses";

export const CourseService = {
  getAll: () => axios.get(API_URL),
  getById: (id: string) => axios.get(`${API_URL}/${id}`),
  create: (data: any) => axios.post(API_URL, data),
  update: (id: string, data: any) => axios.put(`${API_URL}/${id}`, data),
  delete: (id: string) => axios.delete(`${API_URL}/${id}`),
  restore: (id: string) => axios.put(`${API_URL}/restore/${id}`),
};
