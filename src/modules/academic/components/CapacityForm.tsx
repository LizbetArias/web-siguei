import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { getAllCompetencies } from "../service/competencyApi";
import type { Competency as ApiCompetency } from "../service/competencyApi";

export interface CapacityFormData {
  id?: string;
  competencyId: string;
  competencyName?: string;
  code: string; // ✅ Campo obligatorio
  name: string;
  description?: string;
  status?: "A" | "I";
}

interface CapacityFormProps {
  initialData?: CapacityFormData;
  onSubmit: (data: CapacityFormData) => void;
  onCancel: () => void;
}

interface Competency {
  id: string;
  name: string;
}

const CapacityForm: React.FC<CapacityFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
}) => {
  const [formData, setFormData] = useState<CapacityFormData>({
    competencyId: "",
    code: "",
    name: "",
    description: "",
    status: "A",
  });

  const [competencies, setCompetencies] = useState<Competency[]>([]);

  // 🔹 Cargar lista de competencias
  useEffect(() => {
    const fetchCompetencies = async () => {
      try {
        const data = await getAllCompetencies();
        const normalized = data.map((c: ApiCompetency) => ({
          id: c.id || "",
          name: c.name || "(Sin nombre)",
        }));
        setCompetencies(normalized);
      } catch (error) {
        console.error("Error al obtener las competencias:", error);
      }
    };
    fetchCompetencies();
  }, []);

  // 🔹 Cargar datos si se está editando
  useEffect(() => {
    if (initialData) setFormData(initialData);
  }, [initialData]);

  // 🔹 Manejar cambios en los campos
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🔹 Guardar datos
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedComp = competencies.find((c) => c.id === formData.competencyId);

    onSubmit({
      ...formData,
      competencyName: selectedComp ? selectedComp.name : "",
      status: formData.status || "A",
    });
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm z-50">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6 border border-gray-200">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-700">
            {initialData ? "Editar Capacidad" : "Nueva Capacidad"}
          </h3>
          <button onClick={onCancel} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
          {/* 🔹 Competencia */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Competencia
            </label>
            <select
              name="competencyId"
              value={formData.competencyId}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-200"
              required
            >
              <option value="">Seleccione una competencia</option>
              {competencies.map((comp) => (
                <option key={comp.id} value={comp.id}>
                  {comp.name}
                </option>
              ))}
            </select>
          </div>

          {/* 🔹 Código */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Código
            </label>
            <input
              type="text"
              name="code"
              value={formData.code}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-200"
              placeholder="Ejemplo: MAT-CAP01"
              required
            />
          </div>

          {/* 🔹 Nombre */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-200"
              placeholder="Nombre de la capacidad"
              required
            />
          </div>

          {/* 🔹 Descripción */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descripción
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-200"
              placeholder="Descripción breve de la capacidad"
            />
          </div>

          {/* 🔹 Botones */}
          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-100"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              {initialData ? "Actualizar" : "Guardar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CapacityForm;
