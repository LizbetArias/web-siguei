import { useEffect, useState } from "react";
import type { Competency } from "../service/competencyApi";
import { getAllCompetencies, deleteCompetency, restoreCompetency } from "../service/competencyApi";
import { CompetencyForm } from "./CompetencyForm";

export const CompetencyList = () => {
  const [competencies, setCompetencies] = useState<Competency[]>([]);

  const loadData = async () => {
    const data = await getAllCompetencies();
    setCompetencies(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id: string) => {
    await deleteCompetency(id);
    loadData();
  };

  const handleRestore = async (id: string) => {
    await restoreCompetency(id);
    loadData();
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">Gestión de Competencias</h2>

      <CompetencyForm onSave={loadData} />

      <table className="w-full border-collapse border border-gray-300 text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Código</th>
            <th className="border p-2">Nombre</th>
            <th className="border p-2">Descripción</th>
            <th className="border p-2">Estado</th>
            <th className="border p-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {competencies.map((c) => (
            <tr key={c.id} className="text-center border">
              <td className="border p-2">{c.code}</td>
              <td className="border p-2">{c.name}</td>
              <td className="border p-2">{c.description}</td>
              <td className="border p-2">{c.isActive ? "Activo" : "Inactivo"}</td>
              <td className="border p-2">
                {c.isActive ? (
                  <button
                    onClick={() => handleDelete(c.id!)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Inactivar
                  </button>
                ) : (
                  <button
                    onClick={() => handleRestore(c.id!)}
                    className="bg-green-500 text-white px-2 py-1 rounded"
                  >
                    Restaurar
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
