import React, { useEffect, useState, useCallback } from "react";
import {
  Pencil,
  Trash2,
  RefreshCcw,
  PlusCircle,
  Eye,
} from "lucide-react";
import CapacityForm, { type CapacityFormData } from "./CapacityForm";
import {
  getAllCapacities,
  createCapacity,
  updateCapacity,
  deleteCapacity,
  restoreCapacity,
  type Capacity,
} from "../service/capacityApi";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const CapacityList: React.FC = () => {
  const [capacities, setCapacities] = useState<CapacityFormData[]>([]);
  const [selectedCapacity, setSelectedCapacity] =
    useState<CapacityFormData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showInactive, setShowInactive] = useState(false);

  // 🔹 Cargar datos (activos/inactivos)
  const fetchData = useCallback(async () => {
    try {
      const response = await getAllCapacities();

      const list: Capacity[] = Array.isArray(response)
        ? response
        : "content" in response
        ? (response as { content: Capacity[] }).content
        : [];

      const mappedData: CapacityFormData[] = list.map((c: Capacity) => ({
        id: c.id,
        competencyId: c.competencyId ?? "",
        competencyName: "",
        code: c.code ?? "",
        name: c.name,
        description: c.description ?? "",
        status: c.isActive ? "A" : "I",
      }));

      setCapacities(
        mappedData.filter((c) =>
          showInactive ? c.status === "I" : c.status === "A"
        )
      );
    } catch (error) {
      console.error("❌ Error al obtener las capacidades:", error);
      toast.error("No se pudieron cargar las capacidades");
    }
  }, [showInactive]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // 🔹 Guardar (crear o editar)
  const handleSave = async (newCapacity: CapacityFormData) => {
    try {
      if (selectedCapacity) {
        await updateCapacity(selectedCapacity.id!, newCapacity);
        toast.success("✅ Capacidad actualizada con éxito");
      } else {
        await createCapacity({
          competencyId: newCapacity.competencyId,
          code: newCapacity.code,
          name: newCapacity.name,
          description: newCapacity.description,
        });
        toast.success("✅ Capacidad registrada con éxito");
      }
      fetchData();
      setIsModalOpen(false);
    } catch (error) {
      console.error("❌ Error al guardar:", error);
      toast.error("No se pudo guardar la capacidad");
    }
  };

  // 🔹 Inactivar
  const handleDelete = async (id: string) => {
    if (window.confirm("¿Deseas inactivar esta capacidad?")) {
      try {
        await deleteCapacity(id);
        toast.info("🗑️ Capacidad inactivada correctamente");
        fetchData();
      } catch (error) {
        console.error("❌ Error al inactivar:", error);
        toast.error("No se pudo inactivar la capacidad");
      }
    }
  };

  // 🔹 Restaurar (activar)
  const handleRestore = async (id: string) => {
    if (window.confirm("¿Deseas restaurar esta capacidad?")) {
      try {
        await restoreCapacity(id);
        toast.success("✅ Capacidad restaurada correctamente");
        setShowInactive(false); // ✅ vuelve a vista de activos
        await fetchData();
      } catch (error) {
        console.error("❌ Error al restaurar:", error);
        toast.error("No se pudo restaurar la capacidad");
      }
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      {/* 🔹 Encabezado */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">
          {showInactive ? "Capacidades Inactivas" : "Capacidades Activas"}
        </h2>

        <div className="flex items-center gap-3">
          {/* 🔄 Switch Boomerang */}
          <button
            onClick={() => setShowInactive(!showInactive)}
            className={`w-14 h-7 flex items-center rounded-full p-1 transition ${
              showInactive ? "bg-gray-400" : "bg-blue-600"
            }`}
          >
            <div
              className={`bg-white w-5 h-5 rounded-full shadow-md transform transition ${
                showInactive ? "translate-x-7" : ""
              }`}
            ></div>
          </button>

          {/* ➕ Nuevo */}
          {!showInactive && (
            <button
              onClick={() => {
                setSelectedCapacity(null);
                setIsModalOpen(true);
              }}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
            >
              <PlusCircle size={18} /> Nueva Capacidad
            </button>
          )}
        </div>
      </div>

      {/* 🔹 Tabla */}
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 rounded-lg text-sm">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="py-2 px-3 text-left">Código</th>
              <th className="py-2 px-3 text-left">Nombre</th>
              <th className="py-2 px-3 text-left">Descripción</th>
              <th className="py-2 px-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {capacities.length > 0 ? (
              capacities.map((capacity) => (
                <tr key={capacity.id} className="border-t hover:bg-gray-100">
                  <td className="py-2 px-3">{capacity.code || "-"}</td>
                  <td className="py-2 px-3">{capacity.name}</td>
                  <td className="py-2 px-3">{capacity.description}</td>
                  <td className="py-2 px-3 text-center">
                    <div className="flex justify-center gap-3">
                      {!showInactive ? (
                        <>
                          <button
                            onClick={() => {
                              setSelectedCapacity(capacity);
                              setIsModalOpen(true);
                            }}
                            className="text-yellow-500 hover:text-yellow-600 transition"
                            title="Editar"
                          >
                            <Pencil size={20} />
                          </button>
                          <button
                            onClick={() => handleDelete(capacity.id!)}
                            className="text-red-500 hover:text-red-600 transition"
                            title="Inactivar"
                          >
                            <Trash2 size={20} />
                          </button>
                          <button
                            className="text-gray-600 hover:text-gray-700 transition"
                            title="Ver detalles"
                          >
                            <Eye size={20} />
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => handleRestore(capacity.id!)}
                          className="text-green-600 hover:text-green-700 transition"
                          title="Restaurar"
                        >
                          <RefreshCcw size={20} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="text-center py-4 text-gray-500 italic"
                >
                  No hay capacidades {showInactive ? "inactivas" : "registradas"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 🧩 Modal */}
      {isModalOpen && (
        <div className="absolute top-0 left-0 w-full flex justify-center mt-4 z-50">
          <div className="bg-white border border-gray-300 rounded-lg shadow-lg p-6 w-[500px] relative">
            <CapacityForm
              onSubmit={handleSave}
              onCancel={() => setIsModalOpen(false)}
              initialData={selectedCapacity || undefined}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default CapacityList;
