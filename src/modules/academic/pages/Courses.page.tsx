import { useEffect, useState } from "react";
import { CourseService } from "../service/Course.service";

export default function CoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    code: "",
    name: "",
    areaCurricular: "",
    ageLevel: "",
    description: ""
  });
  const [editingId, setEditingId] = useState<string | null>(null);

  const fetchCourses = async () => {
    setLoading(true);
    const res = await CourseService.getAll();
    setCourses(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await CourseService.update(editingId, form);
      setEditingId(null);
    } else {
      await CourseService.create(form);
    }
    setForm({ code: "", name: "", areaCurricular: "", ageLevel: "", description: "" });
    fetchCourses();
  };

  const handleEdit = (course: any) => {
    setForm({
      code: course.code,
      name: course.name,
      areaCurricular: course.areaCurricular,
      ageLevel: course.ageLevel,
      description: course.description || ""
    });
    setEditingId(course.id);
  };

  const handleDelete = async (id: string) => {
    await CourseService.delete(id);
    fetchCourses();
  };

  const handleRestore = async (id: string) => {
    await CourseService.restore(id);
    fetchCourses();
  };

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Gestión de Cursos</h1>

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="bg-white shadow rounded p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="code"
            placeholder="Código"
            value={form.code}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="name"
            placeholder="Nombre"
            value={form.name}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="areaCurricular"
            placeholder="Área Curricular"
            value={form.areaCurricular}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="ageLevel"
            placeholder="Nivel"
            value={form.ageLevel}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
        </div>
        <textarea
          name="description"
          placeholder="Descripción"
          value={form.description}
          onChange={handleChange}
          className="border p-2 rounded w-full mt-4"
        />
        <button
          type="submit"
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {editingId ? "Actualizar Curso" : "Registrar Curso"}
        </button>
      </form>

      {/* Tabla */}
      {loading ? (
        <p>Cargando cursos...</p>
      ) : (
        <table className="w-full bg-white shadow rounded">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2">Código</th>
              <th className="p-2">Nombre</th>
              <th className="p-2">Área Curricular</th>
              <th className="p-2">Nivel</th>
              <th className="p-2">Activo</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.id} className="border-t">
                <td className="p-2">{c.code}</td>
                <td className="p-2">{c.name}</td>
                <td className="p-2">{c.areaCurricular}</td>
                <td className="p-2">{c.ageLevel}</td>
                <td className="p-2">{c.isActive ? "Sí" : "No"}</td>
                <td className="p-2 flex gap-2">
                  <button
                    onClick={() => handleEdit(c)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                  >
                    Editar
                  </button>
                  {c.isActive ? (
                    <button
                      onClick={() => handleDelete(c.id)}
                      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                    >
                      Eliminar
                    </button>
                  ) : (
                    <button
                      onClick={() => handleRestore(c.id)}
                      className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                    >
                      Restaurar
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
