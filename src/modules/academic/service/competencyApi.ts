import axios from "axios";

export interface Competency {
  id?: string;
  code: string;
  name: string;
  description?: string;
  courseId?: string;       // ✅ relación con curso
  institutionId?: string;
  orderIndex?: number;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

const BASE_URL = "http://localhost:8082/competencies";

export const getAllCompetencies = async (): Promise<Competency[]> => {
  const res = await axios.get(BASE_URL);
  return res.data;
};

export const createCompetency = async (data: Competency): Promise<Competency> => {
  const res = await axios.post(BASE_URL, data);
  return res.data;
};

export const updateCompetency = async (id: string, data: Competency): Promise<Competency> => {
  const res = await axios.put(`${BASE_URL}/${id}`, data);
  return res.data;
};

export const deleteCompetency = async (id: string): Promise<void> => {
  await axios.delete(`${BASE_URL}/${id}`);
};

export const restoreCompetency = async (id: string): Promise<Competency> => {
  const res = await axios.put(`${BASE_URL}/restore/${id}`); // ✅ ruta correcta
  return res.data;
};
