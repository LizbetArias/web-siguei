import { useState } from "react";
import { createCompetency, type Competency } from "../service/competencyApi";

interface Props {
  onSave: () => void;
}

export const CompetencyForm = ({ onSave }: Props) => {
  const [form, setForm] = useState<Competency>({
    code: "",
    name: "",
    description: "",
    competencyId: "",
    institutionId: "",
    orderIndex: 0,
    isActive: true,
  });

  // Maneja cambios en los inputs
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    const inputValue =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "orderIndex" ? parseInt(inputValue as string) || 0 : inputValue,
    }));
  };

  // Enviar formulario
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("El nombre es obligatorio");
      return;
    }

    try {
      await createCompetency(form);
      alert("Competencia registrada correctamente ✅");
      setForm({
        code: "",
        name: "",
        description: "",
        competencyId: "",
        institutionId: "",
        orderIndex: 0,
        isActive: true,
      });
      onSave();
    } catch (error) {
      console.error("Error al guardar:", error);
      alert("Ocurrió un error al guardar la competencia ❌");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-md border border-gray-200 w-full space-y-4"
    >
      <h2 className="text-xl font-semibold text-blue-700 text-center">
        Registrar Competencia
      </h2>

      <div className="space-y-3">
        <div>
          <label className="block text-gray-700 font-medium mb-1">Código</label>
          <input
            type="text"
            name="code"
            value={form.code}
            onChange={handleChange}
            placeholder="Ingrese el código de la competencia"
            className="border border-gray-300 rounded-md p-2 w-full"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Nombre</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Ingrese el nombre"
            className="border border-gray-300 rounded-md p-2 w-full"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Descripción
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describa la competencia"
            className="border border-gray-300 rounded-md p-2 w-full resize-none h-24"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">
            ID de Competencia
          </label>
          <input
            type="text"
            name="competencyId"
            value={form.competencyId || ""}
            onChange={handleChange}
            placeholder="Ingrese el ID de la competencia relacionada"
            className="border border-gray-300 rounded-md p-2 w-full"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">
            ID de Institución
          </label>
          <input
            type="text"
            name="institutionId"
            value={form.institutionId || ""}
            onChange={handleChange}
            placeholder="Ingrese el ID de la institución"
            className="border border-gray-300 rounded-md p-2 w-full"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Orden
          </label>
          <input
            type="number"
            name="orderIndex"
            value={form.orderIndex ?? 0}
            onChange={handleChange}
            min={0}
            className="border border-gray-300 rounded-md p-2 w-full"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isActive"
            checked={form.isActive}
            onChange={handleChange}
            className="w-4 h-4"
          />
          <label className="text-gray-700 font-medium">Activo</label>
        </div>
      </div>

      <div className="flex justify-end space-x-3 mt-4">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition"
        >
          Guardar
        </button>
      </div>
    </form>
  );
};

export default CompetencyForm;
