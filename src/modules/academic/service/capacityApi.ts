import axios from "axios";

export interface Capacity {
  id: string;
  competencyId?: string;
  code?: string;
  name: string;
  description?: string;
  isActive: boolean;
}

const API_URL = "http://localhost:8082/capacities";

export const getAllCapacities = async (): Promise<Capacity[]> => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const createCapacity = async (data: {
  competencyId?: string;
  code?: string;
  name: string;
  description?: string;
}): Promise<Capacity> => {
  const res = await axios.post(API_URL, data);
  return res.data;
};

export const updateCapacity = async (
  id: string,
  data: {
    competencyId?: string;
    code?: string;
    name: string;
    description?: string;
  }
): Promise<Capacity> => {
  const res = await axios.put(`${API_URL}/${id}`, data);
  return res.data;
};

export const deleteCapacity = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};

// ✅ CORREGIDO AQUÍ
export const restoreCapacity = async (id: string): Promise<Capacity> => {
  const res = await axios.put(`${API_URL}/restore/${id}`);
  return res.data;
};
